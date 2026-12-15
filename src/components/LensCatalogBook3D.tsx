import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { LENS_BOOK_SPREADS } from '../data/lensBookSpreads';
import { buildDeskProps } from '../lib/lensBookProps';
import {
  createBackEndpaperSurface,
  createCasePageSurface,
  createEditorialSurface,
  createSommaireSurface,
  type LivePageSurface,
} from '../lib/lensBookPages';
import {
  createBlackOakTextures,
  createHardcoverTexture,
} from '../lib/lensBookTextures';
import { useLocale } from '../i18n/LocaleContext';

interface LensCatalogBook3DProps {
  onOpenLens: (id: string) => void;
}

const PAGE_W = 2.4;
const PAGE_H = 1.5; // Exact 16:10
const SEG_X = 32;
const SEG_Y = 16;

interface SheetRig {
  group: THREE.Group;
  frontMesh: THREE.Mesh;
  backMesh: THREE.Mesh;
  frontBasePos: Float32Array;
  backBasePos: Float32Array;
  frontSurface?: LivePageSurface;
  backSurface?: LivePageSurface;
  progress: number; // 0 = right side, 1 = flipped to left side
  target: number;
  cornerLift: number;
  targetCornerLift: number;
  isCover?: boolean;
}

/**
 * Deforms a sheet's subdivided vertices in real time so the paper curves
 * organically and the outer corner lifts as you drag or turn the page.
 */
function deformSheet(rig: SheetRig, stackIndex: number, totalSheets: number) {
  const p = THREE.MathUtils.clamp(rig.progress, 0, 1);
  const angle = p * Math.PI;
  const sinA = Math.sin(angle);
  const cosA = Math.cos(angle);

  // Stack thickness offset so pages never z-fight
  const rightY = (totalSheets - stackIndex) * 0.0085 + 0.032;
  const leftY = stackIndex * 0.0085 + 0.032;
  const baseY = THREE.MathUtils.lerp(rightY, leftY, p);

  const bendAmp = rig.isCover ? 0.06 : 0.34;
  const cornerAmp = rig.isCover ? 0.02 : 0.16;

  const updateGeo = (mesh: THREE.Mesh, base: Float32Array, normalOffset: number) => {
    const pos = mesh.geometry.attributes.position as THREE.BufferAttribute;
    const arr = pos.array as Float32Array;

    for (let i = 0; i < pos.count; i++) {
      const bx = base[i * 3]; // 0 .. PAGE_W
      const bz = base[i * 3 + 2]; // -PAGE_H/2 .. +PAGE_H/2
      const u = bx / PAGE_W; // 0 at spine, 1 at outer edge
      const v = (bz + PAGE_H / 2) / PAGE_H; // 0 top, 1 bottom

      // Natural paper arch during turn + gentle resting curve near spine
      const turnArch = Math.sin(p * Math.PI) * bendAmp * Math.sin(u * Math.PI);
      const restSpineCurve = (1 - Math.sin(p * Math.PI)) * 0.032 * Math.sin(u * Math.PI);

      // Corner lift (strongest at bottom-outer corner u=1, v=1)
      const cornerFactor = Math.pow(u, 1.8) * Math.pow(v, 1.6);
      const lift =
        rig.cornerLift * cornerFactor * 0.24 +
        Math.sin(p * Math.PI) * cornerAmp * cornerFactor;

      const localX = bx;
      const localY = turnArch + restSpineCurve + lift + normalOffset;

      // Rotate around spine (x = 0)
      const rx = localX * cosA - localY * sinA;
      const ry = baseY + localX * sinA + localY * cosA;

      arr[i * 3] = rx;
      arr[i * 3 + 1] = ry;
      arr[i * 3 + 2] = bz;
    }

    pos.needsUpdate = true;
    mesh.geometry.computeVertexNormals();
  };

  updateGeo(rig.frontMesh, rig.frontBasePos, 0.0018);
  updateGeo(rig.backMesh, rig.backBasePos, -0.0018);
}

