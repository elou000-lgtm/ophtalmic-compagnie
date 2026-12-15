import { useEffect, useMemo, useRef, useState } from 'react';
import { getLentillesData, type LensProduct } from '../data/lentilles';
import { getLensDetail } from '../data/lentillesDetails';
import { useLocale } from '../i18n/LocaleContext';

interface IrisSpherePortfolioProps {
  onOpenLens: (id: string) => void;
}

interface SphereLensItem {
  product: LensProduct;
  familyName: string;
  materialBadge: string;
  image: string;
  // Unit sphere coordinates (Fibonacci lattice)
  nx: number;
  ny: number;
  nz: number;
}

const SPHERE_LENS_IDS = [
  'hr-1-day',
  'hr-1-day-toric',
  'hr-1-day-progressive',
  'hr-perfexion-spheric',
  'hr-perfexion-toric',
  'hr-perfexion-progressive',
  'hr-perfexion-rx-toric',
  'hr-perfexion-rx-toric-progressive',
  'sweet-spheric',
  'sweet-toric',
  'sweet-progressive',
  'sweet-1-day-spheric',
  'sweet-1-day-progressive',
  'hydrofeel-55-aspheric',
  'hydrofeel-55-toric',
  'rx-universel-spheric-sih',
  'rx-universel-toric-sih',
  'rx-universel-progressive-sih',
  'rx-universel-myorelax',
  'rx-universel-myorelax-toric',
  'srt-spheric',
  'access-1-day',
];

