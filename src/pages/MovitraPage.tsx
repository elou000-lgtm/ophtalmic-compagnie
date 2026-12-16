import { MovitraAcetateScrollHero } from '../components/MovitraAcetateScrollHero';
import { MovitraMotusScroll } from '../components/MovitraMotusScroll';
import { useLocale } from '../i18n/LocaleContext';

const NOMAD_STRIP_FRAMES = [
  { id: 'nomad-01-1', name: 'NOMAD 01', image: '/images/movitra/products/nomad-01-1.jpg' },
  { id: 'nomad-01-2', name: 'NOMAD 01', image: '/images/movitra/products/nomad-01-2.jpg' },
  { id: 'nomad-01-3', name: 'NOMAD 01', image: '/images/movitra/products/nomad-01-3.jpg' },
  { id: 'nomad-01-4', name: 'NOMAD 01', image: '/images/movitra/products/nomad-01-4.jpg' },
  { id: 'nomad-02', name: 'NOMAD 02', image: '/images/movitra/products/nomad-02.jpg' },
  { id: 'nomad-02-2', name: 'NOMAD 02', image: '/images/movitra/products/nomad-02-2.jpg' },
  { id: 'nomad-02-3', name: 'NOMAD 02', image: '/images/movitra/products/nomad-02-3.jpg' },
  { id: 'nomad-02-4', name: 'NOMAD 02', image: '/images/movitra/products/nomad-02-4.jpg' },
];

interface MovitraPageProps {
  onNavigateTo: (selector: string) => void;
}

