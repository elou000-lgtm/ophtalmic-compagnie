interface OisPageProps {
  onNavigateTo: (selector: string) => void;
}

const OIS_URL = 'https://www.ophtalmic-ois.com/';
const OIS_CATALOGUE_PDF = 'https://www.ophtalmic-is.com/CatalogueOphtalmos.pdf';

const OIS_PILLARS = [
  {
    num: '01',
    title: 'Formation & SAV en France',
    desc: 'Installation sur site, prise en main personnalisée de vos équipes et service après-vente réactif basé en France.',
    image: '/images/ois/ois-support.jpg',
    alt: 'Formation et accompagnement technique Ophtalmic Intelligence System',
  },
  {
    num: '02',
    title: 'Financement sur mesure',
    desc: 'Solutions de financement et leasing jusqu’à 60 mois avec nos partenaires pour accompagner vos investissements.',
    image: '/images/ois/ois-financement.jpg',
    alt: 'Accompagnement financement équipements ophtalmologiques OIS',
  },
  {
    num: '03',
    title: 'Garantie 2 ans & Réactivité',
    desc: 'Instruments certifiés CE, expédition 24–48 h sur stock et suivi qualité dédié pour pérenniser votre matériel.',
    image: '/images/ois/ois-garantie.jpg',
    alt: 'Garantie 2 ans sur les instruments ophtalmologiques Ophtalmic OIS',
  },
];

export function OisPage({ onNavigateTo }: OisPageProps) {
  return (
    <div className="ois-page">
      {/* ── SECTION 1: CINEMATIC VIDEO HERO ── */}
      <header className="section-dark ois-hero" data-header-theme="dark">
        <div className="ois-hero-media" aria-hidden="true">
          <video
            src="/videos/ois-hero.mp4?v=2"
            poster="/images/mega/mega-ois.webp?v=2"
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
          />
          <div className="ois-hero-scrim" />
        </div>

        <div className="shell ois-hero-inner">
          <div className="ois-hero-copy">
            <div className="eyebrow">
              <span className="eyebrow-rule" />
              Ophtalmic Intelligence System · OIS
            </div>

            <h1 className="cartier-serif-display ois-hero-title">
              Équiper les
              <br />
              <em>professionnels de la vue.</em>
            </h1>

            <p className="ois-hero-lead">
              Instruments de précision, unités d’examen et accompagnement clé en main pour les
              cabinets ophtalmologiques et magasins d’optique.
            </p>

            <div className="ois-hero-actions">
              <a
                href={OIS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="cta-luxury"
              >
                <span>Découvrir ophtalmic-ois.com</span>
                <span className="cta-arrow" aria-hidden="true">↗</span>
              </a>
              <a
                href={OIS_CATALOGUE_PDF}
                target="_blank"
                rel="noopener noreferrer"
                className="news-action-ghost"
              >
                <span>Catalogue PDF</span>
                <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>
        </div>
      </header>

      {/* ── SECTION 2: VISUAL PRESENTATION OF THE OIS DIVISION ── */}
      <section className="section-white ois-activity-band" data-header-theme="light">
        <div className="shell ois-activity-grid">
          <div className="ois-activity-visual">
            <img
              src="/images/mega/mega-ois.webp?v=2"
              alt="Instrumentation ophtalmologique professionnelle Ophtalmic Intelligence System"
              loading="lazy"
            />
          </div>

          <div className="ois-activity-copy">
            <div className="eyebrow eyebrow--light">
              <span className="eyebrow-rule" />
              Notre activité · Depuis 1986
            </div>

            <h2 className="cartier-serif-editorial sol-heading">
              Haute précision, <em>accompagnement global.</em>
            </h2>

            <p className="ois-activity-text">
              Partenaire des ophtalmologistes et des opticiens, la division{' '}
              <strong>Ophtalmic Intelligence System</strong> sélectionne des équipements certifiés
              CE auprès des meilleurs fabricants mondiaux pour moderniser et optimiser chaque point
              de prise en charge.
            </p>

            <div className="ois-activity-tags">
              <span>Cabinets ophtalmologiques</span>
              <span>Magasins d’optique</span>
              <span>Certification CE</span>
            </div>

            <div className="ois-activity-actions">
              <a
                href={OIS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="cta-luxury cta-luxury--dark"
              >
                <span>Accéder au site OIS</span>
                <span className="cta-arrow" aria-hidden="true">↗</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ── SECTION 3: 3 VISUAL ACCOMPANIMENT PILLARS ── */}
      <section className="section-ivory ois-pillars-band" data-header-theme="light">
        <div className="shell">
          <div className="ois-pillars-head">
            <div className="eyebrow eyebrow--light">
              <span className="eyebrow-rule" />
              Services &amp; Engagements OIS
            </div>
            <h2 className="cartier-serif-editorial sol-heading">
              Un partenaire présent <em>à chaque étape.</em>
            </h2>
          </div>

          <div className="ois-pillars-grid">
            {OIS_PILLARS.map((item) => (
              <a
                key={item.num}
                href={OIS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="ois-pillar-card"
              >
                <div className="ois-pillar-media">
                  <img src={item.image} alt={item.alt} loading="lazy" />
                </div>
                <div className="ois-pillar-body">
                  <h3>{item.title}</h3>
                  <p>{item.desc}</p>
                  <span className="ois-pillar-link">
                    Voir sur ophtalmic-ois.com <span aria-hidden="true">↗</span>
                  </span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* ── SECTION 4: CENTERED WHITE CTA BAND ── */}
      <section className="section-white sol-pro-band" data-header-theme="light">
        <div className="shell faq-help-inner">
          <div>
            <div className="eyebrow eyebrow--light">
              <span className="eyebrow-rule" />
              Service OIS · 01 49 90 74 83 · support-ois@ophtalmic.fr
            </div>
            <h2 className="cartier-serif-editorial dynami-p-heading">
              Équiper votre cabinet ou <em>magasin d’optique.</em>
            </h2>
          </div>
          <div className="faq-help-actions">
            <a
              href={OIS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="cta-luxury cta-luxury--dark"
            >
              <span>Visiter ophtalmic-ois.com</span>
              <span className="cta-arrow" aria-hidden="true">↗</span>
            </a>
            <button
              type="button"
              className="btn-lux btn-lux-ghost-dark"
              onClick={() => onNavigateTo('/contact')}
            >
              Contacter l’équipe →
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
