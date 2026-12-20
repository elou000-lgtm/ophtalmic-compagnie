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
  'hr-perfexion-spheric',
  'hr-perfexion-toric',
  'hr-perfexion-progressive',
  'hr-perfexion-rx-toric',
  'hr-perfexion-rx-toric-progressive',
  'hr-1-day',
  'hr-1-day-toric',
  'hr-1-day-progressive',
  'sweet-1-day-spheric',
  'sweet-1-day-progressive',
  'sweet-spheric',
  'sweet-toric',
  'sweet-progressive',
  'rx-universel-spheric-sih',
  'rx-universel-toric-sih',
  'rx-universel-progressive-sih',
  'rx-universel-myorelax',
  'rx-universel-myorelax-toric',
  'srt-spheric',
  'hydrofeel-55-aspheric',
  'hydrofeel-55-toric',
  'max2-plus',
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

  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);

  // Refs for zero-rerender 60fps animation
  const stageRef = useRef<HTMLElement | null>(null);
  const cardRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const animRef = useRef({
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
    radiusX: 500,
    radiusY: 310,
    radiusZ: 360,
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

  // Main 60fps RAF loop for 3D Fibonacci sphere projection
  useEffect(() => {
    let rafId = 0;

    const updateRadius = () => {
      const w = stageRef.current?.clientWidth ?? window.innerWidth;
      const h = stageRef.current?.clientHeight ?? window.innerHeight;
      animRef.current.radiusX = Math.min(640, Math.max(190, w * 0.41));
      animRef.current.radiusY = Math.min(335, Math.max(175, h * 0.35));
      animRef.current.radiusZ = Math.min(400, Math.max(185, (animRef.current.radiusX + animRef.current.radiusY) * 0.48));
    };
    updateRadius();
    window.addEventListener('resize', updateRadius);

    const tick = () => {
      rafId = window.requestAnimationFrame(tick);
      const a = animRef.current;

      // 3D Sphere inertial rotation & card projection
      if (!a.dragging) {
        a.rotY += a.velY;
        a.rotX += a.velX;
        // Gentle idle spin + smooth damping
        const targetIdleY = a.selected ? 0.0006 : 0.0024;
        a.velY += (targetIdleY - a.velY) * 0.04;
        a.velX *= 0.93;
        a.rotX = Math.max(-1.15, Math.min(1.15, a.rotX));
      }

      const cosY = Math.cos(a.rotY);
      const sinY = Math.sin(a.rotY);
      const cosX = Math.cos(a.rotX);
      const sinX = Math.sin(a.rotX);
      const rx = a.radiusX;
      const ry = a.radiusY;
      const rz = a.radiusZ;
      const fov = 940;

      for (let i = 0; i < items.length; i++) {
        const el = cardRefs.current[i];
        if (!el) continue;
        const it = items[i];

        // Rotate around Y then X
        const x1 = it.nx * cosY - it.nz * sinY;
        const z1 = it.nx * sinY + it.nz * cosY;
        const y2 = it.ny * cosX - z1 * sinX;
        const z2 = it.ny * sinX + z1 * cosX;

        const px = x1 * rx;
        const py = y2 * ry;
        const pz = z2 * rz;

        const perspective = fov / (fov - pz);
        const sx = px * perspective;
        const sy = py * perspective;
        const depthNorm = (z2 + 1) * 0.5; // 0 (back) .. 1 (front)
        const cardScale = (0.62 + depthNorm * 0.62) * perspective * 0.88;
        const cardOpacity = 0.22 + Math.pow(depthNorm, 1.25) * 0.78;

        el.style.transform = `translate3d(${sx.toFixed(1)}px, ${sy.toFixed(1)}px, 0) scale(${cardScale.toFixed(3)})`;
        el.style.opacity = cardOpacity.toFixed(3);
        el.style.zIndex = String(Math.round(depthNorm * 100));
      }
    };

    rafId = window.requestAnimationFrame(tick);
    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', updateRadius);
    };
  }, [items]);

  // Wheel interaction: spin the sphere
  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;

    const onWheel = (e: WheelEvent) => {
      if (animRef.current.selected) return;
      const delta = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
      animRef.current.velY += delta * 0.00028;
    };

    el.addEventListener('wheel', onWheel, { passive: true });
    return () => el.removeEventListener('wheel', onWheel);
  }, []);

  const onSpherePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (selectedIdx !== null) return;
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
      className={`iris-stage is-sphere ${activeItem ? 'has-selection' : ''}`}
      data-header-theme="dark"
      aria-label={t(
        'Sphère 3D interactive des boîtes de lentilles',
        'Interactive 3D Contact Lens Box Sphere'
      )}
      onPointerDown={onSpherePointerDown}
      onPointerMove={onSpherePointerMove}
      onPointerUp={onSpherePointerUp}
      onPointerCancel={onSpherePointerUp}
    >
      {/* 3D FIBONACCI SPHERE OF CONTACT LENS BOX CARDS */}
      <div className="iris-sphere-wrap">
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
