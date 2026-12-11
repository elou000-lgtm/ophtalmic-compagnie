import { useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { getLentillesData } from '../data/lentilles';
import { useLocale } from '../i18n/LocaleContext';

gsap.registerPlugin(ScrollTrigger);

interface LensBoxTunnelGalleryProps {
  onOpenLens: (id: string) => void;
}

// Subtle alternating far-horizon offsets that converge smoothly to dead-center full-screen
const LANE_PATTERN: Array<{ x: number; y: number; rotY: number }> = [
  { x: -16, y: -4, rotY: 7 },
  { x: 16, y: 4, rotY: -7 },
  { x: -12, y: 6, rotY: 5 },
  { x: 14, y: -6, rotY: -5 },
  { x: -18, y: 2, rotY: 8 },
  { x: 17, y: 5, rotY: -8 },
];

const Z_SPACING = 620; // generous spacing so each box owns a clean full-screen moment
const FAR_CLIP = -2900; // emerges softly from far away
const NEAR_CLIP = 520; // glides past the camera smoothly

export function LensBoxTunnelGallery({ onOpenLens }: LensBoxTunnelGalleryProps) {
  const { locale, t } = useLocale();
  const { allProducts } = getLentillesData(locale);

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
    const laneScaleX = isMobile ? 0.45 : 1;
    const laneScaleY = isMobile ? 0.55 : 1;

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

        // Smoothstep opacity: emerges gently from afar, full crystal clarity at center, fades past viewer
        let opacity = 1;
        if (relZ < -1200) {
          const tFar = Math.max(0, Math.min(1, (relZ - FAR_CLIP) / (-1200 - FAR_CLIP)));
          opacity = tFar * tFar * (3 - 2 * tFar);
        } else if (relZ > 140) {
          const tNear = Math.max(0, Math.min(1, (relZ - 140) / (NEAR_CLIP - 140)));
          opacity = 1 - tNear * tNear * (3 - 2 * tNear);
        }

        // Converge cleanly to dead center (0, 0) as the box reaches the full-screen focal plane (relZ ≈ 0)
        const distRatio = Math.min(1, absZ / 1350);
        const converge = distRatio * distRatio; // 0 at focal center, 1 far away
        const xVw = items[i].lane.x * laneScaleX * converge;
        const yVh = items[i].lane.y * laneScaleY * converge;
        const rotY = items[i].lane.rotY * converge;

        el.style.opacity = opacity.toFixed(3);
        el.style.transform = `translate3d(-50%, -50%, 0) translate3d(${xVw.toFixed(2)}vw, ${yVh.toFixed(2)}vh, ${relZ.toFixed(1)}px) rotateY(${rotY.toFixed(2)}deg)`;

        const interactive = opacity > 0.35 && relZ > -900 && relZ < 240 ? 1 : 0;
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
      if (Math.abs(diff) < 0.00012) {
        currentProgress = targetProgress;
        renderAt(currentProgress);
        isTicking = false;
        rafId = 0;
        return;
      }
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

    renderAt(0);

    if (prefersReduced) return;

    const scrollDistance = isMobile ? '+=640%' : '+=860%';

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
        {/* Minimal Top Header */}
        <div className="lens-tunnel-header shell">
          <div className="lens-tunnel-header-left">
            <div className="eyebrow eyebrow--light">
              <span className="eyebrow-rule" />
              {t(
                `Galerie Contactologie · ${String(activeIdx + 1).padStart(2, '0')} / ${String(items.length).padStart(2, '0')}`,
                `Contactology Gallery · ${String(activeIdx + 1).padStart(2, '0')} / ${String(items.length).padStart(2, '0')}`
              )}
            </div>
          </div>

          <div className="lens-tunnel-scroll-cue">
            <span>{t('Faites défiler · Survolez une boîte', 'Scroll · Hover any box')}</span>
            <span className="lens-tunnel-scroll-arrow" aria-hidden="true">↓</span>
          </div>
        </div>

        {/* Full-Screen 3D Z-Depth Gallery Stage */}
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
              aria-label={`${item.product.name} — ${t('Voir la fiche produit', 'View product sheet')}`}
            >
              <div className="lens-tunnel-box-media">
                <img
                  src={item.image}
                  alt={item.product.name}
                  loading={idx < 8 ? 'eager' : 'lazy'}
                  decoding="async"
                />
              </div>

              {/* Luxury Hover Overlay Pill to access product page */}
              <div className="lens-tunnel-hover-pill">
                <div className="lens-tunnel-hover-copy">
                  <span className="lens-tunnel-hover-family">{item.product.familyName}</span>
                  <strong className="lens-tunnel-hover-name">{item.product.name}</strong>
                </div>
                <span className="lens-tunnel-hover-cta">
                  {t('Voir la fiche', 'View sheet')} <span aria-hidden="true">→</span>
                </span>
              </div>
            </button>
          ))}
        </div>

        {/* Whisper-thin bottom progress hairline */}
        <div className="lens-tunnel-bottom-line shell" aria-hidden="true">
          <div className="lens-tunnel-progress-track">
            <span ref={progressFillRef} className="lens-tunnel-progress-fill" />
          </div>
        </div>
      </div>
    </section>
  );
}
