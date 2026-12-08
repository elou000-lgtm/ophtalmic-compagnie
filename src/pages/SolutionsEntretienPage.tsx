import { Fragment, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useLocale } from '../i18n/LocaleContext';

gsap.registerPlugin(ScrollTrigger);

interface SolutionsEntretienPageProps {
  onNavigateTo: (selector: string) => void;
}

interface VisualSolution {
  id: string;
  num: string;
  name: string;
  shortName: string;
  subtitle: string;
  accent: string;
  studioImage: string;
  studioVideo?: string;
  studioAlt: string;
  formatsImage?: string;
  story: string;
  tags: string[];
  pdfLabel: string;
  pdfUrl: string;
  pdfDownload?: string;
  ceShort: string;
}

const VISUAL_SOLUTIONS: VisualSolution[] = [
  {
    id: 'jazz-aquasensitive',
    num: '01',
    name: 'Ophtalmic Jazz AquaSensitive®',
    shortName: 'Jazz AquaSensitive®',
    subtitle: 'Fraîcheur, douceur et haute tolérance pour les yeux sensibles.',
    accent: '#1888a6',
    studioImage: '/images/solutions/jazz-aquasensitive-studio.webp',
    studioAlt: 'Gamme Ophtalmic Jazz AquaSensitive sur marbre clair avec gouttes d’eau',
    formatsImage: '/images/solutions/pdf/aqua-formats.webp',
    story:
      'Enrichie en acide hyaluronique naturellement présent dans les larmes, Jazz AquaSensitive® enveloppe la lentille d’un voile d’eau apaisant tout en assurant une hygiène irréprochable au quotidien.',
    tags: ['Acide hyaluronique', 'Recommandée yeux sensibles', 'Voyage, 350 ml & Pack 6 mois'],
    pdfLabel: 'Télécharger la brochure (PDF)',
    pdfUrl: '/pdfs/ophtalmic-jazz-aquasensitive.pdf',
    pdfDownload: 'Ophtalmic-Jazz-AquaSensitive.pdf',
    ceShort: 'Dispositif médical Classe IIb · CE 0068 · Lentilles souples',
  },
  {
    id: 'jazz-peroxyde-2h',
    num: '02',
    name: 'Ophtalmic Jazz PerOxyde 2H®',
    shortName: 'Jazz PerOxyde 2H®',
    subtitle: 'La purification en profondeur en 2 heures, sans conservateur.',
    accent: '#c4453d',
    studioImage: '/images/solutions/jazz-peroxyde-studio.webp',
    studioAlt: 'Gamme Ophtalmic Jazz PerOxyde 2H en studio lumineux',
    formatsImage: '/images/solutions/pdf/peroxyde-formats.webp',
    story:
      'Un rituel oxydant en une étape, trois fois plus rapide qu’un système classique. Sans massage ni conservateur à la pose, sa coloration naturelle jaune-vert garantit une sécurité totale en 2 heures.',
    tags: ['Neutralisation 2H chrono', 'Sans conservateur à la pose', 'Souples, Rigides & Ortho-K'],
    pdfLabel: 'Télécharger la brochure (PDF)',
    pdfUrl: '/pdfs/ophtalmic-jazz-peroxyde-2h.pdf',
    pdfDownload: 'Ophtalmic-Jazz-PerOxyde-2H.pdf',
    ceShort: 'Dispositif médical Classe IIb · CE 0318 · Souples & Rigides',
  },
  {
    id: 'jazz-essentiel',
    num: '03',
    name: 'Ophtalmic Jazz Essentiel',
    shortName: 'Jazz Essentiel',
    subtitle: 'L’essentiel pour le confort et la planète.',
    accent: '#2c7a67',
    studioImage: '/images/solutions/jazz-essentiel-studio.webp',
    studioVideo: '/videos/jazz-essentiel.mp4',
    studioAlt: 'Flacon Ophtalmic Jazz Essentiel face et dos avec étui intégré sans sur-emballage',
    story:
      'Une solution multifonctions pensée pour conjuguer confort immédiat dès la pose, hydratation tout au long de la journée et suppression du sur-emballage grâce à son étui directement intégré au flacon.',
    tags: ['Yeux sensibles', 'Étui intégré au flacon', 'Flacon 400 ml & Voyage 100 ml'],
    pdfLabel: 'Télécharger la fiche produit (PDF)',
    pdfUrl: 'https://www.ophtalmic-compagnie.fr/PDF/BrochureJAZZEssentiel/5245454521',
    ceShort: 'Dispositif médical Classe IIb · Toutes lentilles souples',
  },
  {
    id: 'jazz-comfort',
    num: '04',
    name: 'Ophtalmic Jazz Comfort®',
    shortName: 'Jazz Comfort®',
    subtitle: 'Le rituel apaisant dédié aux yeux sujets à la sécheresse.',
    accent: '#7c65a6',
    studioImage: '/images/solutions/jazz-comfort-studio.webp',
    studioAlt: 'Gamme Ophtalmic Jazz Comfort et étui lentilles dans une salle de bain lumineuse',
    formatsImage: '/images/solutions/pdf/comfort-formats.webp',
    story:
      'L’alliance naturelle de l’acide hyaluronique et de l’allantoïne pour prolonger la sensation de fraîcheur face aux écrans et à l’air sec, jusqu’à la fin de la journée.',
    tags: ['Acide hyaluronique & Allantoïne', 'Sensation d’œil sec', '100 ml, 360 ml & Pack 6 mois'],
    pdfLabel: 'Télécharger la brochure (PDF)',
    pdfUrl: '/pdfs/ophtalmic-jazz-comfort.pdf',
    pdfDownload: 'Ophtalmic-Jazz-Comfort.pdf',
    ceShort: 'Dispositif médical Classe IIb · CE 0413 · Lentilles souples',
  },
];