export function MovitraPage({ onNavigateTo }: MovitraPageProps) {
  const { t } = useLocale();

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="mvt-page">
      {/* ── ACT 1: FULL-BLEED FW26-27 CINEMATIC HERO ─────────────────────── */}
      <section
        className="section-dark mvt-hero"
        data-header-theme="dark"
        aria-labelledby="mvt-hero-heading"
      >
        <div className="mvt-hero-media" aria-hidden="true">
          <video
            src="/videos/movitra/hero-fw26.mp4"
            poster="/images/movitra/hero-fw26-poster.jpg"
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
          />
          <div className="mvt-hero-scrim" />
          <div className="mvt-italy-overlay" aria-hidden="true" />
        </div>

        <div className="shell mvt-hero-inner">
          <div className="mvt-hero-toprow">
            <button
              type="button"
              className="mvt-back-btn"
              onClick={() => onNavigateTo('/montures')}
            >
              <span aria-hidden="true">←</span>
              <span>{t('Retour aux Montures', 'Back to Frames')}</span>
            </button>

            {/* Official Exclusive Distributor Circular Stamp ("Tampon") */}
            <div
              className="mvt-exclusive-stamp"
              aria-label={t(
                'Ophtalmic Compagnie — Distributeur exclusif France',
                'Ophtalmic Compagnie — Exclusive Distributor in France'
              )}
            >
              <svg viewBox="0 0 180 180" className="mvt-stamp-svg" aria-hidden="true">
                <defs>
                  <path
                    id="mvtStampCircle"
                    d="M 90,90 m -66,0 a 66,66 0 1,1 132,0 a 66,66 0 1,1 -132,0"
                  />
                </defs>
                <circle cx="90" cy="90" r="85" className="mvt-stamp-ring" />
                <circle cx="90" cy="90" r="52" className="mvt-stamp-ring-inner" />
                <text className="mvt-stamp-ring-text">
                  <textPath href="#mvtStampCircle" startOffset="0%">
                    {t(
                      'OPHTALMIC COMPAGNIE · DISTRIBUTEUR EXCLUSIF FRANCE · ',
                      'OPHTALMIC COMPAGNIE · EXCLUSIVE DISTRIBUTOR FRANCE · '
                    )}
                  </textPath>
                </text>
              </svg>
              <div className="mvt-stamp-core">
                <span className="mvt-stamp-core-top">{t('EXCLUSIF', 'EXCLUSIVE')}</span>
                <span className="mvt-stamp-core-mid">FRANCE</span>
                <span
                  aria-hidden="true"
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.3rem',
                    marginTop: '0.32rem',
                  }}
                >
                  <svg width="18" height="11" viewBox="0 0 21 14" style={{ borderRadius: '1.5px', boxShadow: '0 0 0 1px rgba(255,255,255,0.24)' }}>
                    <rect x="0" y="0" width="7" height="14" fill="#002395" />
                    <rect x="7" y="0" width="7" height="14" fill="#F4F5F0" />
                    <rect x="14" y="0" width="7" height="14" fill="#ED2939" />
                  </svg>
                  <span style={{ color: '#d6c193', fontSize: '0.62rem', lineHeight: 1 }}>×</span>
                  <svg width="18" height="11" viewBox="0 0 21 14" style={{ borderRadius: '1.5px', boxShadow: '0 0 0 1px rgba(255,255,255,0.24)' }}>
                    <rect x="0" y="0" width="7" height="14" fill="#008C45" />
                    <rect x="7" y="0" width="7" height="14" fill="#F4F5F0" />
                    <rect x="14" y="0" width="7" height="14" fill="#CD212A" />
                  </svg>
                </span>
              </div>
            </div>
          </div>

          <div className="mvt-hero-content">
            <h1 id="mvt-hero-heading" className="mvt-wordmark-wrap">
              <img
                src="/images/movitra/movitra-logo.svg"
                alt="MOVITRA"
                style={{
                  height: 'clamp(64px, 9vw, 112px)',
                  width: 'auto',
                  display: 'block',
                  margin: '0.5rem 0 1.15rem',
                }}
              />
            </h1>
            <p className="mvt-hero-origin">
              {t(
                'MILANO · PRECISION IN MOTION · MADE IN ITALY',
                'MILANO · PRECISION IN MOTION · MADE IN ITALY'
              )}
            </p>

            <p className="mvt-hero-lead">
              {t(
                'Là où l’ingénierie brevetée rencontre le style milanais. Ophtalmic Compagnie est le distributeur exclusif des montures Movitra — reconnues dans le monde entier pour leur mécanisme rotatif breveté MOTUS qui protège les verres d’un simple geste.',
                'Where patented engineering meets Milanese style. Ophtalmic Compagnie is the exclusive distributor of Movitra eyewear — renowned worldwide for its patented MOTUS rotating mechanism that protects lenses in a single fluid motion.'
              )}
            </p>

            <div className="mvt-hero-actions">
              <a
                href="https://movitra.com/products/"
                target="_blank"
                rel="noopener noreferrer"
                className="cta-luxury"
              >
                <span>
                  {t(
                    'Voir toutes les montures sur movitra.com',
                    'View all frames on movitra.com'
                  )}
                </span>
                <span className="cta-arrow" aria-hidden="true">↗</span>
              </a>

              <button
                type="button"
                className="news-action-ghost"
                onClick={() => scrollToSection('movitra-motus')}
              >
                <span>{t('Le système breveté MOTUS', 'The patented MOTUS system')}</span>
                <span aria-hidden="true">↓</span>
              </button>
            </div>
          </div>

          <div className="mvt-hero-metrics">
            <div>
              <strong>MOTUS®</strong>
              <span>{t('Mécanisme rotatif breveté', 'Patented rotation system')}</span>
            </div>
            <div>
              <strong>2016</strong>
              <span>{t('Fondée à Milan', 'Founded in Milan')}</span>
            </div>
            <div>
              <strong>ZEISS</strong>
              <span>{t('Verres solaires haute définition', 'High-definition sun lenses')}</span>
            </div>
            <div>
              <strong>100%</strong>
              <span>{t('Savoir-faire Italie & Japon', 'Italian & Japanese craft')}</span>
            </div>
          </div>
        </div>
      </section>

      {/* ── ACT 1B: OFFICIAL MOVITRA ACETATE SCROLL-DRIVEN HERO (229 FRAMES) */}
      <MovitraAcetateScrollHero />

      {/* ── ACT 2: SCROLL-DRIVEN PATENTED MOTUS ROTATION (125 FRAMES) ────── */}
      <MovitraMotusScroll />

      {/* ── ACT 2B: MOTUS ENGINEERING & VIDEO STORY (IVORY) ──────────────── */}
      <section
        data-header-theme="light"
        className="section-ivory mvt-motus-section"
        aria-labelledby="mvt-motus-heading"
      >
        <div className="shell mvt-motus-grid">
          <div className="mvt-motus-copy">
            <p className="eyebrow eyebrow--light">
              <span className="eyebrow-rule" />
              {t('01 · Innovation Brevetée', '01 · Patented Innovation')}
            </p>
            <h2 id="mvt-motus-heading" className="cartier-serif-editorial mvt-section-title">
              {t(
                <>
                  Système MOTUS : <em>la précision en mouvement.</em>
                </>,
                <>
                  MOTUS System: <em>precision in motion.</em>
                </>
              )}
            </h2>
            <p className="mvt-body-lead">
              {t(
                'Né à Milan en 2016, Movitra a réinventé l’objet lunette autour d’un mécanisme rotatif unique au monde, protégé par brevet international : la face pivote sur elle-même afin que les branches viennent refermer et protéger intégralement les deux côtés des verres contre les rayures et les chocs.',
                'Born in Milan in 2016, Movitra reinvented eyewear around an internationally patented rotation mechanism: the front frame twists smoothly so both temples fold over both sides of the lenses, shielding them from scratches and accidental impacts.'
              )}
            </p>

            <div className="mvt-pillars">
              <div className="mvt-pillar">
                <span>01</span>
                <div>
                  <h3>{t('Protection intégrale', 'Integrated protection')}</h3>
                  <p>
                    {t(
                      'Un seul geste de rotation verrouille les branches de part et d’autre des verres.',
                      'A single twisting gesture locks the temples across both sides of the lenses.'
                    )}
                  </p>
                </div>
              </div>
              <div className="mvt-pillar">
                <span>02</span>
                <div>
                  <h3>
                    {t(
                      'Artisanat italien Mazzucchelli & Titane',
                      'Italian Mazzucchelli Craft & Titanium'
                    )}
                  </h3>
                  <p>
                    {t(
                      'Acétate italien haute densité, acier chirurgical et titane usiné au micron.',
                      'High-density Italian acetate, surgical steel, and precision-machined titanium.'
                    )}
                  </p>
                </div>
              </div>
              <div className="mvt-pillar">
                <span>03</span>
                <div>
                  <h3>{t('Verres solaires ZEISS', 'ZEISS Sun Lenses')}</h3>
                  <p>
                    {t(
                      'Les éditions solaires intègrent des verres ZEISS pour une clarté optique sans compromis.',
                      'Sun editions feature ZEISS lenses for uncompromising optical clarity.'
                    )}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="mvt-motus-media">
            <div className="mvt-video-frame">
              <img
                src="/images/movitra/motus-02.jpg"
                alt={t(
                  'Monture Movitra repliée grâce au système rotatif breveté MOTUS',
                  'Movitra frame folded with the patented MOTUS rotation system'
                )}
                style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                loading="lazy"
              />
            </div>
            <div className="mvt-motus-stills">
              <img
                src="/images/movitra/about-02.jpg"
                alt={t(
                  'Architecture de la monture Movitra en titane rotatif MOTUS',
                  'Movitra rotating titanium MOTUS frame architecture'
                )}
                loading="lazy"
              />
              <img
                src="/images/movitra/about-01.jpg"
                alt={t(
                  'Campagne milanaise Movitra FW26-27',
                  'Movitra Milan FW26-27 campaign'
                )}
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ── ACT 3: THE NOMAD CAPSULE — MADE IN JAPAN (DARK) ──────────────── */}
      <section
        id="movitra-nomad"
        data-header-theme="dark"
        className="section-dark mvt-nomad-section"
        aria-labelledby="mvt-nomad-heading"
      >
        <div className="shell">
          <div className="mvt-nomad-grid">
            <div className="mvt-nomad-video">
              <video
                src="/videos/movitra/nomad-capsule.mp4"
                poster="/images/movitra/nomad-hero.jpg"
                autoPlay
                muted
                loop
                playsInline
                preload="metadata"
              />
            </div>

            <div className="mvt-nomad-copy">
              <p className="eyebrow">
                <span className="eyebrow-rule" />
                {t('02 · Capsule Collector · Made in Japan', '02 · Collector Capsule · Made in Japan')}
              </p>
              <h2
                id="mvt-nomad-heading"
                className="cartier-serif-editorial mvt-section-title mvt-section-title--light"
              >
                {t(
                  <>
                    The Nomad : <em>le mouvement crée l’émotion.</em>
                  </>,
                  <>
                    The Nomad: <em>movement creates emotion.</em>
                  </>
                )}
              </h2>
              <p className="mvt-nomad-desc">
                {t(
                  'Façonnée individuellement à la main au Japon, la capsule The Nomad pousse l’exigence sculpturale de Movitra à son sommet : géométries pures, finitions collector et équilibre absolu.',
                  'Handcrafted individually in Japan, The Nomad capsule elevates Movitra’s sculptural philosophy to its pinnacle: pure geometry, collector finishes, and absolute balance.'
                )}
              </p>

              <a
                href="https://movitra.com/nomad/"
                target="_blank"
                rel="noopener noreferrer"
                className="cta-luxury"
              >
                <span>{t('Découvrir The Nomad sur movitra.com', 'Discover The Nomad on movitra.com')}</span>
                <span className="cta-arrow" aria-hidden="true">↗</span>
              </a>
            </div>
          </div>

          <div className="mvt-nomad-triptych">
            <img src="/images/movitra/nomad-gallery-01.jpg" alt="Movitra The Nomad 01" loading="lazy" />
            <img src="/images/movitra/nomad-gallery-02.jpg" alt="Movitra The Nomad 02" loading="lazy" />
            <img src="/images/movitra/nomad-gallery-03.jpg" alt="Movitra The Nomad 03" loading="lazy" />
          </div>
        </div>
      </section>

      {/* Full-Width Non-Clickable Nomad Frames Continuous Marquee on Pure White */}
      <div className="mvt-nomad-marquee" data-header-theme="light" aria-hidden="true">
        <div className="mvt-nomad-marquee-track">
          {[0, 1].map((dup) => (
            <div key={dup} className="mvt-nomad-marquee-group">
              {NOMAD_STRIP_FRAMES.map((frame) => (
                <div key={`${dup}-${frame.id}`} className="mvt-nomad-marquee-card">
                  <div className="mvt-nomad-marquee-img">
                    <img src={frame.image} alt="" loading="lazy" decoding="async" draggable={false} />
                  </div>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* ── ACT 4: COMPLETE COLLECTIONS INVITATION -> MOVITRA.COM (WHITE) ── */}
      <section
        id="movitra-catalog"
        data-header-theme="light"
        className="section-white mvt-catalog-section"
        aria-labelledby="mvt-catalog-heading"
      >
        <div className="shell" style={{ maxWidth: '860px', textAlign: 'center' }}>
          <h2 id="mvt-catalog-heading" className="cartier-serif-editorial mvt-section-title">
            {t(
              <>
                Découvrez toutes les montures sur <em>movitra.com.</em>
              </>,
              <>
                Explore every frame on <em>movitra.com.</em>
              </>
            )}
          </h2>

          <p className="mvt-body-lead" style={{ marginInline: 'auto', maxWidth: '640px' }}>
            {t(
              'Pour découvrir l’intégralité des collections optiques, solaires et capsules (Acétate, Combo, Titane, Ultralight et The Nomad), rendez-vous directement sur le site officiel movitra.com.',
              'To explore all optical, sun, and capsule collections (Acetate, Combo, Titanium, Ultralight, and The Nomad), visit the official movitra.com website.'
            )}
          </p>

          <div className="mvt-hero-actions" style={{ justifyContent: 'center' }}>
            <a
              href="https://movitra.com/products/"
              target="_blank"
              rel="noopener noreferrer"
              className="cta-luxury cta-luxury--dark"
            >
              <span>{t('Voir toutes les montures sur movitra.com', 'View all frames on movitra.com')}</span>
              <span className="cta-arrow" aria-hidden="true">↗</span>
            </a>
          </div>
        </div>
      </section>

      {/* ── ACT 5: EXCLUSIVE DISTRIBUTOR CLOSING BAND ────────────────────── */}
      <section
        data-header-theme="dark"
        className="section-dark mvt-cta-band"
        aria-label={t(
          'Distribution exclusive Ophtalmic Compagnie',
          'Ophtalmic Compagnie exclusive distribution'
        )}
      >
        <div className="mvt-cta-bg" aria-hidden="true">
          <img
            src="/images/movitra/campaign-cta.jpg"
            alt=""
            style={{ objectPosition: '50% 14%' }}
            loading="lazy"
          />
          <div className="mvt-cta-scrim" />
        </div>

        <div className="shell mvt-cta-inner">
          <h2 className="cartier-serif-editorial mvt-cta-title">
            {t(
              <>
                Intégrez l’univers <em>Movitra</em> dans votre magasin.
              </>,
              <>
                Bring the <em>Movitra</em> universe into your boutique.
              </>
            )}
          </h2>
          <p className="mvt-cta-desc">
            {t(
              'En tant que distributeur exclusif des montures Movitra, Ophtalmic Compagnie accompagne les opticiens avec un stock dédié et un accompagnement commercial sur-mesure.',
              'As the exclusive distributor of Movitra eyewear, Ophtalmic Compagnie supports opticians with dedicated stock and tailored commercial guidance.'
            )}
          </p>
          <div className="mvt-hero-actions">
            <button
              type="button"
              className="cta-luxury"
              onClick={() => onNavigateTo('/contact')}
            >
              <span>{t('Contacter un délégué commercial', 'Contact our sales team')}</span>
              <span className="cta-arrow" aria-hidden="true">→</span>
            </button>
            <a
              href="https://movitra.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="news-action-ghost"
            >
              <span>{t('Visiter movitra.com', 'Visit movitra.com')}</span>
              <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