export function IrisSpherePortfolio({ onOpenLens }: IrisSpherePortfolioProps) {
  const { locale, t } = useLocale();
  const { families } = useMemo(() => getLentillesData(locale), [locale]);

  const items = useMemo<SphereLensItem[]>(() => {
    const byId = new Map<
      string,
      { product: LensProduct; familyName: string; materialBadge: string }
    >();
    for (const fam of families) {
      for (const prod of fam.products) {
        byId.set(prod.id, {
          product: prod,
          familyName: fam.name,
          materialBadge: fam.materialBadge,
        });
      }
    }
    const found = SPHERE_LENS_IDS.map((id) => byId.get(id)).filter(
      (x): x is NonNullable<typeof x> => Boolean(x)
    );
    const n = found.length;
    const goldenAngle = Math.PI * (3 - Math.sqrt(5));
    return found.map((entry, i) => {
      const y = 1 - (i / Math.max(1, n - 1)) * 2; // 1 .. -1
      const r = Math.sqrt(Math.max(0, 1 - y * y));
      const theta = goldenAngle * i;
      return {
        ...entry,
        image: `/images/lentilles/${entry.product.id}.webp`,
        nx: Math.cos(theta) * r,
        ny: y,
        nz: Math.sin(theta) * r,
      };
    });
  }, [families]);

  // Phase UI state: 'eye' | 'diving' | 'sphere'
  const [phase, setPhase] = useState<'eye' | 'sphere'>('eye');
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);

  // Refs for zero-rerender 60fps animation
  const stageRef = useRef<HTMLElement | null>(null);
  const eyeLayerRef = useRef<HTMLDivElement | null>(null);
  const forestLayerRef = useRef<HTMLDivElement | null>(null);
  const forestCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const sphereLayerRef = useRef<HTMLDivElement | null>(null);
  const cardRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const animRef = useRef({
    // Portal progress: 0 = macro eye, 0.35 = inside iris/forest, 0.72 = forest -> darkness, 1 = sphere full
    progress: 0,
    targetProgress: 0,
    // Sphere 3D rotation (radians)
    rotX: 0.14,
    rotY: 0,
    velX: 0,
    velY: 0.0028,
    dragging: false,
    dragMoved: false,
    lastX: 0,
    lastY: 0,
    selected: false,
    radius: 265,
  });

  useEffect(() => {
    animRef.current.selected = selectedIdx !== null;
  }, [selectedIdx]);

  // Keyboard navigation when a product panel is open
  useEffect(() => {
    if (selectedIdx === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedIdx(null);
      } else if (e.key === 'ArrowRight') {
        setSelectedIdx((prev) =>
          prev === null ? null : (prev + 1) % items.length
        );
      } else if (e.key === 'ArrowLeft') {
        setSelectedIdx((prev) =>
          prev === null ? null : (prev - 1 + items.length) % items.length
        );
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [selectedIdx, items.length]);

  const enterSphere = () => {
    animRef.current.targetProgress = 1;
    setPhase('sphere');
  };

  const resetToEye = () => {
    setSelectedIdx(null);
    animRef.current.targetProgress = 0;
    setPhase('eye');
  };

  // Draw atmospheric twilight pine forest corridor onto canvas once
  useEffect(() => {
    const canvas = forestCanvasRef.current;
    if (!canvas) return;
    const w = 1600;
    const h = 900;
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const cx = w / 2;
    const cy = h * 0.48;

    // Deep emerald-obsidian twilight sky
    const sky = ctx.createRadialGradient(cx, cy, 20, cx, cy, w * 0.65);
    sky.addColorStop(0, '#071412');
    sky.addColorStop(0.28, '#0f2822');
    sky.addColorStop(0.6, '#071110');
    sky.addColorStop(1, '#020405');
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, w, h);

    // Volumetric golden-champagne twilight shafts radiating from vanishing center
    for (let i = 0; i < 14; i++) {
      const ang = (i / 14) * Math.PI * 2 + 0.12;
      const spread = 0.045 + (i % 3) * 0.02;
      ctx.save();
      ctx.translate(cx, cy);
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(Math.cos(ang - spread) * w, Math.sin(ang - spread) * w);
      ctx.lineTo(Math.cos(ang + spread) * w, Math.sin(ang + spread) * w);
      ctx.closePath();
      const rayGrad = ctx.createRadialGradient(0, 0, 10, 0, 0, w * 0.55);
      rayGrad.addColorStop(0, 'rgba(214, 193, 147, 0.14)');
      rayGrad.addColorStop(0.55, 'rgba(72, 138, 118, 0.06)');
      rayGrad.addColorStop(1, 'transparent');
      ctx.fillStyle = rayGrad;
      ctx.fill();
      ctx.restore();
    }

    // Layered pine silhouettes framing the vanishing corridor (far -> near)
    const layers = [
      { count: 28, color: 'rgba(13, 34, 28, 0.62)', minGap: 90, maxW: 26 },
      { count: 22, color: 'rgba(8, 22, 19, 0.82)', minGap: 185, maxW: 44 },
      { count: 16, color: 'rgba(4, 10, 10, 0.96)', minGap: 310, maxW: 72 },
    ];
    layers.forEach((layer, li) => {
      for (let i = 0; i < layer.count; i++) {
        const side = i % 2 === 0 ? -1 : 1;
        const t = Math.floor(i / 2) / (layer.count / 2);
        const tx = cx + side * (layer.minGap + t * (w * 0.52 - layer.minGap));
        const trunkW = 8 + (1 - t) * (layer.maxW * 0.25) + li * 4;

        ctx.fillStyle = layer.color;
        // Tall trunk
        ctx.fillRect(tx - trunkW / 2, 0, trunkW, h);

        // Conifer boughs silhouette
        const boughs = 12;
        for (let b = 0; b < boughs; b++) {
          const by = (b / boughs) * h * 0.88;
          const bw = layer.maxW * (0.65 + (b / boughs) * 1.15);
          ctx.beginPath();
          ctx.moveTo(tx, by - 28);
          ctx.lineTo(tx - bw, by + 34);
          ctx.lineTo(tx + bw, by + 34);
          ctx.closePath();
          ctx.fill();
        }
      }

      // Soft mist veil between tree layers
      const mist = ctx.createRadialGradient(cx, cy, 40, cx, cy, w * 0.55);
      mist.addColorStop(0, 'rgba(4, 8, 9, 0.35)');
      mist.addColorStop(0.45, 'rgba(32, 74, 62, 0.12)');
      mist.addColorStop(1, 'transparent');
      ctx.fillStyle = mist;
      ctx.fillRect(0, 0, w, h);
    });

    // Dark central vanishing abyss (leads smoothly into obsidian sphere space)
    const abyss = ctx.createRadialGradient(cx, cy, 0, cx, cy, 240);
    abyss.addColorStop(0, 'rgba(4, 4, 6, 0.96)');
    abyss.addColorStop(0.55, 'rgba(4, 6, 8, 0.45)');
    abyss.addColorStop(1, 'transparent');
    ctx.fillStyle = abyss;
    ctx.fillRect(0, 0, w, h);
  }, []);

  // Main 60fps RAF loop for portal dive + 3D Fibonacci sphere projection
  useEffect(() => {
    let rafId = 0;

    const updateRadius = () => {
      const w = stageRef.current?.clientWidth ?? window.innerWidth;
      const h = stageRef.current?.clientHeight ?? window.innerHeight;
      animRef.current.radius = Math.min(310, Math.max(150, Math.min(w * 0.32, h * 0.34)));
    };
    updateRadius();
    window.addEventListener('resize', updateRadius);

    const tick = () => {
      rafId = window.requestAnimationFrame(tick);
      const a = animRef.current;

      // Smoothly interpolate portal dive progress
      const stepSpeed = a.targetProgress > a.progress ? 0.026 : 0.045;
      a.progress += (a.targetProgress - a.progress) * stepSpeed;
      if (Math.abs(a.progress - a.targetProgress) < 0.0008) {
        a.progress = a.targetProgress;
      }

      const p = a.progress;

      // 1. Macro Eye layer: 0.0 -> 0.44 (zooms straight through central pupil!)
      const eyeEl = eyeLayerRef.current;
      if (eyeEl) {
        const eyeT = Math.min(1, p / 0.44);
        const eyeScale = 1 + Math.pow(eyeT, 2.2) * 14;
        const eyeOpacity = p < 0.28 ? 1 : Math.max(0, 1 - (p - 0.28) / 0.18);
        eyeEl.style.transform = `scale(${eyeScale.toFixed(3)})`;
        eyeEl.style.opacity = eyeOpacity.toFixed(3);
        eyeEl.style.visibility = eyeOpacity > 0.01 ? 'visible' : 'hidden';
      }

      // 2. Twilight Forest corridor layer: 0.16 -> 0.78 (emerges inside pupil, plunges into darkness!)
      const forestEl = forestLayerRef.current;
      if (forestEl) {
        const forestIn = Math.max(0, Math.min(1, (p - 0.16) / 0.2));
        const forestOut = Math.max(0, Math.min(1, (0.76 - p) / 0.24));
        const forestOpacity = Math.min(forestIn, forestOut);
        const forestT = Math.max(0, Math.min(1, (p - 0.16) / 0.6));
        const forestScale = 0.88 + Math.pow(forestT, 1.65) * 3.4;
        forestEl.style.transform = `scale(${forestScale.toFixed(3)})`;
        forestEl.style.opacity = forestOpacity.toFixed(3);
        forestEl.style.visibility = forestOpacity > 0.01 ? 'visible' : 'hidden';
      }

      // 3. 3D Sphere container: rises & grows beneath title from p = 0.56 -> 1.0
      const sphereEl = sphereLayerRef.current;
      const sphereT = Math.max(0, Math.min(1, (p - 0.54) / 0.46));
      const easedSphere = 1 - Math.pow(1 - sphereT, 3);
      if (sphereEl) {
        const liftY = (1 - easedSphere) * 110;
        const scale = 0.32 + easedSphere * 0.68;
        sphereEl.style.opacity = easedSphere.toFixed(3);
        sphereEl.style.transform = `translate3d(0, ${liftY.toFixed(1)}px, 0) scale(${scale.toFixed(3)})`;
        sphereEl.style.pointerEvents = sphereT > 0.65 ? 'auto' : 'none';
      }

      // 4. 3D Sphere inertial rotation & card projection
      if (!a.dragging) {
        a.rotY += a.velY;
        a.rotX += a.velX;
        // Gentle idle spin + smooth damping
        const targetIdleY = a.selected ? 0.0006 : 0.0024;
        a.velY += (targetIdleY - a.velY) * 0.04;
        a.velX *= 0.93;
        a.rotX = Math.max(-1.15, Math.min(1.15, a.rotX));
      }

      if (sphereT > 0.02) {
        const cosY = Math.cos(a.rotY);
        const sinY = Math.sin(a.rotY);
        const cosX = Math.cos(a.rotX);
        const sinX = Math.sin(a.rotX);
        const R = a.radius;
        const fov = 760;

        for (let i = 0; i < items.length; i++) {
          const el = cardRefs.current[i];
          if (!el) continue;
          const it = items[i];

          // Rotate around Y then X
          const x1 = it.nx * cosY - it.nz * sinY;
          const z1 = it.nx * sinY + it.nz * cosY;
          const y2 = it.ny * cosX - z1 * sinX;
          const z2 = it.ny * sinX + z1 * cosX;

          const px = x1 * R;
          const py = y2 * R;
          const pz = z2 * R;

          const perspective = fov / (fov - pz);
          const sx = px * perspective;
          const sy = py * perspective;
          const depthNorm = (z2 + 1) * 0.5; // 0 (back) .. 1 (front)
          const cardScale = (0.58 + depthNorm * 0.58) * perspective * 0.85;
          const cardOpacity = 0.16 + Math.pow(depthNorm, 1.35) * 0.84;

          el.style.transform = `translate3d(${sx.toFixed(1)}px, ${sy.toFixed(1)}px, 0) scale(${cardScale.toFixed(3)})`;
          el.style.opacity = cardOpacity.toFixed(3);
          el.style.zIndex = String(Math.round(depthNorm * 100));
        }
      }
    };

    rafId = window.requestAnimationFrame(tick);
    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', updateRadius);
    };
  }, [items]);

  // Wheel interaction: dive through iris OR rotate the sphere!
  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;

    const onWheel = (e: WheelEvent) => {
      if (animRef.current.selected) return;
      const a = animRef.current;
      // While in eye phase and scrolling down, dive smoothly into the sphere
      if (a.targetProgress < 1 && e.deltaY > 0) {
        e.preventDefault();
        a.targetProgress = 1;
        setPhase('sphere');
        return;
      }
      // Once in sphere phase, subtle horizontal/vertical wheel spins the sphere
      if (a.progress > 0.85) {
        const delta = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
        a.velY += delta * 0.00028;
      }
    };

    el.addEventListener('wheel', onWheel, { passive: false });
    return () => el.removeEventListener('wheel', onWheel);
  }, []);

  const onSpherePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (selectedIdx !== null) return;
    if (animRef.current.progress < 0.6) {
      enterSphere();
      return;
    }
    animRef.current.dragging = true;
    animRef.current.dragMoved = false;
    animRef.current.lastX = e.clientX;
    animRef.current.lastY = e.clientY;
    animRef.current.velX = 0;
    animRef.current.velY = 0;
  };

  const onSpherePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!animRef.current.dragging) return;
    const dx = e.clientX - animRef.current.lastX;
    const dy = e.clientY - animRef.current.lastY;
    if (Math.abs(dx) > 3 || Math.abs(dy) > 3) {
      animRef.current.dragMoved = true;
    }
    animRef.current.lastX = e.clientX;
    animRef.current.lastY = e.clientY;
    animRef.current.rotY += dx * 0.0065;
    animRef.current.rotX = Math.max(
      -1.15,
      Math.min(1.15, animRef.current.rotX + dy * 0.0055)
    );
    animRef.current.velY = dx * 0.0018;
    animRef.current.velX = dy * 0.0014;
  };

  const onSpherePointerUp = () => {
    animRef.current.dragging = false;
  };

  const activeItem = selectedIdx !== null ? items[selectedIdx] ?? null : null;
  const activeDetail = activeItem
    ? getLensDetail(activeItem.product.id, locale)
    : null;

  return (
    <section
      ref={stageRef}
      className={`iris-stage ${phase === 'sphere' ? 'is-sphere' : ''} ${
        activeItem ? 'has-selection' : ''
      }`}
      data-header-theme="dark"
      aria-label={t(
        'Portfolio immersif Œil vers Sphère de lentilles',
        'Immersive Eye-to-Sphere Contact Lens Portfolio'
      )}
      onPointerDown={onSpherePointerDown}
      onPointerMove={onSpherePointerMove}
      onPointerUp={onSpherePointerUp}
      onPointerCancel={onSpherePointerUp}
    >
      {/* LAYER 1: MACRO HUMAN EYE PORTAL */}
      <div ref={eyeLayerRef} className="iris-portal-layer iris-portal-layer--eye">
        <img
          src="/images/master/visual-01b-iris.webp"
          alt={t('Gros plan d’un œil — Ophtalmic Contactologie', 'Macro human eye — Ophtalmic Contactology')}
          draggable={false}
        />
        <div className="iris-portal-vignette" aria-hidden="true" />
      </div>

      {/* LAYER 2: MYSTICAL TWILIGHT FOREST CORRIDOR */}
      <div
        ref={forestLayerRef}
        className="iris-portal-layer iris-portal-layer--forest"
        aria-hidden="true"
      >
        <canvas ref={forestCanvasRef} className="iris-forest-canvas" />
        <div className="iris-portal-vignette" />
      </div>

      {/* EDITORIAL TITLE HEADER (Sits above the growing sphere) */}
      <div className="iris-header">
        <p className="eyebrow">
          <span className="eyebrow-rule" />
          {t('Ophtalmic Contactologie · Portfolio Immersif', 'Ophtalmic Contactology · Immersive Portfolio')}
        </p>
        <h2 className="cartier-serif-editorial iris-title">
          {t(
            <>
              Au cœur <em>du regard.</em>
            </>,
            <>
              Into the heart <em>of vision.</em>
            </>
          )}
        </h2>
      </div>

      {/* ENTRY CTA OVER MACRO EYE */}
      {phase === 'eye' && (
        <div className="iris-entry-cue">
          <button
            type="button"
            className="iris-dive-btn"
            onClick={(e) => {
              e.stopPropagation();
              enterSphere();
            }}
          >
            <span>
              {t('Plonger dans la sphère', 'Dive into the sphere')}
            </span>
            <span aria-hidden="true">↓</span>
          </button>
          <span className="iris-entry-sub">
            {t(
              'Faites défiler ou cliquez pour traverser l’iris',
              'Scroll or click to pass through the iris'
            )}
          </span>
        </div>
      )}

      {/* LAYER 3: 3D FIBONACCI SPHERE OF CONTACT LENS BOX CARDS */}
      <div ref={sphereLayerRef} className="iris-sphere-wrap">
        <div className="iris-sphere-center">
          {items.map((item, idx) => (
            <button
              key={item.product.id}
              ref={(el) => {
                cardRefs.current[idx] = el;
              }}
              type="button"
              className={`iris-sphere-card ${
                selectedIdx === idx ? 'is-selected' : ''
              }`}
              onClick={(e) => {
                e.stopPropagation();
                if (animRef.current.dragMoved) return;
                setSelectedIdx(idx);
              }}
            >
              <div className="iris-sphere-card-img">
                <img
                  src={item.image}
                  alt={item.product.name}
                  loading="lazy"
                  draggable={false}
                />
              </div>
              <span className="iris-sphere-card-name">
                {item.product.shortName || item.product.name}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* SPHERE HUD BAR */}
      {phase === 'sphere' && !activeItem && (
        <div className="iris-sphere-hud">
          <span>
            {t(
              'Glissez ou utilisez la molette pour faire tourner · Cliquez sur une boîte pour l’examiner',
              'Drag or scroll to rotate · Click any box to inspect'
            )}
          </span>
          <button
            type="button"
            className="iris-replay-btn"
            onClick={(e) => {
              e.stopPropagation();
              resetToEye();
            }}
          >
            ↺ {t('Revoir l’iris', 'Replay iris')}
          </button>
        </div>
      )}

      {/* PRODUCT FLY-FORWARD INFORMATION PANEL */}
      {activeItem && selectedIdx !== null && (
        <div
          className="iris-detail-overlay"
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.product.name}
          onClick={(e) => {
            e.stopPropagation();
            setSelectedIdx(null);
          }}
        >
          <div
            className="iris-detail-card"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="iris-detail-close"
              aria-label={t('Retour à la sphère', 'Back to sphere')}
              onClick={() => setSelectedIdx(null)}
            >
              ✕
            </button>

            <div className="iris-detail-visual">
              <div className="iris-detail-pedestal">
                <img
                  key={activeItem.product.id}
                  src={activeItem.image}
                  alt={activeItem.product.name}
                />
              </div>
            </div>

            <div className="iris-detail-info">
              <p className="eyebrow">
                <span className="eyebrow-rule" />
                {activeItem.familyName} · {activeItem.product.renewal}
              </p>

              <h3 className="cartier-serif-editorial iris-detail-title">
                {activeItem.product.name}
              </h3>

              <p className="iris-detail-desc">
                {activeDetail?.paragraphs?.[0] ??
                  activeItem.product.tagline ??
                  activeItem.materialBadge}
              </p>

              <div className="iris-detail-specs">
                <div>
                  <span>{t('Correction', 'Correction')}</span>
                  <strong>{activeItem.product.correction}</strong>
                </div>
                <div>
                  <span>{t('Matériau', 'Material')}</span>
                  <strong>{activeItem.product.material}</strong>
                </div>
                <div>
                  <span>{t('Renouvellement', 'Replacement')}</span>
                  <strong>{activeItem.product.renewal}</strong>
                </div>
                {activeDetail?.specs?.slice(0, 1).map((sp) => (
                  <div key={sp.label}>
                    <span>{sp.label}</span>
                    <strong>{sp.value}</strong>
                  </div>
                ))}
              </div>

              <div className="iris-detail-actions">
                <button
                  type="button"
                  className="iris-detail-cta"
                  onClick={() => {
                    const id = activeItem.product.id;
                    setSelectedIdx(null);
                    onOpenLens(id);
                  }}
                >
                  <span>{t('Voir la fiche produit', 'View product sheet')}</span>
                  <span aria-hidden="true">→</span>
                </button>

                <div className="iris-detail-nav">
                  <button
                    type="button"
                    aria-label={t('Lentille précédente', 'Previous lens')}
                    onClick={() =>
                      setSelectedIdx(
                        (selectedIdx - 1 + items.length) % items.length
                      )
                    }
                  >
                    ‹
                  </button>
                  <span>
                    {String(selectedIdx + 1).padStart(2, '0')} /{' '}
                    {String(items.length).padStart(2, '0')}
                  </span>
                  <button
                    type="button"
                    aria-label={t('Lentille suivante', 'Next lens')}
                    onClick={() =>
                      setSelectedIdx((selectedIdx + 1) % items.length)
                    }
                  >
                    ›
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
