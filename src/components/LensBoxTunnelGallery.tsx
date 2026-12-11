import { useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { getLentillesData } from '../data/lentilles';
import { useLocale } from '../i18n/LocaleContext';

gsap.registerPlugin(ScrollTrigger);

interface LensBoxTunnelGalleryProps {
  onOpenLens: (id: string) => void;
}

// Deterministic, museum-balanced gallery corridor offsets (left / right / gentle height)
// so boxes never collide and always frame a clean central vanishing corridor.
const LANE_PATTERN: Array<{ x: number; y: number; rotY: number }> = [
  { x: -25, y: -5, rotY: 7 },
  { x: 25, y: 5, rotY: -7 },
  { x: -19, y: 9, rotY: 5 },
  { x: 21, y: -8, rotY: -5 },
  { x: -27, y: 2, rotY: 8 },
  { x: 26, y: 7, rotY: -8 },
  { x: -17, y: -9, rotY: 4 },
  { x: 19, y: 2, rotY: -4 },
];

const Z_SPACING = 380; // tight, continuous gallery cadence along the Z corridor
const FAR_CLIP = -2550; // emerge far in the distance
const NEAR_CLIP = 580; // glide past the viewer cleanly

export function LensBoxTunnelGallery({ onOpenLens }: LensBoxTunnelGalleryProps) {
  const { locale, t } = useLocale();
  const { allProducts } = getLentillesData(locale);

  // All 28 lens products have dedicated white-background packshots at /images/lentilles/<id>.webp
  const items = useMemo(
    () =>
      allProducts.map((product, idx) => {
        const lane = LANE_PATTERN[idx % LANE_PATTERN.length];
        return {
          product,
          image: `/images/lentilles/${product.id}.webp`,
          lane,
          baseZ: -idx * Z_SPACING,
        };
      }),
    [allProducts]
  );

  const sectionRef = useRef<HTMLElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);
  const progressFillRef = useRef<HTMLSpanElement>(null);
  const cardRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const activeIdxRef = useRef<number>(0);
  const [activeIdx, setActiveIdx] = useState(0);

  useEffect(() => {
    const section = sectionRef.current;
    const pin = pinRef.current;
    if (!section || !pin || items.length === 0) return;

    const totalTravel = (items.length - 1) * Z_SPACING;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isMobile = window.innerWidth < 768;
    const laneScaleX = isMobile ? 0.5 : 1;
    const laneScaleY = isMobile ? 0.68 : 1;

    // Track per-card visibility & pointer-events state to avoid redundant DOM writes
    const wasHidden = new Uint8Array(items.length).fill(1);
    const wasInteractive = new Uint8Array(items.length);

    let targetProgress = 0;
    let currentProgress = 0;
    let rafId = 0;
    let isTicking = false;

    const renderAt = (p: number) => {
      const clamped = Math.max(0, Math.min(1, p));
      const cameraZ = clamped * totalTravel;

      if (progressFillRef.current) {
        progressFillRef.current.style.transform = `scale3d(${clamped}, 1, 1)`;
      }

      let closestIdx = 0;
      let closestDist = Infinity;

      for (let i = 0; i < items.length; i++) {
        const el = cardRefs.current[i];
        if (!el) continue;

        const relZ = items[i].baseZ + cameraZ;
        const absZ = Math.abs(relZ);

        if (absZ < closestDist) {
          closestDist = absZ;
          closestIdx = i;
        }

        if (relZ < FAR_CLIP || relZ > NEAR_CLIP) {
          if (!wasHidden[i]) {
            el.style.visibility = 'hidden';
            el.style.opacity = '0';
            if (wasInteractive[i]) {
              el.style.pointerEvents = 'none';
              wasInteractive[i] = 0;
            }
            wasHidden[i] = 1;
          }
          continue;
        }

        if (wasHidden[i]) {
          el.style.visibility = 'visible';
          wasHidden[i] = 0;
        }

        // Smoothstep opacity envelope (pure GPU-composited, zero blur repaints)
        let opacity = 1;
        if (relZ < -1350) {
          const tFar = Math.max(0, Math.min(1, (relZ - FAR_CLIP) / (-1350 - FAR_CLIP)));
          opacity = tFar * tFar * (3 - 2 * tFar);
        } else if (relZ > 150) {
          const tNear = Math.max(0, Math.min(1, (relZ - 150) / (NEAR_CLIP - 150)));
          opacity = 1 - tNear * tNear * (3 - 2 * tNear);
        }

        // Graceful gallery path: emerges in distance, glides toward center, fans past viewer
        const focusProximity = Math.max(0, 1 - absZ / 680);
        const spreadFactor = relZ > 0 ? 1 + (relZ / NEAR_CLIP) * 0.72 : 1 - focusProximity * 0.36;
        const xVw = items[i].lane.x * laneScaleX * spreadFactor;
        const yVh = items[i].lane.y * laneScaleY * (1 - focusProximity * 0.45);
        const rotY = items[i].lane.rotY * (1 - focusProximity * 0.8);

        el.style.opacity = opacity.toFixed(3);
        el.style.transform = `translate3d(-50%, -50%, 0) translate3d(${xVw.toFixed(2)}vw, ${yVh.toFixed(2)}vh, ${relZ.toFixed(1)}px) rotateY(${rotY.toFixed(2)}deg)`;

        const interactive = opacity > 0.35 && relZ > -950 && relZ < 260 ? 1 : 0;
        if (interactive !== wasInteractive[i]) {
          el.style.pointerEvents = interactive ? 'auto' : 'none';
          wasInteractive[i] = interactive;
        }
      }

      if (closestIdx !== activeIdxRef.current) {
        activeIdxRef.current = closestIdx;
        setActiveIdx(closestIdx);
      }
    };

    const tick = () => {
      const diff = targetProgress - currentProgress;
      if (Math.abs(diff) < 0.00015) {
        currentProgress = targetProgress;
        renderAt(currentProgress);
        isTicking = false;
        rafId = 0;
        return;
      }
      // Crisp, silky 120Hz-friendly exponential damping that harmonizes with Lenis
      currentProgress += diff * 0.16;
      renderAt(currentProgress);
      rafId = window.requestAnimationFrame(tick);
    };

    const kick = () => {
      if (!isTicking) {
        isTicking = true;
        rafId = window.requestAnimationFrame(tick);
      }
    };

    // Initial render at progress 0
    renderAt(0);

    if (prefersReduced) return;

    const scrollDistance = isMobile ? '+=560%' : '+=760%';

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: section,
        start: 'top top',
        end: scrollDistance,
        pin: pin,
        scrub: true,
        anticipatePin: 1,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          targetProgress = self.progress;
          kick();
        },
      });
    }, section);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      ctx.revert();
    };
  }, [items]);

  const activeItem = items[activeIdx] ?? items[0];

  return (
    <section
      ref={sectionRef}
      className="lens-tunnel-section"
      data-header-theme="light"
      aria-label={t(
        'Galerie 3D interactive de toutes les boîtes de lentilles Ophtalmic',
        'Interactive 3D gallery of all Ophtalmic contact lens boxes'
      )}
    >
      <div ref={pinRef} className="lens-tunnel-pin">
        {/* Top Editorial Gallery Header */}
        <div className="lens-tunnel-header shell">
          <div className="lens-tunnel-header-left">
            <div className="eyebrow eyebrow--light">
              <span className="eyebrow-rule" />
              {t(
                `Galerie Contactologie · ${items.length} références`,
                `Contactology Gallery · ${items.length} references`
              )}
            </div>
            <h2 className="cartier-serif-editorial lens-tunnel-title">
              {t('Toute la collection, ', 'The complete collection, ')}
              <em>{t('en perspective.', 'in perspective.')}</em>
            </h2>
          </div>

          <div className="lens-tunnel-scroll-cue">
            <span>{t('Faites défiler pour avancer', 'Scroll to glide forward')}</span>
            <span className="lens-tunnel-scroll-arrow" aria-hidden="true">↓</span>
          </div>
        </div>

        {/* 3D Z-Depth Gallery Stage */}
        <div className="lens-tunnel-stage">
          {items.map((item, idx) => (
            <button
              key={item.product.id}
              ref={(el) => {
                cardRefs.current[idx] = el;
              }}
              type="button"
              className={`lens-tunnel-box ${idx === activeIdx ? 'is-front' : ''}`}
              style={{ zIndex: items.length - idx }}
              onClick={() => onOpenLens(item.product.id)}
              aria-label={`${item.product.name} — ${item.product.correction}`}
            >
              <div className="lens-tunnel-box-media">
                <img
                  src={item.image}
                  alt={item.product.name}
                  loading={idx < 8 ? 'eager' : 'lazy'}
                  decoding="async"
                />
              </div>
            </button>
          ))}
        </div>

        {/* Bottom Spotlight Bar synced with the advancing front box */}
        {activeItem && (
          <div className="lens-tunnel-hud shell">
            <div className="lens-tunnel-hud-inner">
              <div className="lens-tunnel-counter">
                <strong>{String(activeIdx + 1).padStart(2, '0')}</strong>
                <span>/ {String(items.length).padStart(2, '0')}</span>
              </div>

              <div className="lens-tunnel-active-info">
                <span className="lens-tunnel-active-family">
                  {activeItem.product.familyName} · {activeItem.product.material}
                </span>
                <strong className="lens-tunnel-active-name">
                  {activeItem.product.name}
                </strong>
                <span className="lens-tunnel-active-corr">
                  {activeItem.product.correction} · {activeItem.product.renewal}
                </span>
              </div>

              <button
                type="button"
                className="lens-tunnel-cta"
                onClick={() => onOpenLens(activeItem.product.id)}
              >
                <span>{t('Voir la fiche', 'View details')}</span>
                <span aria-hidden="true">→</span>
              </button>
            </div>

            <div className="lens-tunnel-progress-track" aria-hidden="true">
              <span ref={progressFillRef} className="lens-tunnel-progress-fill" />
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