const VISUAL_SOLUTIONS_EN: VisualSolution[] = [
  {
    id: 'jazz-aquasensitive',
    num: '01',
    name: 'Ophtalmic Jazz AquaSensitive®',
    shortName: 'Jazz AquaSensitive®',
    subtitle: 'Freshness, gentleness, and high tolerance for sensitive eyes.',
    accent: '#1888a6',
    studioImage: '/images/solutions/jazz-aquasensitive-studio.webp',
    studioAlt: 'Ophtalmic Jazz AquaSensitive range on light marble with water droplets',
    formatsImage: '/images/solutions/pdf/aqua-formats.webp',
    story:
      'Enriched with hyaluronic acid naturally present in tears, Jazz AquaSensitive® envelops the lens in a soothing veil of moisture while ensuring impeccable daily hygiene.',
    tags: ['Hyaluronic acid', 'Recommended for sensitive eyes', 'Travel, 350 ml & 6-month pack'],
    pdfLabel: 'Download brochure (PDF)',
    pdfUrl: '/pdfs/ophtalmic-jazz-aquasensitive.pdf',
    pdfDownload: 'Ophtalmic-Jazz-AquaSensitive.pdf',
    ceShort: 'Class IIb Medical Device · CE 0068 · Soft contact lenses',
  },
  {
    id: 'jazz-peroxyde-2h',
    num: '02',
    name: 'Ophtalmic Jazz PerOxyde 2H®',
    shortName: 'Jazz PerOxyde 2H®',
    subtitle: 'Deep purification in 2 hours, preservative-free.',
    accent: '#c4453d',
    studioImage: '/images/solutions/jazz-peroxyde-studio.webp',
    studioAlt: 'Ophtalmic Jazz PerOxyde 2H range in a luminous studio setting',
    formatsImage: '/images/solutions/pdf/peroxyde-formats.webp',
    story:
      'A one-step hydrogen peroxide ritual, three times faster than a conventional system. No rubbing and preservative-free upon insertion, with a natural yellow-green color indicator ensuring complete safety in 2 hours.',
    tags: ['2-hour neutralization', 'Preservative-free on insertion', 'Soft, RGP & Ortho-K'],
    pdfLabel: 'Download brochure (PDF)',
    pdfUrl: '/pdfs/ophtalmic-jazz-peroxyde-2h.pdf',
    pdfDownload: 'Ophtalmic-Jazz-PerOxyde-2H.pdf',
    ceShort: 'Class IIb Medical Device · CE 0318 · Soft & RGP lenses',
  },
  {
    id: 'jazz-essentiel',
    num: '03',
    name: 'Ophtalmic Jazz Essentiel',
    shortName: 'Jazz Essentiel',
    subtitle: 'Essential care for comfort and the planet.',
    accent: '#2c7a67',
    studioImage: '/images/solutions/jazz-essentiel-studio.webp',
    studioVideo: '/videos/jazz-essentiel.mp4',
    studioAlt: 'Ophtalmic Jazz Essentiel bottle front and back with integrated lens case and zero outer box',
    story:
      'A multipurpose solution designed to unite immediate comfort from insertion, all-day hydration, and zero excess packaging thanks to its lens case built directly into the bottle.',
    tags: ['Sensitive eyes', 'Integrated lens case', '400 ml bottle & 100 ml travel'],
    pdfLabel: 'Download product sheet (PDF)',
    pdfUrl: 'https://www.ophtalmic-compagnie.fr/PDF/BrochureJAZZEssentiel/5245454521',
    ceShort: 'Class IIb Medical Device · All soft contact lenses',
  },
  {
    id: 'jazz-comfort',
    num: '04',
    name: 'Ophtalmic Jazz Comfort®',
    shortName: 'Jazz Comfort®',
    subtitle: 'The soothing ritual crafted for eyes prone to dryness.',
    accent: '#7c65a6',
    studioImage: '/images/solutions/jazz-comfort-studio.webp',
    studioAlt: 'Ophtalmic Jazz Comfort range and lens case in a luminous bathroom setting',
    formatsImage: '/images/solutions/pdf/comfort-formats.webp',
    story:
      'The natural synergy of hyaluronic acid and allantoin to prolong a sensation of freshness against screens and dry air, right through to the end of the day.',
    tags: ['Hyaluronic acid & Allantoin', 'Dry eye relief', '100 ml, 360 ml & 6-month pack'],
    pdfLabel: 'Download brochure (PDF)',
    pdfUrl: '/pdfs/ophtalmic-jazz-comfort.pdf',
    pdfDownload: 'Ophtalmic-Jazz-Comfort.pdf',
    ceShort: 'Class IIb Medical Device · CE 0413 · Soft contact lenses',
  },
];