export function LensCatalogBook3D({ onOpenLens }: LensCatalogBook3DProps) {
  const { locale, t } = useLocale();
  const mountRef = useRef<HTMLDivElement | null>(null);

  const [isOpen, setIsOpen] = useState(false);
  // spreadIndex: 0 = Sommaire + Editorial, 1..5 = LENS_BOOK_SPREADS[0..4]
  const [spreadIndex, setSpreadIndex] = useState(0);
  const [hoveredHint, setHoveredHint] = useState<string | null>(null);

  // Mutable refs for 60fps Three.js loop
  const stateRef = useRef({
    isOpen: false,
    spreadIndex: 0,
    mouseX: 0,
    mouseY: 0,
    isDragging: false,
    dragSheetIdx: -1,
    dragStartX: 0,
    dragStartProgress: 0,
    dragDirection: 1 as 1 | -1,
    dragMoved: false,
  });

  const controllerRef = useRef<{
    openBook: () => void;
    closeBook: () => void;
    goToSpread: (idx: number) => void;
    nextSpread: () => void;
    prevSpread: () => void;
  } | null>(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const totalSpreads = LENS_BOOK_SPREADS.length + 1; // 0=Sommaire, 1..5=cases
    // Sheets:
    // Sheet 0 = Front Hardcover (front: black embossed cover, back: Sommaire!)
    // Sheet 1 = Editorial (front) / Spread 1 Left (back)
    // Sheet 2 = Spread 1 Right (front) / Spread 2 Left (back)
    // ...
    // Sheet 5 = Spread 4 Right (front) / Spread 5 Left (back)
    // Sheet 6 = Spread 5 Right (front) / Back Endpaper (back)
    const totalSheets = LENS_BOOK_SPREADS.length + 2;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color('#070708');
    scene.fog = new THREE.FogExp2('#070708', 0.065);

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;

    const camera = new THREE.PerspectiveCamera(32, width / height, 0.1, 40);
    camera.position.set(0.25, 4.9, 3.65);
    camera.lookAt(0.05, 0.04, 0.1);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      powerPreference: 'high-performance',
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.12;
    container.appendChild(renderer.domElement);

    // ── LIGHTING: WARM DESK LAMP HALO + SOFT COOL RIM ────────────────────
    const ambient = new THREE.AmbientLight('#e2dbd0', 0.42);
    scene.add(ambient);

    const lampSpot = new THREE.SpotLight(
      '#fff1dc',
      62,
      18,
      Math.PI / 2.9,
      0.58,
      1.25
    );
    lampSpot.position.set(0.55, 5.8, 1.45);
    lampSpot.target.position.set(0.0, 0, 0.08);
    lampSpot.castShadow = true;
    lampSpot.shadow.mapSize.set(2048, 2048);
    lampSpot.shadow.bias = -0.0004;
    lampSpot.shadow.radius = 4;
    scene.add(lampSpot);
    scene.add(lampSpot.target);

    const rimLight = new THREE.DirectionalLight('#c4d8f2', 0.65);
    rimLight.position.set(-4.5, 3.8, -3.5);
    scene.add(rimLight);

    // ── LACQUERED BLACK OAK DESK ─────────────────────────────────────────
    const oak = createBlackOakTextures();
    const desk = new THREE.Mesh(
      new THREE.PlaneGeometry(24, 16),
      new THREE.MeshStandardMaterial({
        map: oak.map,
        bumpMap: oak.bumpMap,
        bumpScale: 0.018,
        roughness: 0.24,
        metalness: 0.12,
      })
    );
    desk.rotation.x = -Math.PI / 2;
    desk.receiveShadow = true;
    scene.add(desk);

    // ── PROCEDURAL 3D DESK PROPS ─────────────────────────────────────────
    const propsGroup = buildDeskProps();
    scene.add(propsGroup);

    // ── 3D HARDCOVER BOOK GROUP ──────────────────────────────────────────
    const bookGroup = new THREE.Group();
    scene.add(bookGroup);

    // Back rigid black hardcover board (right side) + Left open hardcover board
    const boardMat = new THREE.MeshStandardMaterial({
      color: '#111113',
      roughness: 0.68,
      metalness: 0.1,
    });
    const backBoard = new THREE.Mesh(
      new THREE.BoxGeometry(PAGE_W + 0.16, 0.045, PAGE_H + 0.16),
      boardMat
    );
    backBoard.position.set(PAGE_W / 2 + 0.04, 0.022, 0);
    backBoard.castShadow = true;
    backBoard.receiveShadow = true;
    bookGroup.add(backBoard);

    // Cream-ivory physical page-block thickness under right & left stacks
    const paperEdgeMat = new THREE.MeshStandardMaterial({
      color: '#dfd8cb',
      roughness: 0.82,
      metalness: 0.02,
    });
    const rightPageBlock = new THREE.Mesh(
      new THREE.BoxGeometry(PAGE_W - 0.02, 0.06, PAGE_H - 0.02),
      paperEdgeMat
    );
    rightPageBlock.position.set(PAGE_W / 2, 0.052, 0);
    rightPageBlock.castShadow = true;
    rightPageBlock.receiveShadow = true;
    bookGroup.add(rightPageBlock);

    const leftPageBlock = new THREE.Mesh(
      new THREE.BoxGeometry(PAGE_W - 0.02, 0.06, PAGE_H - 0.02),
      paperEdgeMat
    );
    leftPageBlock.position.set(-PAGE_W / 2, 0.052, 0);
    leftPageBlock.scale.y = 0.01;
    leftPageBlock.visible = false;
    bookGroup.add(leftPageBlock);

    // Spine strip
    const spineMesh = new THREE.Mesh(
      new THREE.BoxGeometry(0.14, 0.095, PAGE_H + 0.16),
      boardMat
    );
    spineMesh.position.set(-0.02, 0.048, 0);
    spineMesh.castShadow = true;
    bookGroup.add(spineMesh);

    // Build all surfaces
    const allSurfaces: LivePageSurface[] = [];
    const sommaireSurface = createSommaireSurface(locale);
    const editorialSurface = createEditorialSurface(locale);
    const backEndpaper = createBackEndpaperSurface(locale);
    allSurfaces.push(sommaireSurface, editorialSurface, backEndpaper);

    const spreadSurfaces = LENS_BOOK_SPREADS.map((sp) => {
      const left = createCasePageSurface(sp.left, 'left', locale);
      const right = createCasePageSurface(sp.right, 'right', locale);
      allSurfaces.push(left, right);
      return { left, right };
    });

    const coverTex = createHardcoverTexture(locale);

    // Build turnable sheets
    const sheets: SheetRig[] = [];

    const makePlaneBase = () => {
      const g = new THREE.PlaneGeometry(PAGE_W, PAGE_H, SEG_X, SEG_Y);
      g.rotateX(-Math.PI / 2);
      // Shift so spine is at x = 0 and outer edge is at x = PAGE_W
      g.translate(PAGE_W / 2, 0, 0);
      return g;
    };

    for (let i = 0; i < totalSheets; i++) {
      const isCover = i === 0;
      let frontTex: THREE.Texture;
      let backTex: THREE.Texture;
      let frontSurface: LivePageSurface | undefined;
      let backSurface: LivePageSurface | undefined;

      if (i === 0) {
        frontTex = coverTex;
        backSurface = sommaireSurface;
        backTex = sommaireSurface.texture;
      } else if (i === 1) {
        frontSurface = editorialSurface;
        frontTex = editorialSurface.texture;
        backSurface = spreadSurfaces[0].left;
        backTex = backSurface.texture;
      } else if (i < totalSheets - 1) {
        frontSurface = spreadSurfaces[i - 2].right;
        frontTex = frontSurface.texture;
        backSurface = spreadSurfaces[i - 1].left;
        backTex = backSurface.texture;
      } else {
        frontSurface = spreadSurfaces[spreadSurfaces.length - 1].right;
        frontTex = frontSurface.texture;
        backSurface = backEndpaper;
        backTex = backEndpaper.texture;
      }

      const frontGeo = makePlaneBase();
      const backGeo = makePlaneBase();
      // Mirror UVs horizontally on back face so text reads left-to-right when flipped!
      const bUv = backGeo.attributes.uv as THREE.BufferAttribute;
      for (let k = 0; k < bUv.count; k++) {
        bUv.setX(k, 1 - bUv.getX(k));
      }
      bUv.needsUpdate = true;

      const frontMat = new THREE.MeshStandardMaterial({
        map: frontTex,
        roughness: isCover ? 0.68 : 0.42,
        metalness: isCover ? 0.14 : 0.04,
        side: THREE.FrontSide,
      });
      const backMat = new THREE.MeshStandardMaterial({
        map: backTex,
        roughness: 0.42,
        metalness: 0.04,
        side: THREE.BackSide,
      });

      const frontMesh = new THREE.Mesh(frontGeo, frontMat);
      frontMesh.castShadow = true;
      frontMesh.receiveShadow = true;
      frontMesh.userData = { sheetIndex: i, face: 'front' };

      const backMesh = new THREE.Mesh(backGeo, backMat);
      backMesh.castShadow = true;
      backMesh.receiveShadow = true;
      backMesh.userData = { sheetIndex: i, face: 'back' };

      const sheetGroup = new THREE.Group();
      sheetGroup.add(frontMesh);
      sheetGroup.add(backMesh);
      bookGroup.add(sheetGroup);

      const rig: SheetRig = {
        group: sheetGroup,
        frontMesh,
        backMesh,
        frontBasePos: new Float32Array(
          (frontGeo.attributes.position as THREE.BufferAttribute).array
        ),
        backBasePos: new Float32Array(
          (backGeo.attributes.position as THREE.BufferAttribute).array
        ),
        frontSurface,
        backSurface,
        progress: 0,
        target: 0,
        cornerLift: 0,
        targetCornerLift: 0,
        isCover,
      };
      deformSheet(rig, i, totalSheets);
      sheets.push(rig);
    }

    // Center closed hardcover nicely on desk
    bookGroup.position.set(-PAGE_W / 2, 0, 0.12);

    // ── BOOK NAVIGATION CONTROLLER ───────────────────────────────────────
    const applyTargets = (open: boolean, targetSpread: number) => {
      stateRef.current.isOpen = open;
      stateRef.current.spreadIndex = targetSpread;
      setIsOpen(open);
      setSpreadIndex(targetSpread);

      // Sheets flipped to left = open ? targetSpread + 1 : 0
      const flippedCount = open ? targetSpread + 1 : 0;
      sheets.forEach((s, idx) => {
        s.target = idx < flippedCount ? 1 : 0;
      });
    };

    const openBook = () => applyTargets(true, 0);
    const closeBook = () => applyTargets(false, 0);
    const goToSpread = (idx: number) => {
      const clamped = THREE.MathUtils.clamp(idx, 0, totalSpreads - 1);
      applyTargets(true, clamped);
    };
    const nextSpread = () => {
      if (!stateRef.current.isOpen) {
        openBook();
      } else if (stateRef.current.spreadIndex < totalSpreads - 1) {
        goToSpread(stateRef.current.spreadIndex + 1);
      }
    };
    const prevSpread = () => {
      if (!stateRef.current.isOpen) return;
      if (stateRef.current.spreadIndex > 0) {
        goToSpread(stateRef.current.spreadIndex - 1);
      } else {
        closeBook();
      }
    };

    controllerRef.current = {
      openBook,
      closeBook,
      goToSpread,
      nextSpread,
      prevSpread,
    };

    // ── RAYCASTING: HOVER VIDEOS, SOMMAIRE JUMP, EDGE DRAG, CLICK TURN ───
    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();

    const getVisibleHit = (clientX: number, clientY: number) => {
      const rect = renderer.domElement.getBoundingClientRect();
      pointer.x = ((clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(pointer, camera);

      const st = stateRef.current;
      const targets: THREE.Object3D[] = [];
      if (!st.isOpen) {
        targets.push(sheets[0].frontMesh);
      } else {
        const leftSheetIdx = st.spreadIndex;
        const rightSheetIdx = st.spreadIndex + 1;
        if (leftSheetIdx >= 0 && leftSheetIdx < sheets.length) {
          targets.push(sheets[leftSheetIdx].backMesh);
        }
        if (rightSheetIdx >= 0 && rightSheetIdx < sheets.length) {
          targets.push(sheets[rightSheetIdx].frontMesh);
        }
      }
      const hits = raycaster.intersectObjects(targets, false);
      return hits[0] ?? null;
    };

    const setHoveredSurface = (
      targetSurface: LivePageSurface | null,
      sommaireRow = -1
    ) => {
      allSurfaces.forEach((s) => {
        const isNowHovered = s === targetSurface;
        if (s.kind === 'case' && s.video) {
          if (isNowHovered && !s.hovered) {
            s.video.play().catch(() => {});
          } else if (!isNowHovered && s.hovered) {
            s.video.pause();
            s.needsRedraw = true;
          }
        }
        if (s.kind === 'sommaire' && s.hoveredRow !== sommaireRow) {
          s.hoveredRow = isNowHovered ? sommaireRow : -1;
          s.needsRedraw = true;
        }
        if (s.hovered !== isNowHovered) {
          s.hovered = isNowHovered;
          s.needsRedraw = true;
        }
      });
    };

    const getSommaireRowFromUV = (uv: THREE.Vector2): number => {
      // Canvas y = (1 - uv.y) * 900
      const cy = (1 - uv.y) * 900;
      const row = Math.floor((cy - 260) / 104);
      if (row >= 0 && row < LENS_BOOK_SPREADS.length && uv.x > 0.05 && uv.x < 0.92) {
        return row;
      }
      return -1;
    };

    const onPointerMove = (e: PointerEvent) => {
      const rect = renderer.domElement.getBoundingClientRect();
      stateRef.current.mouseX = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      stateRef.current.mouseY = ((e.clientY - rect.top) / rect.height - 0.5) * 2;

      // Active edge-drag page curl
      if (stateRef.current.isDragging && stateRef.current.dragSheetIdx >= 0) {
        const dx = (e.clientX - stateRef.current.dragStartX) / (rect.width * 0.42);
        if (Math.abs(dx) > 0.025) stateRef.current.dragMoved = true;
        const rig = sheets[stateRef.current.dragSheetIdx];
        const nextP =
          stateRef.current.dragDirection === 1
            ? THREE.MathUtils.clamp(stateRef.current.dragStartProgress - dx, 0, 1)
            : THREE.MathUtils.clamp(stateRef.current.dragStartProgress - dx, 0, 1);
        rig.progress = nextP;
        rig.target = nextP;
        rig.targetCornerLift = 0.85;
        return;
      }

      const hit = getVisibleHit(e.clientX, e.clientY);
      sheets.forEach((s) => {
        s.targetCornerLift = 0;
      });

      if (!hit) {
        renderer.domElement.style.cursor = 'default';
        setHoveredSurface(null);
        setHoveredHint(null);
        return;
      }

      const { sheetIndex, face } = hit.object.userData as {
        sheetIndex: number;
        face: 'front' | 'back';
      };
      const rig = sheets[sheetIndex];
      const surf = face === 'front' ? rig.frontSurface ?? null : rig.backSurface ?? null;

      if (!stateRef.current.isOpen) {
        renderer.domElement.style.cursor = 'pointer';
        rig.targetCornerLift = 0.6;
        setHoveredHint(
          locale === 'fr' ? 'Cliquez pour ouvrir le catalogue' : 'Click to open catalog'
        );
        return;
      }

      const uv = hit.uv;
      // Corner lift when hovering near outer edge
      if (uv) {
        const nearRightEdge = face === 'front' && uv.x > 0.72;
        const nearLeftEdge = face === 'back' && uv.x < 0.28;
        if (nearRightEdge || nearLeftEdge) {
          rig.targetCornerLift = 0.9;
        }
      }

      if (surf?.kind === 'sommaire' && uv) {
        const row = getSommaireRowFromUV(uv);
        setHoveredSurface(surf, row);
        renderer.domElement.style.cursor = row >= 0 ? 'pointer' : 'grab';
        setHoveredHint(
          row >= 0
            ? `${locale === 'fr' ? 'Ouvrir' : 'Open'} ${
                locale === 'fr'
                  ? LENS_BOOK_SPREADS[row].labelFr
                  : LENS_BOOK_SPREADS[row].labelEn
              }`
            : locale === 'fr'
              ? 'Cliquez ou glissez pour tourner'
              : 'Click or drag edge to turn'
        );
      } else {
        setHoveredSurface(surf);
        renderer.domElement.style.cursor = 'grab';
        setHoveredHint(
          surf?.caseData
            ? `${surf.caseData.title} · ${
                locale === 'fr' ? 'Glissez ou cliquez pour tourner' : 'Drag or click to turn'
              }`
            : null
        );
      }
    };

    const onPointerDown = (e: PointerEvent) => {
      const hit = getVisibleHit(e.clientX, e.clientY);
      if (!hit) return;

      const { sheetIndex, face } = hit.object.userData as {
        sheetIndex: number;
        face: 'front' | 'back';
      };

      if (!stateRef.current.isOpen) {
        openBook();
        return;
      }

      // Direct Sommaire chapter click
      const rig = sheets[sheetIndex];
      const surf = face === 'front' ? rig.frontSurface : rig.backSurface;
      if (surf?.kind === 'sommaire' && hit.uv) {
        const row = getSommaireRowFromUV(hit.uv);
        if (row >= 0) {
          goToSpread(row + 1);
          return;
        }
      }

      // Begin edge drag if dragging left or right page
      if (face === 'front' && stateRef.current.spreadIndex < totalSpreads - 1) {
        stateRef.current.isDragging = true;
        stateRef.current.dragSheetIdx = sheetIndex;
        stateRef.current.dragStartX = e.clientX;
        stateRef.current.dragStartProgress = rig.progress;
        stateRef.current.dragDirection = 1;
        stateRef.current.dragMoved = false;
        renderer.domElement.setPointerCapture(e.pointerId);
      } else if (face === 'back') {
        stateRef.current.isDragging = true;
        stateRef.current.dragSheetIdx = sheetIndex;
        stateRef.current.dragStartX = e.clientX;
        stateRef.current.dragStartProgress = rig.progress;
        stateRef.current.dragDirection = -1;
        stateRef.current.dragMoved = false;
        renderer.domElement.setPointerCapture(e.pointerId);
      }
    };

    const onPointerUp = (e: PointerEvent) => {
      if (!stateRef.current.isDragging) return;
      const idx = stateRef.current.dragSheetIdx;
      const moved = stateRef.current.dragMoved;
      const dir = stateRef.current.dragDirection;
      stateRef.current.isDragging = false;
      stateRef.current.dragSheetIdx = -1;
      try {
        renderer.domElement.releasePointerCapture(e.pointerId);
      } catch {
        // ignore
      }

      if (!moved) {
        // Simple click on left or right half turns page!
        if (dir === 1) nextSpread();
        else prevSpread();
        return;
      }

      // Drag snap decision
      const rig = sheets[idx];
      if (dir === 1) {
        if (rig.progress > 0.35) nextSpread();
        else rig.target = 0;
      } else {
        if (rig.progress < 0.65) prevSpread();
        else rig.target = 1;
      }
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') nextSpread();
      else if (e.key === 'ArrowLeft') prevSpread();
      else if (e.key === 'Escape' && stateRef.current.isOpen) closeBook();
    };

    const onResize = () => {
      if (!container) return;
      const nw = container.clientWidth || window.innerWidth;
      const nh = container.clientHeight || window.innerHeight;
      camera.aspect = nw / nh;
      camera.updateProjectionMatrix();
      renderer.setSize(nw, nh);
    };

    renderer.domElement.addEventListener('pointermove', onPointerMove);
    renderer.domElement.addEventListener('pointerdown', onPointerDown);
    renderer.domElement.addEventListener('pointerup', onPointerUp);
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('resize', onResize);

    // ── 60FPS ANIMATION LOOP ─────────────────────────────────────────────
    let rafId = 0;
    const camPosTarget = new THREE.Vector3();
    const camLookCurrent = new THREE.Vector3(0.1, 0.05, 0.1);
    const camLookTarget = new THREE.Vector3();

    const animate = () => {
      rafId = window.requestAnimationFrame(animate);
      const st = stateRef.current;

      // Smoothly shift book to center on spine when open
      const targetBookX = st.isOpen ? 0 : -PAGE_W / 2;
      bookGroup.position.x = THREE.MathUtils.lerp(
        bookGroup.position.x,
        targetBookX,
        0.075
      );

      // Dynamic paper-block edge thickness as pages turn
      const turnedRatio = st.isOpen ? (st.spreadIndex + 1) / totalSheets : 0;
      const rightThick = Math.max(0.12, 1 - turnedRatio);
      rightPageBlock.scale.y = THREE.MathUtils.lerp(rightPageBlock.scale.y, rightThick, 0.1);
      rightPageBlock.position.y = 0.044 + (rightPageBlock.scale.y * 0.06) / 2;

      leftPageBlock.visible = st.isOpen && st.spreadIndex > 0;
      if (leftPageBlock.visible) {
        const leftThick = Math.max(0.12, turnedRatio);
        leftPageBlock.scale.y = THREE.MathUtils.lerp(leftPageBlock.scale.y, leftThick, 0.1);
        leftPageBlock.position.y = 0.044 + (leftPageBlock.scale.y * 0.06) / 2;
      }

      // Close-up dramatic oblique camera framing (like reference!) + cursor parallax tilt
      if (st.isOpen) {
        camPosTarget.set(st.mouseX * 0.28, 3.25 - st.mouseY * 0.18, 2.48);
        camLookTarget.set(st.mouseX * 0.12, 0.04, 0.12 + st.mouseY * 0.07);
      } else {
        camPosTarget.set(
          0.25 + st.mouseX * 0.38,
          4.85 - st.mouseY * 0.24,
          3.45
        );
        camLookTarget.set(0.05 + st.mouseX * 0.14, 0.04, 0.12 + st.mouseY * 0.09);
      }
      camera.position.lerp(camPosTarget, 0.065);
      camLookCurrent.lerp(camLookTarget, 0.075);
      camera.lookAt(camLookCurrent);

      // Animate sheets & vertex bending
      sheets.forEach((rig, i) => {
        const isBeingDragged = st.isDragging && st.dragSheetIdx === i;
        if (!isBeingDragged) {
          rig.progress = THREE.MathUtils.lerp(rig.progress, rig.target, 0.11);
          if (Math.abs(rig.progress - rig.target) < 0.001) {
            rig.progress = rig.target;
          }
        }
        rig.cornerLift = THREE.MathUtils.lerp(
          rig.cornerLift,
          rig.targetCornerLift,
          0.14
        );
        deformSheet(rig, i, totalSheets);
      });

      // Redraw any playing hovered video pages or dirty surfaces
      for (const s of allSurfaces) {
        if (s.needsRedraw || (s.kind === 'case' && s.hovered && s.video && !s.video.paused)) {
          s.redraw();
        }
      }

      renderer.render(scene, camera);
    };
    animate();

    return () => {
      window.cancelAnimationFrame(rafId);
      renderer.domElement.removeEventListener('pointermove', onPointerMove);
      renderer.domElement.removeEventListener('pointerdown', onPointerDown);
      renderer.domElement.removeEventListener('pointerup', onPointerUp);
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('resize', onResize);
      allSurfaces.forEach((s) => s.dispose());
      coverTex.dispose();
      oak.map.dispose();
      oak.bumpMap.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [locale]);

  const activeSpread =
    spreadIndex > 0 ? LENS_BOOK_SPREADS[spreadIndex - 1] ?? null : null;

  return (
    <section
      className={`lbook-section ${isOpen ? 'is-open' : ''}`}
      data-header-theme="dark"
      aria-label={t(
        'Catalogue 3D interactif de lentilles de contact',
        'Interactive 3D contact lens catalog book'
      )}
    >
      {/* Real-Time Three.js 3D Stage */}
      <div ref={mountRef} className="lbook-canvas-host" />

      {/* Editorial Title Overlay — smoothly shifts aside when book opens */}
      <div className="lbook-title-overlay">
        <p className="eyebrow">
          <span className="eyebrow-rule" />
          {t('Ophtalmic Contactologie · Livre 3D Interactif', 'Ophtalmic Contactology · Interactive 3D Book')}
        </p>
        <h2 className="cartier-serif-editorial lbook-title">
          {t(
            <>
              Le Catalogue <em>en volume.</em>
            </>,
            <>
              The Collection <em>in volume.</em>
            </>
          )}
        </h2>
        {!isOpen && (
          <p className="lbook-subtitle">
            {t(
              'Cliquez sur la couverture noire pour ouvrir le livre, survoler les vidéos 16:10 et tourner les pages à la main.',
              'Click the matte-black hardcover to open the book, hover 16:10 case videos, and turn pages by hand.'
            )}
          </p>
        )}
      </div>

      {/* Bottom Interactive HUD */}
      <div className="lbook-hud">
        {!isOpen ? (
          <button
            type="button"
            className="lbook-open-cta"
            onClick={() => controllerRef.current?.openBook()}
          >
            <span>{t('Ouvrir le catalogue', 'Open the catalog')}</span>
            <span aria-hidden="true">→</span>
          </button>
        ) : (
          <div className="lbook-controls-bar">
            <button
              type="button"
              className="lbook-hud-btn"
              onClick={() => controllerRef.current?.goToSpread(0)}
            >
              {t('Sommaire', 'Contents')}
            </button>

            <div className="lbook-pager">
              <button
                type="button"
                aria-label={t('Page précédente', 'Previous spread')}
                onClick={() => controllerRef.current?.prevSpread()}
              >
                ←
              </button>
              <span>
                {spreadIndex === 0
                  ? t('Sommaire', 'Contents')
                  : `${String(spreadIndex).padStart(2, '0')} / ${String(
                      LENS_BOOK_SPREADS.length
                    ).padStart(2, '0')}`}
              </span>
              <button
                type="button"
                aria-label={t('Page suivante', 'Next spread')}
                onClick={() => controllerRef.current?.nextSpread()}
              >
                →
              </button>
            </div>

            {activeSpread && (
              <button
                type="button"
                className="lbook-hud-btn lbook-hud-btn--gold"
                onClick={() => onOpenLens(activeSpread.left.productId)}
              >
                <span>
                  {t('Fiche', 'Sheet')} {activeSpread.left.title}
                </span>
                <span aria-hidden="true">↗</span>
              </button>
            )}

            <button
              type="button"
              className="lbook-hud-btn"
              onClick={() => controllerRef.current?.closeBook()}
            >
              {t('Fermer', 'Close')}
            </button>
          </div>
        )}

        {hoveredHint && <span className="lbook-hint-pill">{hoveredHint}</span>}
      </div>
    </section>
  );
}
