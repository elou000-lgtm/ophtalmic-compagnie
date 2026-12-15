import { useEffect, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { getLentillesData, type LensProduct } from '../data/lentilles';
import { getLensDetail } from '../data/lentillesDetails';
import { useLocale } from '../i18n/LocaleContext';

interface LentillesThreeShowcaseProps {
  onOpenLens: (id: string) => void;
}

interface ShowcaseBoxItem {
  product: LensProduct;
  familyName: string;
  image: string;
  shortDesc: string;
}

const SHOWCASE_LENS_IDS = [
  'hr-1-day',
  'hr-1-day-toric',
  'hr-1-day-progressive',
  'hr-perfexion-spheric',
  'hr-perfexion-toric',
  'hr-perfexion-progressive',
  'sweet-spheric',
  'sweet-1-day-spheric',
  'hydrofeel-55-aspheric',
  'rx-universel-spheric-sih',
  'rx-universel-myorelax',
  'access-1-day',
];

function clamp01(v: number) {
  return Math.max(0, Math.min(1, v));
}

function smoothstep(edge0: number, edge1: number, x: number) {
  const t = clamp01((x - edge0) / (edge1 - edge0));
  return t * t * (3 - 2 * t);
}

// Create a crisp, non-distorted pure-white packshot texture for each box front
function createBoxCardTexture(imageSrc: string, renderer: THREE.WebGLRenderer): THREE.CanvasTexture {
  const w = 640;
  const h = 480;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());

  const drawPlaceholder = () => {
    if (!ctx) return;
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = 'rgba(14, 14, 17, 0.08)';
    ctx.lineWidth = 4;
    ctx.strokeRect(2, 2, w - 4, h - 4);
    tex.needsUpdate = true;
  };
  drawPlaceholder();

  const img = new Image();
  img.crossOrigin = 'anonymous';
  img.onload = () => {
    if (!ctx) return;
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, w, h);

    // Preserve exact natural aspect ratio inside generous padding (zero box distortion!)
    const padX = 36;
    const padY = 34;
    const availW = w - padX * 2;
    const availH = h - padY * 2;
    const scale = Math.min(availW / img.naturalWidth, availH / img.naturalHeight);
    const dw = img.naturalWidth * scale;
    const dh = img.naturalHeight * scale;
    const dx = (w - dw) * 0.5;
    const dy = (h - dh) * 0.5;
    ctx.drawImage(img, dx, dy, dw, dh);

    ctx.strokeStyle = 'rgba(14, 14, 17, 0.09)';
    ctx.lineWidth = 3;
    ctx.strokeRect(1.5, 1.5, w - 3, h - 3);
    tex.needsUpdate = true;
  };
  img.src = imageSrc;
  return tex;
}