export function SolutionsEntretienPage({ onNavigateTo }: SolutionsEntretienPageProps) {
  const { isEn, t } = useLocale();
  const cardsGridRef = useRef<HTMLDivElement>(null);
  const visualSolutions = isEn ? VISUAL_SOLUTIONS_EN : VISUAL_SOLUTIONS;

  useEffect(() => {
    const grid = cardsGridRef.current;
    if (!grid) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const cards = grid.querySelectorAll<HTMLElement>('.sol-hero-bottle-card');
    if (!cards.length) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        cards,
        { y: 46, opacity: 0, scale: 0.96 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 0.95,
          stagger: 0.11,
          ease: 'power3.out',
          clearProps: 'transform',
          scrollTrigger: {
            trigger: grid,
            start: 'top 94%',
            once: true,
          },
        }
      );
    }, grid);

    return () => ctx.revert();
  }, []);

  const scrollToProduct = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="sol-page">
      {/* ── SECTION 1: CINEMATIC VIDEO HERO ── */}
      <header className="section-dark sol-hero" data-header-theme="dark">
        <div className="sol-hero-media" aria-hidden="true">
          <video
            src="/videos/solutions-hero-bottles.mp4?v=5"
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
          />
          <div className="sol-hero-scrim" />
        </div>

        <h1 className="sr-only">
          {t('Solutions d’entretien Ophtalmic Jazz', 'Ophtalmic Jazz Lens Care Solutions')}
        </h1>
      </header>

      {/* ── SECTION 2: BRIDGE 4-BOTTLE BAR + VISUAL WATER & PURITY DIPTYCH ── */}
      <section className="section-ivory sol-diptych-band sol-diptych-band--bridge" data-header-theme="light">
        <div className="shell">
          <div
            ref={cardsGridRef}
            className="sol-hero-bottles sol-hero-bottles--bridge"
            aria-label={t('Découvrir les 4 solutions Ophtalmic Jazz', 'Discover the 4 Ophtalmic Jazz solutions')}
          >
            {visualSolutions.map((sol) => (
              <button
                key={sol.id}
                type="button"
                className="sol-hero-bottle-card"
                onClick={() => scrollToProduct(sol.id)}
              >
                <div className="sol-hb-thumb sol-hb-thumb--photo">
                  <img src={sol.studioImage} alt={sol.shortName} />
                </div>
                <div className="sol-hb-meta">
                  <span className="sol-hb-num">{sol.num}</span>
                  <strong>{sol.shortName}</strong>
                </div>
              </button>
            ))}
          </div>

          <div className="sol-diptych-head">
            <div className="eyebrow eyebrow--light">
              <span className="eyebrow-rule" />
              {t('L’esprit Ophtalmic JAZZ', 'The Ophtalmic JAZZ spirit')}
            </div>
            <h2 className="cartier-serif-editorial sol-heading">
              {isEn ? (
                <>
                  A solution crafted to go <em>unnoticed.</em>
                </>
              ) : (
                <>
                  Une solution conçue pour se faire <em>oublier.</em>
                </>
              )}
            </h2>
          </div>

          <div className="sol-diptych-grid">
            <figure className="sol-diptych-card">
              <div className="sol-diptych-frame">
                <img
                  src="/images/solutions/water-hydration-editorial.webp"
                  alt={t('Hydratation cristalline des lentilles de contact', 'Crystalline hydration for contact lenses')}
                  loading="lazy"
                />
              </div>
              <figcaption>
                <span>{t('01 · Hydratation', '01 · Hydration')}</span>
                <strong>
                  {t(
                    'Un coussin d’eau continu à chaque clignement.',
                    'A continuous cushion of moisture with every blink.'
                  )}
                </strong>
              </figcaption>
            </figure>

            <figure className="sol-diptych-card">
              <div className="sol-diptych-frame">
                <video
                  src="/videos/solutions-purete.mp4"
                  poster="/images/solutions/water-effervescent-editorial.webp"
                  autoPlay
                  muted
                  loop
                  playsInline
                  preload="metadata"
                  aria-label={t('Micro-bulles purifiantes en eau pure', 'Purifying micro-bubbles in pure water')}
                />
              </div>
              <figcaption>
                <span>{t('02 · Pureté', '02 · Purity')}</span>
                <strong>
                  {t(
                    'Décontamination en douceur, respect absolu de l’œil.',
                    'Gentle disinfection with absolute respect for the eye.'
                  )}
                </strong>
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* ── SECTION 3: 4 VISUAL BOTTLE CHAPTERS (WITH EXPERT QUOTE AFTER PEROXYDE 2H) ── */}
      {visualSolutions.map((sol, idx) => {
        const isEven = idx % 2 === 1;
        return (
          <Fragment key={sol.id}>
            <section
              id={sol.id}
              className={`${isEven ? 'section-ivory' : 'section-white'} sol-chapter`}
              data-header-theme="light"
            >
              <div className={`shell sol-chapter-grid ${isEven ? 'is-reversed' : ''}`}>
                {/* Full-Scale Monumental Studio Photograph or Video */}
                <div className="sol-chapter-studio-frame">
                  {sol.studioVideo ? (
                    <video
                      src={sol.studioVideo}
                      autoPlay
                      muted
                      loop
                      playsInline
                      preload="metadata"
                      style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                    />
                  ) : (
                    <img src={sol.studioImage} alt={sol.studioAlt} loading="lazy" />
                  )}
                </div>

                {/* Clean Editorial Presentation + PDF Link */}
                <div className="sol-chapter-copy">
                  <h2 className="cartier-serif-editorial sol-chapter-title" style={{ marginTop: 0 }}>
                    {sol.name}
                  </h2>
                  <p className="sol-chapter-sub">{sol.subtitle}</p>
                  <p className="sol-chapter-story">{sol.story}</p>

                  <div className="sol-chapter-tags">
                    {sol.tags.map((tag) => (
                      <span key={tag} className="sol-chapter-tag">
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="sol-chapter-actions">
                    <a
                      href={sol.pdfUrl}
                      download={sol.pdfDownload}
                      target={sol.pdfDownload ? undefined : '_blank'}
                      rel={sol.pdfDownload ? undefined : 'noopener noreferrer'}
                      className="cta-luxury cta-luxury--dark"
                    >
                      <span>{sol.pdfLabel}</span>
                      <span className="cta-arrow" aria-hidden="true">↓</span>
                    </a>
                    <a
                      href="https://www.ophtalmic-espace.fr"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-lux btn-lux-ghost-dark"
                    >
                      {t('Commander sur E-SPACE ↗', 'Order on E-SPACE ↗')}
                    </a>
                  </div>

                  <p className="sol-chapter-ce">{sol.ceShort}</p>
                </div>
              </div>
            </section>

            {sol.id === 'jazz-peroxyde-2h' && (
              <section className="section-dark sol-quote-band" data-header-theme="dark">
                <div className="shell sol-quote-inner">
                  <div className="eyebrow">
                    <span className="eyebrow-rule" />
                    {t('Conseil d’ophtalmologiste', 'Ophthalmologist’s advice')}
                  </div>
                  <blockquote className="cartier-serif-quote sol-blockquote">
                    {t(
                      '« En cas d’inconfort en fin de journée, il est recommandé, avant de changer de lentille, de commencer par changer de solution d’entretien. »',
                      '“In the event of end-of-day discomfort, it is recommended to start by changing your lens care solution before switching contact lenses.”'
                    )}
                  </blockquote>
                  <div className="sol-quote-author">
                    <strong>{t('Docteur Thierry Bury', 'Dr. Thierry Bury')}</strong>
                    <span>
                      {t(
                        'Ophtalmologiste à Paris 11ème · CHU des Quinze-Vingts (15-20)',
                        'Ophthalmologist in Paris 11th · Quinze-Vingts National Eye Hospital (15-20)'
                      )}
                    </span>
                  </div>
                </div>
              </section>
            )}
          </Fragment>
        );
      })}

      {/* ── SECTION 5: ACCÈS PROS & LENTILLES ── */}
      <section className="section-white sol-pro-band" data-header-theme="light">
        <div className="shell faq-help-inner">
          <div>
            <div className="eyebrow eyebrow--light">
              <span className="eyebrow-rule" />
              {t(
                'Espaces professionnels · Opticiens & Pharmaciens',
                'Professional portals · Opticians & Pharmacists'
              )}
            </div>
            <h2 className="cartier-serif-editorial dynami-p-heading">
              {isEn ? (
                <>
                  Order the <em>Ophtalmic JAZZ</em> range.
                </>
              ) : (
                <>
                  Commander la gamme <em>Ophtalmic JAZZ.</em>
                </>
              )}
            </h2>
          </div>
          <div className="faq-help-actions">
            <a
              href="https://www.ophtalmic-espace.fr"
              target="_blank"
              rel="noopener noreferrer"
              className="cta-luxury cta-luxury--dark"
            >
              <span>{t('E-SPACE Opticiens', 'E-SPACE Opticians')}</span>
              <span className="cta-arrow" aria-hidden="true">↗</span>
            </a>
            <a
              href="https://epharma.ophtalmic.fr"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-lux btn-lux-ghost-dark"
            >
              {t('E-PHARMA Pharmaciens ↗', 'E-PHARMA Pharmacists ↗')}
            </a>
            <button
              type="button"
              className="btn-lux btn-lux-ghost-dark"
              onClick={() => onNavigateTo('/lentilles-de-contact')}
            >
              {t('Lentilles de contact →', 'Contact lenses →')}
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
