import { useEffect, useRef, useState } from 'react';
import { useLocale, type Locale } from '../i18n/LocaleContext';

interface ResearchSectionProps {
  onNavigateTo?: (selector: string) => void;
}

interface DynamiCard {
  id: string;
  index: string;
  kicker: string;
  title: string;
  description: string;
  metric: string;
  stageCaption: string;
}

const DYNAMI_CARDS_FR: DynamiCard[] = [
  {
    id: 'mesure-3d',
    index: '01',
    kicker: 'Réalité virtuelle · 3 min',
    title: 'Mesure 3D',
    description:
      'Une expérience immersive en environnement 3D contrôlé analyse simultanément les mouvements des yeux et de la tête pour révéler la signature visuelle unique du porteur.',
    metric: '180 sec · Capture dynamique',
    stageCaption: 'Analyse simultanée des mouvements oculaires et céphaliques',
  },
  {
    id: 'freeform',
    index: '02',
    kicker: 'Origine France Garantie',
    title: 'Surfaçage Freeform',
    description:
      'Le calcul Haute Résolution point par point intègre la prescription, la monture et la position de port afin de déplacer les aberrations hors des zones sollicitées.',
    metric: 'Villepinte · Précision micronique',
    stageCaption: 'Personnalisation intégrale verres, monture et géométrie de port',
  },
  {
    id: 'vision-naturelle',
    index: '03',
    kicker: 'Confort absolu',
    title: 'Vision naturelle',
    description:
      'Des champs visuels élargis, une transition fluide à toutes les distances et une perception 3D des reliefs exhaussée au quotidien.',
    metric: 'Adaptation garantie · 6 mois',
    stageCaption: 'Coordination naturelle entre le regard et la posture',
  },
];

const DYNAMI_CARDS_EN: DynamiCard[] = [
  {
    id: 'mesure-3d',
    index: '01',
    kicker: 'Virtual reality · 3 min',
    title: '3D Measurement',
    description:
      'An immersive experience in a controlled 3D environment simultaneously analyses eye and head movements to reveal each wearer’s unique visual signature.',
    metric: '180 sec · Dynamic capture',
    stageCaption: 'Simultaneous analysis of eye and head movements',
  },
  {
    id: 'freeform',
    index: '02',
    kicker: 'Origine France Garantie',
    title: 'Freeform Surfacing',
    description:
      'Point-by-point High-Resolution calculation integrates prescription, frame and wearing position to shift aberrations away from active viewing zones.',
    metric: 'Villepinte · Micron precision',
    stageCaption: 'Complete personalisation of lenses, frame and wearing geometry',
  },
  {
    id: 'vision-naturelle',
    index: '03',
    kicker: 'Unrivalled comfort',
    title: 'Natural vision',
    description:
      'Expanded visual fields, seamless transitions at every distance and heightened 3D depth perception throughout daily life.',
    metric: 'Guaranteed adaptation · 6 months',
    stageCaption: 'Natural coordination between gaze and posture',
  },
];

function getDynamiCards(locale: Locale): DynamiCard[] {
  return locale === 'en' ? DYNAMI_CARDS_EN : DYNAMI_CARDS_FR;
}