export function LentillesThreeShowcase({ onOpenLens }: LentillesThreeShowcaseProps) {
  const { locale, t } = useLocale();
  const { families } = useMemo(() => getLentillesData(locale), [locale]);

  const items = useMemo<ShowcaseBoxItem[]>(() => {
    const byId = new Map<string, { product: LensProduct; familyName: string }>();
    for (const fam of families) {
      for (const prod of fam.products) {
        byId.set(prod.id, { product: prod, familyName: fam.name });
      }
    }
    return SHOWCASE_LENS_IDS.map((id) => byId.get(id))
      .filter((x): x is NonNullable<typeof x> => Boolean(x))
      .map(({ product, familyName }) => ({
        product,
        familyName,
        image: `/images/lentilles/${product.id}.webp`,
        shortDesc: product.tagline
          ? product.tagline
          : `${product.renewal} · ${product.correction}`,
      }));
  }, [families]);

  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);
  const [isDarkStage, setIsDarkStage] = useState(false);

  const trackRef = useRef<HTMLElement | null>(null);
  const mountRef = useRef<HTMLDivElement | null>(null);
  const titleLine1Ref = useRef<HTMLSpanElement | null>(null);
  const titleLine2Ref = useRef<HTMLSpanElement | null>(null);
  const heroTitleWrapRef = useRef<HTMLDivElement | null>(null);
  const shutterLeftRef = useRef<HTMLDivElement | null>(null);
  const shutterRightRef = useRef<HTMLDivElement | null>(null);
  const darkOverlayRef = useRef<HTMLDivElement | null>(null);
  const chromaWrapRef = useRef<HTMLDivElement | null>(null);
  const chromaRedRef = useRef<HTMLSpanElement | null>(null);
  const chromaBlueRef = useRef<HTMLSpanElement | null>(null);

  const themeRef = useRef(theme);
  themeRef.current = theme;
  const selectedRef = useRef<number | null>(selectedIdx);
  selectedRef.current = selectedIdx;
  const hoveredRef = useRef<number | null>(null);

  // Keyboard navigation in detail modal
  useEffect(() => {
    if (selectedIdx === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedIdx(null);
      else if (e.key === 'ArrowRight') {
        setSelectedIdx((prev) => (prev === null ? null : (prev + 1) % items.length));
      } else if (e.key === 'ArrowLeft') {
        setSelectedIdx((prev) =>
          prev === null ? null : (prev - 1 + items.length) % items.length
        );
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [selectedIdx, items.length]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.set(0, 0, 8.2);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    // Procedural studio environment for iridescent glass reflections
    const pmrem = new THREE.PMREMGenerator(renderer);
    const envRT = pmrem.fromScene(new RoomEnvironment(), 0.04);
    scene.environment = envRT.texture;

    // Lighting
    const ambient = new THREE.AmbientLight(0xffffff, 0.95);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight(0xfffaf0, 1.85);
    keyLight.position.set(4, 6, 7);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x9ec5ff, 1.2);
    rimLight.position.set(-5, -3, 4);
    scene.add(rimLight);

    const accentLight = new THREE.PointLight(0xd6c193, 2.2, 22);
    accentLight.position.set(0, 2.5, 4);
    scene.add(accentLight);

    // ── 1. IRIDESCENT GLASS LOGO (Floats on screen 1 -> docks in header) ──
    const logoGroup = new THREE.Group();
    const glassMat = new THREE.MeshPhysicalMaterial({
      color: 0xffffff,
      roughness: 0.06,
      metalness: 0.04,
      transmission: 0.92,
      ior: 1.52,
      thickness: 0.9,
      iridescence: 1.0,
      iridescenceIOR: 1.38,
      iridescenceThicknessRange: [180, 680],
      clearcoat: 1.0,
      clearcoatRoughness: 0.05,
    });

    const outerRing = new THREE.Mesh(new THREE.TorusGeometry(0.95, 0.14, 36, 96), glassMat);
    logoGroup.add(outerRing);

    const innerRing = new THREE.Mesh(new THREE.TorusGeometry(0.56, 0.055, 24, 72), glassMat);
    innerRing.rotation.x = Math.PI * 0.18;
    logoGroup.add(innerRing);

    const coreLens = new THREE.Mesh(
      new THREE.SphereGeometry(0.38, 48, 32),
      new THREE.MeshPhysicalMaterial({
        color: 0xf7f2e6,
        roughness: 0.08,
        metalness: 0.12,
        transmission: 0.85,
        ior: 1.48,
        thickness: 0.6,
        iridescence: 1.0,
        iridescenceIOR: 1.45,
        iridescenceThicknessRange: [240, 740],
      })
    );
    coreLens.scale.set(1, 1, 0.42);
    logoGroup.add(coreLens);
    scene.add(logoGroup);

    // ── 2. S-CURVE FLOATING CONTACT LENSES (Act 1) ────────────────────────
    const sCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-2.6, -5.6, -2.5),
      new THREE.Vector3(-1.4, -2.4, 2.2),
      new THREE.Vector3(0.4, -0.2, 5.4), // glides right near the camera!
      new THREE.Vector3(1.9, 2.3, 1.8),
      new THREE.Vector3(0.5, 6.2, -4.8), // ascends into the sky
    ]);

    const lensDomeGeo = new THREE.SphereGeometry(0.56, 40, 24, 0, Math.PI * 2, 0, Math.PI * 0.42);
    const lensMat = new THREE.MeshPhysicalMaterial({
      color: 0xeaf6ff,
      roughness: 0.04,
      metalness: 0.0,
      transmission: 0.94,
      ior: 1.42,
      thickness: 0.25,
      iridescence: 0.95,
      iridescenceIOR: 1.33,
      iridescenceThicknessRange: [150, 560],
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.92,
    });

    const lensRimGeo = new THREE.TorusGeometry(0.56 * Math.sin(Math.PI * 0.42), 0.014, 14, 64);
    const lensRimMat = new THREE.MeshPhysicalMaterial({
      color: 0xffffff,
      roughness: 0.12,
      metalness: 0.25,
      iridescence: 1.0,
      transparent: true,
      opacity: 0.72,
    });

    const sCurveLenses: Array<{ group: THREE.Group; offset: number; spin: number }> = [];
    const LENS_COUNT = 9;
    for (let i = 0; i < LENS_COUNT; i++) {
      const g = new THREE.Group();
      const dome = new THREE.Mesh(lensDomeGeo, lensMat);
      dome.rotation.x = Math.PI * 0.5;
      const rim = new THREE.Mesh(lensRimGeo, lensRimMat);
      rim.position.z = 0.56 * Math.cos(Math.PI * 0.42);
      g.add(dome, rim);
      scene.add(g);
      sCurveLenses.push({
        group: g,
        offset: i / LENS_COUNT,
        spin: 0.6 + (i % 3) * 0.35,
      });
    }

    // ── 3. 12 CONTACT LENS PRODUCT BOXES (Grid -> 3D Fibonacci Sphere) ────
    const boxGeo = new THREE.BoxGeometry(1.6, 1.2, 0.09);
    const sideMat = new THREE.MeshStandardMaterial({
      color: 0xf4f2ed,
      roughness: 0.4,
      metalness: 0.05,
    });
    const backMat = new THREE.MeshStandardMaterial({
      color: 0xeae6dc,
      roughness: 0.45,
      metalness: 0.06,
    });

    const textures: THREE.Texture[] = [];
    const goldenAngle = Math.PI * (3 - Math.sqrt(5));

    interface BoxNode {
      mesh: THREE.Mesh;
      index: number;
      enterFrom: THREE.Vector3;
      sphereUnit: THREE.Vector3;
      phase: number;
      hoverLerp: number;
    }

    const boxes: BoxNode[] = items.map((item, i) => {
      const frontTex = createBoxCardTexture(item.image, renderer);
      textures.push(frontTex);
      const frontMat = new THREE.MeshStandardMaterial({
        map: frontTex,
        roughness: 0.32,
        metalness: 0.02,
      });

      const mats = [sideMat, sideMat, sideMat, sideMat, frontMat, backMat];
      const mesh = new THREE.Mesh(boxGeo, mats);
      mesh.userData = { boxIndex: i };
      scene.add(mesh);

      // Entry vectors from all edges of the screen
      const angle = (i / items.length) * Math.PI * 2 + 0.35;
      const dist = 10.5 + (i % 3) * 2.2;
      const enterFrom = new THREE.Vector3(
        Math.cos(angle) * dist,
        Math.sin(angle) * (dist * 0.72),
        -5.5 + (i % 4) * 1.4
      );

      // Fibonacci sphere coordinates for Act 3
      const y = 1 - (i / Math.max(1, items.length - 1)) * 2;
      const r = Math.sqrt(Math.max(0, 1 - y * y));
      const theta = goldenAngle * i;
      const sphereUnit = new THREE.Vector3(Math.cos(theta) * r, y, Math.sin(theta) * r);

      return {
        mesh,
        index: i,
        enterFrom,
        sphereUnit,
        phase: i * 0.73,
        hoverLerp: 0,
      };
    });

    // Pointer, velocity (for RGB split), and raycaster
    const pointer = new THREE.Vector2(99, 99);
    const pointerNorm = { x: 0, y: 0, sx: 0, sy: 0 };
    const chroma = { vx: 0, vy: 0, lastX: 0, lastY: 0, initialized: false };
    const raycaster = new THREE.Raycaster();

    const onPointerMove = (e: PointerEvent) => {
      const rect = renderer.domElement.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
      pointer.set(nx, ny);
      pointerNorm.x = nx;
      pointerNorm.y = ny;

      if (chroma.initialized) {
        const dx = e.clientX - chroma.lastX;
        const dy = e.clientY - chroma.lastY;
        const speed = Math.hypot(dx, dy);
        if (speed > 10) {
          chroma.vx = Math.max(-18, Math.min(18, chroma.vx + dx * 0.34));
          chroma.vy = Math.max(-10, Math.min(10, chroma.vy + dy * 0.22));
        }
      }
      chroma.lastX = e.clientX;
      chroma.lastY = e.clientY;
      chroma.initialized = true;
    };

    const onPointerLeave = () => {
      pointer.set(99, 99);
      pointerNorm.x = 0;
      pointerNorm.y = 0;
      if (hoveredRef.current !== null) {
        hoveredRef.current = null;
        setHoveredIdx(null);
      }
    };

    const onClick = (e: MouseEvent) => {
      if (selectedRef.current !== null) return;
      const rect = renderer.domElement.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
      raycaster.setFromCamera(new THREE.Vector2(nx, ny), camera);
      const hits = raycaster.intersectObjects(
        boxes.map((b) => b.mesh),
        false
      );
      if (hits.length > 0) {
        const idx = hits[0].object.userData?.boxIndex;
        if (typeof idx === 'number') {
          setSelectedIdx(idx);
        }
      }
    };

    renderer.domElement.addEventListener('pointermove', onPointerMove);
    renderer.domElement.addEventListener('pointerleave', onPointerLeave);
    renderer.domElement.addEventListener('click', onClick);

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', onResize);

    // Helper for responsive grid layout (zero distortion, clearly legible on phones)
    const getGridPosition = (i: number, w: number): { pos: THREE.Vector3; scale: number } => {
      if (w < 640) {
        // 2 columns x 6 rows on mobile
        const cols = 2;
        const rows = Math.ceil(items.length / cols);
        const col = i % cols;
        const row = Math.floor(i / cols);
        const spacingX = 1.68;
        const spacingY = 1.12;
        return {
          pos: new THREE.Vector3(
            (col - (cols - 1) * 0.5) * spacingX,
            ((rows - 1) * 0.5 - row) * spacingY - 0.12,
            -1.4
          ),
          scale: 0.78,
        };
      }
      if (w < 1024) {
        // 3 columns x 4 rows on tablet
        const cols = 3;
        const rows = Math.ceil(items.length / cols);
        const col = i % cols;
        const row = Math.floor(i / cols);
        return {
          pos: new THREE.Vector3(
            (col - (cols - 1) * 0.5) * 2.02,
            ((rows - 1) * 0.5 - row) * 1.46 - 0.12,
            -0.3
          ),
          scale: 0.94,
        };
      }
      // 4 columns x 3 rows on desktop
      const cols = 4;
      const rows = Math.ceil(items.length / cols);
      const col = i % cols;
      const row = Math.floor(i / cols);
      return {
        pos: new THREE.Vector3(
          (col - (cols - 1) * 0.5) * 2.18,
          ((rows - 1) * 0.5 - row) * 1.66 - 0.14,
          0.1
        ),
        scale: 1.02,
      };
    };

    const clock = new THREE.Clock();
    const bgLight = new THREE.Color('#f7f5f0');
    const bgDark = new THREE.Color('#060609');
    const curBg = new THREE.Color('#f7f5f0');

    let rafId = 0;
    let smoothP = 0;
    let sphereAngle = 0;

    const tick = () => {
      rafId = window.requestAnimationFrame(tick);
      const dt = Math.min(0.05, clock.getDelta());
      const elapsed = clock.elapsedTime;

      const track = trackRef.current;
      let rawP = 0;
      if (track) {
        const rect = track.getBoundingClientRect();
        const total = Math.max(1, track.offsetHeight - window.innerHeight);
        rawP = clamp01(-rect.top / total);
      }
      smoothP += (rawP - smoothP) * 0.12;
      const p = smoothP;

      pointerNorm.sx += (pointerNorm.x - pointerNorm.sx) * 0.08;
      pointerNorm.sy += (pointerNorm.y - pointerNorm.sy) * 0.08;

      // Scroll-driven Act transitions
      const logoDockT = smoothstep(0.02, 0.24, p);
      const gridInT = smoothstep(0.24, 0.44, p);
      const shutterT = smoothstep(0.68, 0.80, p);
      const sphereT = smoothstep(0.72, 0.88, p);

      const darkActive = themeRef.current === 'dark' || shutterT > 0.55;
      setIsDarkStage((prev) => (prev === darkActive ? prev : darkActive));

      // Smoothly blend 3D background color
      const targetBg = themeRef.current === 'dark' ? bgDark : bgLight.clone().lerp(bgDark, shutterT);
      curBg.lerp(targetBg, 0.12);
      scene.background = curBg;

      // ── Update 1: Iridescent Glass Logo ──
      const isMobile = (container.clientWidth || window.innerWidth) < 640;
      const startY = isMobile ? 0.65 : 0.45;
      const dockY = isMobile ? 2.55 : 2.72;
      const logoScale = THREE.MathUtils.lerp(isMobile ? 0.78 : 1.05, 0.24, logoDockT);
      logoGroup.position.set(
        pointerNorm.sx * 0.18 * (1 - logoDockT),
        THREE.MathUtils.lerp(startY, dockY, logoDockT) + Math.sin(elapsed * 1.4) * 0.07 * (1 - logoDockT),
        THREE.MathUtils.lerp(1.4, 0.5, logoDockT)
      );
      logoGroup.scale.setScalar(logoScale);
      logoGroup.rotation.y = elapsed * 0.45 + pointerNorm.sx * 0.35;
      logoGroup.rotation.x = Math.sin(elapsed * 0.7) * 0.16 - pointerNorm.sy * 0.22;

      // ── Update 2: Act 1 Title sliding in from screen edges ──
      const titleEnter = smoothstep(0.01, 0.14, p);
      const titleExit = smoothstep(0.22, 0.31, p);
      const titleVis = clamp01((0.25 + titleEnter * 0.75) * (1 - titleExit));
      if (heroTitleWrapRef.current) {
        heroTitleWrapRef.current.style.opacity = titleVis.toFixed(3);
        heroTitleWrapRef.current.style.visibility = titleVis > 0.01 ? 'visible' : 'hidden';
      }
      if (titleLine1Ref.current && titleLine2Ref.current) {
        const offsetX = (1 - titleEnter) * 38 + titleExit * 24;
        titleLine1Ref.current.style.transform = `translate3d(${(-offsetX).toFixed(2)}vw, 0, 0)`;
        titleLine2Ref.current.style.transform = `translate3d(${offsetX.toFixed(2)}vw, 0, 0)`;
      }

      // ── Update 3: S-Curve Contact Lenses (Act 1 -> sky) ──
      const sCurveWindow = smoothstep(0.0, 0.34, p);
      const sCurveFade = 1 - smoothstep(0.30, 0.40, p);
      for (const item of sCurveLenses) {
        const u = clamp01((sCurveWindow * 1.35 + item.offset * 0.55 - 0.32));
        const visible = u > 0.01 && u < 0.99 && sCurveFade > 0.01;
        item.group.visible = visible;
        if (visible) {
          const pt = sCurve.getPoint(u);
          item.group.position.copy(pt);
          item.group.position.x += Math.sin(elapsed * 1.1 + item.offset * 6) * 0.14;
          item.group.rotation.y = elapsed * item.spin + u * Math.PI * 1.5;
          item.group.rotation.x = Math.cos(elapsed * 0.8 + item.offset * 4) * 0.45 + 0.35;
          const sc = (0.72 + Math.sin(u * Math.PI) * 0.42) * sCurveFade;
          item.group.scale.setScalar(sc);
        }
      }

      // ── Update 4: 12 Contact Lens Boxes (Enter -> Grid -> Sphere) ──
      sphereAngle += dt * 0.22;
      const cw = container.clientWidth || window.innerWidth;
      const sphereRadius = cw < 640 ? 2.55 : cw < 1024 ? 3.4 : 4.25;

      // Raycast in Grid phase (Act 2)
      let currentHit: number | null = null;
      const inInteractiveGrid = gridInT > 0.8 && sphereT < 0.25 && selectedRef.current === null;
      if (inInteractiveGrid && pointer.x < 10) {
        raycaster.setFromCamera(pointer, camera);
        const hits = raycaster.intersectObjects(
          boxes.map((b) => b.mesh),
          false
        );
        if (hits.length > 0) {
          const idx = hits[0].object.userData?.boxIndex;
          if (typeof idx === 'number') currentHit = idx;
        }
      }
      if (currentHit !== hoveredRef.current) {
        hoveredRef.current = currentHit;
        setHoveredIdx(currentHit);
        renderer.domElement.style.cursor = currentHit !== null ? 'pointer' : 'default';
      }

      const cosS = Math.cos(sphereAngle + pointerNorm.sx * 0.45);
      const sinS = Math.sin(sphereAngle + pointerNorm.sx * 0.45);

      for (const b of boxes) {
        const { pos: gridPos, scale: gridScale } = getGridPosition(b.index, cw);

        // Stagger each box's entry slightly
        const localIn = smoothstep(0.22 + b.index * 0.012, 0.40 + b.index * 0.012, p);

        // Position from edges -> Grid
        const pos = b.enterFrom.clone().lerp(gridPos, localIn);

        // Gentle breeze & cursor drift in Grid phase (zero scale distortion!)
        const breezeFactor = localIn * (1 - sphereT);
        pos.y += Math.sin(elapsed * 1.15 + b.phase) * 0.055 * breezeFactor;
        pos.x += Math.cos(elapsed * 0.85 + b.phase) * 0.03 * breezeFactor;

        // Hover pop-forward in Grid phase
        const isHovered = hoveredRef.current === b.index && inInteractiveGrid;
        b.hoverLerp += ((isHovered ? 1 : 0) - b.hoverLerp) * 0.14;
        pos.z += b.hoverLerp * 0.58;

        // Sphere position in Act 3 (rotating slowly behind the title)
        const sx = b.sphereUnit.x * cosS - b.sphereUnit.z * sinS;
        const sz = b.sphereUnit.x * sinS + b.sphereUnit.z * cosS;
        const sy = b.sphereUnit.y;
        const spherePos = new THREE.Vector3(
          sx * sphereRadius,
          sy * (sphereRadius * 0.68),
          sz * sphereRadius - 2.4
        );

        pos.lerp(spherePos, sphereT);
        b.mesh.position.copy(pos);

        // Uniform scale so boxes are NEVER distorted
        const baseScale = THREE.MathUtils.lerp(gridScale * 0.65, gridScale, localIn);
        const finalScale = THREE.MathUtils.lerp(baseScale + b.hoverLerp * 0.1, gridScale * 0.86, sphereT);
        b.mesh.scale.setScalar(finalScale);
        b.mesh.visible = localIn > 0.01;

        // Gentle rotation towards cursor & breeze in grid, tangent outward in sphere
        const gridRotY = pointerNorm.sx * 0.22 + Math.sin(elapsed * 0.9 + b.phase) * 0.06;
        const gridRotX = -pointerNorm.sy * 0.16 + Math.cos(elapsed * 0.75 + b.phase) * 0.04;
        const sphereRotY = Math.atan2(sx, sz);
        b.mesh.rotation.y = THREE.MathUtils.lerp(gridRotY, sphereRotY, sphereT);
        b.mesh.rotation.x = THREE.MathUtils.lerp(gridRotX, -sy * 0.25, sphereT);
        b.mesh.rotation.z = Math.sin(elapsed * 0.7 + b.phase) * 0.025 * breezeFactor;
      }

      // ── Update 5: Closing Panels (Act 2 -> Act 3 Dark Section) ──
      // Panels sweep inward (0.67 -> 0.76) then part softly (0.78 -> 0.86) revealing the dark sphere!
      const closeIn = smoothstep(0.66, 0.75, p);
      const openOut = smoothstep(0.77, 0.86, p);
      const panelCover = clamp01(closeIn * (1 - openOut));
      if (shutterLeftRef.current && shutterRightRef.current) {
        const pct = (1 - panelCover) * 100;
        shutterLeftRef.current.style.transform = `translate3d(${(-pct).toFixed(2)}%, 0, 0)`;
        shutterRightRef.current.style.transform = `translate3d(${pct.toFixed(2)}%, 0, 0)`;
      }

      // ── Update 6: Act 3 Dark Title + Red/Blue Chromatic Split on Rapid Cursor ──
      const darkTitleVis = smoothstep(0.78, 0.89, p);
      if (darkOverlayRef.current) {
        darkOverlayRef.current.style.opacity = darkTitleVis.toFixed(3);
        darkOverlayRef.current.style.visibility = darkTitleVis > 0.01 ? 'visible' : 'hidden';
      }

      // Elastic decay of chromatic RGB velocity
      chroma.vx *= 0.84;
      chroma.vy *= 0.84;
      if (Math.abs(chroma.vx) < 0.05) chroma.vx = 0;
      if (Math.abs(chroma.vy) < 0.05) chroma.vy = 0;

      if (chromaRedRef.current && chromaBlueRef.current) {
        const mag = Math.hypot(chroma.vx, chroma.vy);
        const rgbOp = clamp01(mag / 8) * 0.85 * darkTitleVis;
        chromaRedRef.current.style.opacity = rgbOp.toFixed(3);
        chromaRedRef.current.style.transform = `translate3d(${chroma.vx.toFixed(1)}px, ${chroma.vy.toFixed(1)}px, 0)`;
        chromaBlueRef.current.style.opacity = rgbOp.toFixed(3);
        chromaBlueRef.current.style.transform = `translate3d(${(-chroma.vx).toFixed(1)}px, ${(-chroma.vy).toFixed(1)}px, 0)`;
      }

      renderer.render(scene, camera);
    };

    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', onResize);
      renderer.domElement.removeEventListener('pointermove', onPointerMove);
      renderer.domElement.removeEventListener('pointerleave', onPointerLeave);
      renderer.domElement.removeEventListener('click', onClick);
      textures.forEach((tx) => tx.dispose());
      envRT.dispose();
      pmrem.dispose();
      renderer.dispose();
    };
  }, [items]);

  const hoveredItem = hoveredIdx !== null ? items[hoveredIdx] ?? null : null;
  const selectedItem = selectedIdx !== null ? items[selectedIdx] ?? null : null;
  const selectedDetail = selectedItem
    ? getLensDetail(selectedItem.product.id, locale)
    : null;

  return (
    <section
      ref={trackRef}
      className={`l3d-track ${isDarkStage ? 'is-dark-stage' : ''}`}
      data-theme={theme}
      data-header-theme={isDarkStage ? 'dark' : 'light'}
      aria-label={t(
        'Expérience Three.js interactive des lentilles de contact',
        'Interactive Three.js contact lens showcase'
      )}
    >
      <div className="l3d-sticky">
        {/* Three.js WebGL Canvas */}
        <div ref={mountRef} className="l3d-canvas-mount" />

        {/* Light / Dark Theme Switcher */}
        <div className="l3d-theme-bar">
          <button
            type="button"
            className={`l3d-theme-btn ${theme === 'light' ? 'is-active' : ''}`}
            onClick={() => setTheme('light')}
          >
            {t('Clair', 'Light')}
          </button>
          <button
            type="button"
            className={`l3d-theme-btn ${theme === 'dark' ? 'is-active' : ''}`}
            onClick={() => setTheme('dark')}
          >
            {t('Sombre', 'Dark')}
          </button>
        </div>

        {/* ACT 1: Title sliding in from screen edges */}
        <div ref={heroTitleWrapRef} className="l3d-hero-title-wrap">
          <h2 className="cartier-serif-editorial l3d-hero-title">
            <span ref={titleLine1Ref} className="l3d-title-line">
              {t('Lentilles de contact', 'Contact lenses')}
            </span>
            <span ref={titleLine2Ref} className="l3d-title-line l3d-title-line--italic">
              {t('Pensées pour votre quotidien', 'Designed for your everyday')}
            </span>
          </h2>
        </div>

        {/* ACT 2: Hover Preview Card (fades smoothly in with name + real short description) */}
        <div
          className={`l3d-hover-card ${hoveredItem && !selectedItem ? 'is-visible' : ''}`}
          aria-live="polite"
        >
          {hoveredItem && (
            <>
              <div className="l3d-hover-thumb">
                <img src={hoveredItem.image} alt={hoveredItem.product.name} />
              </div>
              <div className="l3d-hover-info">
                <span className="l3d-hover-family">{hoveredItem.familyName}</span>
                <h3>{hoveredItem.product.name}</h3>
                <p>{hoveredItem.shortDesc}</p>
              </div>
            </>
          )}
        </div>

        {/* Closing Architectural Panels -> Dark Section */}
        <div ref={shutterLeftRef} className="l3d-shutter l3d-shutter--left" aria-hidden="true" />
        <div ref={shutterRightRef} className="l3d-shutter l3d-shutter--right" aria-hidden="true" />

        {/* ACT 3: Dark Section Editorial Title (with Red/Blue RGB split on rapid cursor move) */}
        <div ref={darkOverlayRef} className="l3d-dark-overlay">
          <div ref={chromaWrapRef} className="l3d-chroma-wrap">
            <span ref={chromaRedRef} className="l3d-chroma-layer l3d-chroma-layer--red" aria-hidden="true">
              {t('Ophtalmic Contactologie', 'Ophtalmic Contactology')}
            </span>
            <span ref={chromaBlueRef} className="l3d-chroma-layer l3d-chroma-layer--blue" aria-hidden="true">
              {t('Ophtalmic Contactologie', 'Ophtalmic Contactology')}
            </span>
            <h2 className="cartier-serif-editorial l3d-chroma-main">
              {t('Ophtalmic Contactologie', 'Ophtalmic Contactology')}
            </h2>
          </div>
          <p className="l3d-dark-sub">
            {t(
              'Journalières, mensuelles, toriques, progressives et sur-mesure.',
              'Daily, monthly, toric, progressive, and custom-made.'
            )}
          </p>
        </div>

        {/* CLICK DETAIL MODAL (Strict real content from lentilles.ts / lentillesDetails.ts) */}
        {selectedItem && selectedIdx !== null && (
          <div
            className="l3d-modal-backdrop"
            role="dialog"
            aria-modal="true"
            aria-label={selectedItem.product.name}
            onClick={() => setSelectedIdx(null)}
          >
            <div className="l3d-modal-card" onClick={(e) => e.stopPropagation()}>
              <button
                type="button"
                className="l3d-modal-close"
                aria-label={t('Fermer', 'Close')}
                onClick={() => setSelectedIdx(null)}
              >
                ✕
              </button>

              <div className="l3d-modal-visual">
                <img
                  key={selectedItem.product.id}
                  src={selectedItem.image}
                  alt={selectedItem.product.name}
                />
              </div>

              <div className="l3d-modal-body">
                <p className="eyebrow eyebrow--light">
                  <span className="eyebrow-rule" />
                  {selectedItem.familyName} · {selectedItem.product.renewal}
                </p>

                <h3 className="cartier-serif-editorial l3d-modal-title">
                  {selectedItem.product.name}
                </h3>

                <p className="l3d-modal-desc">
                  {selectedDetail?.paragraphs?.[0] ?? selectedItem.shortDesc}
                </p>

                <div className="l3d-modal-specs">
                  <div>
                    <span>{t('Correction', 'Correction')}</span>
                    <strong>{selectedItem.product.correction}</strong>
                  </div>
                  <div>
                    <span>{t('Matériau', 'Material')}</span>
                    <strong>{selectedItem.product.material}</strong>
                  </div>
                  <div>
                    <span>{t('Renouvellement', 'Replacement')}</span>
                    <strong>{selectedItem.product.renewal}</strong>
                  </div>
                  {selectedDetail?.specs?.[0] && (
                    <div>
                      <span>{selectedDetail.specs[0].label}</span>
                      <strong>{selectedDetail.specs[0].value}</strong>
                    </div>
                  )}
                </div>

                <div className="l3d-modal-actions">
                  <button
                    type="button"
                    className="cta-luxury cta-luxury--dark"
                    onClick={() => {
                      const id = selectedItem.product.id;
                      setSelectedIdx(null);
                      onOpenLens(id);
                    }}
                  >
                    <span>{t('Voir la fiche produit', 'View product sheet')}</span>
                    <span className="cta-arrow" aria-hidden="true">→</span>
                  </button>

                  <div className="l3d-modal-nav">
                    <button
                      type="button"
                      aria-label={t('Précédent', 'Previous')}
                      onClick={() =>
                        setSelectedIdx((selectedIdx - 1 + items.length) % items.length)
                      }
                    >
                      ‹
                    </button>
                    <span>
                      {String(selectedIdx + 1).padStart(2, '0')} / {String(items.length).padStart(2, '0')}
                    </span>
                    <button
                      type="button"
                      aria-label={t('Suivant', 'Next')}
                      onClick={() => setSelectedIdx((selectedIdx + 1) % items.length)}
                    >
                      ›
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
