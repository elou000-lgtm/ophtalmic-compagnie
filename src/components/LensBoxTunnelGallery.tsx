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
  { x: -24, y: -4, rotY: 8 },
  { x: 24, y: 4, rotY: -8 },
  { x: -18, y: 9, rotY: 6 },
  { x: 20, y: -8, rotY: -6 },
  { x: -26, y: 2, rotY: 9 },
  { x: 25, y: 7, rotY: -9 },
  { x: -16, y: -9, rotY: 5 },
  { x: 18, y: 2, rotY: -5 },
];

const Z_SPACING = 460; // distance in px between consecutive boxes along the Z corridor
const FAR_CLIP = -2450; // boxes start emerging smoothly from horizon mist
const NEAR_CLIP = 520; // boxes glide smoothly past the viewer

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

    const applyProgress = (p: number) => {
      const clamped = Math.max(0, Math.min(1, p));
      const cameraZ = clamped * totalTravel;

      if (progressFillRef.current) {
        progressFillRef.current.style.transform = `scaleX(${clamped})`;
      }

      let closestIdx = 0;
      let closestDist = Infinity;

      for (let i = 0; i < items.length; i++) {
        const el = cardRefs.current[i];
        if (!el) continue;

        // Relative Z from camera: 0 = hero focal plane, negative = far away, positive = passing camera
        const relZ = items[i].baseZ + cameraZ;

        const distFromFocus = Math.abs(relZ);
        if (distFromFocus < closestDist) {
          closestDist = distFromFocus;
          closestIdx = i;
        }

        if (relZ < FAR_CLIP || relZ > NEAR_CLIP) {
          el.style.visibility = 'hidden';
          el.style.pointerEvents = 'none';
          continue;
        }

        // Smooth opacity envelope:
        // - Emerges gently from white horizon mist [FAR_CLIP -> -1400]
        // - Crystal clear through approach & focal zone [-1400 -> +120]
        // - Glides softly out as it passes the viewer [+120 -> NEAR_CLIP]
        let opacity = 1;
        if (relZ < -1250) {
          opacity = Math.max(0, (relZ - FAR_CLIP) / (-1250 - FAR_CLIP));
        } else if (relZ > 110) {
          opacity = Math.max(0, 1 - (relZ - 110) / (NEAR_CLIP - 110));
        }

        // Subtle atmospheric depth-of-field blur only in the far distance
        let blur = 0;
        if (relZ < -1100) {
          const farT = Math.min(1, (-1100 - relZ) / (Math.abs(FAR_CLIP) - 1100));
          blur = farT * 4.5;
        } else if (relZ > 220) {
          const nearT = Math.min(1, (relZ - 220) / (NEAR_CLIP - 220));
          blur = nearT * 3.5;
        }

        // Pull the box gracefully closer to center as it reaches the hero focal plane (relZ ≈ 0),
        // then fan outward gently as it passes the viewer.
        const focusProximity = Math.max(0, 1 - Math.abs(relZ) / 720);
        const laneScaleX = isMobile ? 0.52 : 1;
        const laneScaleY = isMobile ? 0.72 : 1;
        const spreadFactor = relZ > 0 ? 1 + (relZ / NEAR_CLIP) * 0.65 : 1 - focusProximity * 0.34;
        const xVw = items[i].lane.x * laneScaleX * spreadFactor;
        const yVh = items[i].lane.y * laneScaleY * (1 - focusProximity * 0.45);
        const rotY = items[i].lane.rotY * (1 - focusProximity * 0.75);

        el.style.visibility = 'visible';
        el.style.opacity = opacity.toFixed(3);
        el.style.zIndex = String(Math.round(3000 + relZ));
        el.style.pointerEvents = opacity > 0.35 && relZ > -950 && relZ < 240 ? 'auto' : 'none';
        el.style.filter = blur > 0.15 ? `blur(${blur.toFixed(2)}px)` : 'none';
        el.style.transform = `translate3d(-50%, -50%, 0) translate3d(${xVw.toFixed(2)}vw, ${yVh.toFixed(2)}vh, ${relZ.toFixed(1)}px) rotateY(${rotY.toFixed(2)}deg)`;
      }

      if (closestIdx !== activeIdxRef.current) {
        activeIdxRef.current = closestIdx;
        setActiveIdx(closestIdx);
      }
    };

    // Initial render at progress 0
    applyProgress(0);

    if (prefersReduced) return;

    const scrollDistance = isMobile ? '+=440%' : '+=580%';

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: section,
        start: 'top top',
        end: scrollDistance,
        pin: pin,
        scrub: 0.7,
        anticipatePin: 1,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          applyProgress(self.progress);
        },
      });
    }, section);

    return () => {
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
        {/* Subtle architectural perspective vanishing lines on pure white */}
        <div className="lens-tunnel-arch" aria-hidden="true">
          <div className="lens-tunnel-horizon-glow" />
          <svg
            className="lens-tunnel-lines"
            viewBox="0 0 1440 900"
            preserveAspectRatio="none"
          >
            <line x1="720" y1="450" x2="0" y2="0" />
            <line x1="720" y1="450" x2="1440" y2="0" />
            <line x1="720" y1="450" x2="0" y2="900" />
            <line x1="720" y1="450" x2="1440" y2="900" />
            <circle cx="720" cy="450" r="140" />
            <circle cx="720" cy="450" r="340" />
          </svg>
        </div>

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
              <div className="lens-tunnel-box-caption">
                <span className="lens-tunnel-box-num">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <span className="lens-tunnel-box-name">{item.product.shortName}</span>
                <span className="lens-tunnel-box-meta">{item.product.renewal}</span>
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