export function ResearchSection({ onNavigateTo }: ResearchSectionProps) {
  const { locale, t } = useLocale();
  const dynamiCards = getDynamiCards(locale);
  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [activeIdx, setActiveIdx] = useState(0);

  const activeCard = dynamiCards[activeIdx] ?? dynamiCards[0];

  useEffect(() => {
    const section = sectionRef.current;
    const video = videoRef.current;
    if (!section || !video) return;

    video.pause();
    video.currentTime = 0;

    let wasVisible = false;
    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries.some((e) => e.isIntersecting);
        if (visible && !wasVisible) {
          wasVisible = true;
          video.currentTime = 0;
          void video.play().catch(() => {});
        } else if (!visible && wasVisible) {
          wasVisible = false;
          video.pause();
          video.currentTime = 0;
        }
      },
      { threshold: 0.35 }
    );
    io.observe(section);

    return () => io.disconnect();
  }, []);

  const handleLink = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    if (!onNavigateTo) return;
    e.preventDefault();
    onNavigateTo(path);
  };

  return (
    <section
      id="innovation"
      ref={sectionRef}
      data-header-theme="light"
      className="section-white dynami-split-section"
      aria-labelledby="research-heading"
    >
      <div className="dynami-split-grid">
        {/* ── LEFT PANEL: PURE STUDIO WHITE + 3 INTERACTIVE CARDS ─────────── */}
        <div className="dynami-split-dark">
          <div className="dynami-dark-inner">
            <div className="dynami-dark-head">
              <p className="eyebrow eyebrow--light">
                <span className="eyebrow-rule" />
                Innovation · Ophtalmic R&amp;D · SILMO d’Or 2026
              </p>
              <h2 id="research-heading" className="dynami-dark-title">
                {t(
                  <>
                    L’innovation au service <em>de votre regard.</em>
                  </>,
                  <>
                    Innovation at the service <em>of your vision.</em>
                  </>
                )}
              </h2>
            </div>

            <div
              className="dynami-interactive-cards"
              role="tablist"
              aria-label={t('Piliers Dynami OSM', 'Dynami OSM pillars')}
            >
              {dynamiCards.map((card, idx) => {
                const isActive = idx === activeIdx;
                return (
                  <button
                    key={card.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    className={`dynami-icard ${isActive ? 'is-active' : ''}`}
                    onClick={() => setActiveIdx(idx)}
                    onMouseEnter={() => setActiveIdx(idx)}
                  >
                    <div className="dynami-icard-top">
                      <span className="dynami-icard-num">{card.index}</span>
                      <span className="dynami-icard-kicker">{card.kicker}</span>
                    </div>
                    <h3 className="dynami-icard-title">{card.title}</h3>
                    <div className="dynami-icard-body">
                      <p>{card.description}</p>
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="dynami-dark-foot">
              <a
                href="/verres-et-montures/dynami-osm"
                className="dynami-primary-cta"
                onClick={(e) => handleLink(e, '/verres-et-montures/dynami-osm')}
              >
                <span>{t('Découvrir Dynami OSM', 'Discover Dynami OSM')}</span>
                <span aria-hidden="true">→</span>
              </a>

              <a
                href="/innovation"
                className="dynami-ghost-link"
                onClick={(e) => handleLink(e, '/innovation')}
              >
                <span>{t('Découvrir Ophtalmic R&D', 'Discover Ophtalmic R&D')}</span>
                <span aria-hidden="true">→</span>
              </a>
            </div>
          </div>
        </div>

        {/* ── RIGHT PANEL: PURE STUDIO WHITE + OFFICIAL LOGO + 3D HEADSET ─── */}
        <div className="dynami-split-light">
          <div className="dynami-light-top">
            <img
              src="/images/master/dynami-osm-logo.webp"
              alt="Ophtalmic Dynami — Ocular System Measurement"
              className="dynami-light-logo"
              loading="lazy"
              decoding="async"
            />
          </div>

          <div className={`dynami-light-stage is-focus-${activeIdx}`}>
            <video
              ref={videoRef}
              src="/videos/dynami-casque.mp4"
              poster="/videos/dynami-casque-poster.webp?v=2"
              muted
              loop
              playsInline
              preload="auto"
              className="dynami-light-video"
              aria-label={t(
                'Casque de mesure dynamique oculaire Ophtalmic Vision Dynami OSM en vue éclatée',
                'Exploded view of the Ophtalmic Vision Dynami OSM dynamic ocular measurement headset'
              )}
            />
          </div>

          <div className="dynami-light-readout" aria-live="polite">
            <div className="dynami-readout-left">
              <span className="dynami-readout-idx">{activeCard.index} / 03</span>
              <span className="dynami-readout-caption">{activeCard.stageCaption}</span>
            </div>
            <span className="dynami-readout-metric">{activeCard.metric}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
