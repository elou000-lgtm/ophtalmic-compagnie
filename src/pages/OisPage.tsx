import { useLocale } from '../i18n/LocaleContext';

interface OisPageProps {
  onNavigateTo: (selector: string) => void;
}

const OIS_URL = 'https://www.ophtalmic-ois.com/';

export function OisPage({ onNavigateTo }: OisPageProps) {
  const { t } = useLocale();

  const oisPillars = [
    {
      num: '01',
      title: t('Formation & SAV en France', 'Training & After-Sales Service in France'),
      desc: t(
        'Installation sur site, prise en main personnalisée de vos équipes et service après-vente réactif basé en France.',
        'On-site installation, tailored onboarding for your teams, and responsive after-sales service based in France.'
      ),
      image: '/images/ois/ois-support.jpg',
      alt: t(
        'Formation et accompagnement technique Ophtalmic Intelligence System',
        'Ophtalmic Intelligence System training and technical support'
      ),
    },
    {
      num: '02',
      title: t('Financement sur mesure', 'Tailored Financing'),
      desc: t(
        'Solutions de financement et leasing jusqu’à 60 mois avec nos partenaires pour accompagner vos investissements.',
        'Financing and leasing solutions up to 60 months with our partners to support your equipment investments.'
      ),
      image: '/images/ois/ois-financement.jpg',
      alt: t(
        'Accompagnement financement équipements ophtalmologiques OIS',
        'Financing support for OIS ophthalmic equipment'
      ),
    },
    {
      num: '03',
      title: t('Garantie 2 ans & Réactivité', '2-Year Warranty & Responsiveness'),
      desc: t(
        'Instruments certifiés CE, expédition 24–48 h sur stock et suivi qualité dédié pour pérenniser votre matériel.',
        'CE-certified instruments, 24–48 h dispatch from stock, and dedicated quality follow-up to protect your equipment long-term.'
      ),
      image: '/images/ois/ois-garantie.jpg',
      alt: t(
        'Garantie 2 ans sur les instruments ophtalmologiques Ophtalmic OIS',
        '2-year warranty on Ophtalmic OIS ophthalmic instruments'
      ),
    },
  ];

  return (
    <div className="ois-page">
      {/* ── SECTION 1: CINEMATIC VIDEO HERO ── */}
      <header className="section-dark ois-hero" data-header-theme="dark">
        <div className="ois-hero-media" aria-hidden="true">
          <video
            src="/videos/ois-hero.mp4?v=2"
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
            <h1 className="cartier-serif-display ois-hero-title">
              {t('Équiper les', 'Equipping')}
              <br />
              <em>{t('professionnels de la vue.', 'eye care professionals.')}</em>
            </h1>

            <p className="ois-hero-lead">
              {t(
                'Instruments de précision, unités d’examen et accompagnement clé en main pour les cabinets ophtalmologiques et magasins d’optique.',
                'Precision instruments, examination units, and turnkey support for ophthalmology practices and optical stores.'
              )}
            </p>

            <div className="ois-hero-actions">
              <a
                href={OIS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="cta-luxury"
              >
                <span>{t('Découvrir ophtalmic-ois.com', 'Explore ophtalmic-ois.com')}</span>
                <span className="cta-arrow" aria-hidden="true">↗</span>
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
              alt={t(
                'Instrumentation ophtalmologique professionnelle Ophtalmic Intelligence System',
                'Ophtalmic Intelligence System professional ophthalmic instrumentation'
              )}
              loading="lazy"
            />
          </div>

          <div className="ois-activity-copy">
            <div className="eyebrow eyebrow--light">
              <span className="eyebrow-rule" />
              {t('Notre activité · Depuis 1986', 'Our Expertise · Since 1986')}
            </div>

            <h2 className="cartier-serif-editorial sol-heading">
              {t('Haute précision, ', 'High precision, ')}<em>{t('accompagnement global.', 'end-to-end support.')}</em>
            </h2>

            <p className="ois-activity-text">
              {t('Partenaire des ophtalmologistes et des opticiens, la division ', 'A trusted partner to ophthalmologists and opticians, the ')}
              <strong>Ophtalmic Intelligence System</strong>
              {t(
                ' sélectionne des équipements certifiés CE auprès des meilleurs fabricants mondiaux pour moderniser et optimiser chaque point de prise en charge.',
                ' division selects CE-certified equipment from the world’s leading manufacturers to modernise and optimise every stage of patient care.'
              )}
            </p>

            <div className="ois-activity-tags">
              <span>{t('Cabinets ophtalmologiques', 'Ophthalmology Practices')}</span>
              <span>{t('Magasins d’optique', 'Optical Stores')}</span>
              <span>{t('Certification CE', 'CE Certification')}</span>
            </div>

            <div className="ois-activity-actions">
              <a
                href={OIS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="cta-luxury cta-luxury--dark"
              >
                <span>{t('Accéder au site OIS', 'Visit the OIS Website')}</span>
                <span className="cta-arrow" aria-hidden="true">↗</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ── SECTION 2B: REXON-EYE® QMR SHOWCASE ── */}
      <section id="rexon-eye" className="section-dark ois-rexon-band" data-header-theme="dark">
        <div className="shell ois-rexon-grid">
          <div className="ois-rexon-copy">
            <div className="ois-rexon-stamp-row">
              <div
                className="ois-rexon-stamp"
                aria-label={t('Distribution officielle France · Technologie QMR', 'Official Distributor in France · QMR Technology')}
              >
                <svg viewBox="0 0 120 120" className="ois-rexon-stamp-svg" aria-hidden="true">
                  <defs>
                    <path
                      id="ois-rexon-stamp-ring"
                      d="M 60,60 m -44,0 a 44,44 0 1,1 88,0 a 44,44 0 1,1 -88,0"
                    />
                  </defs>
                  <circle cx="60" cy="60" r="56" fill="rgba(214, 193, 147, 0.06)" stroke="rgba(214, 193, 147, 0.72)" strokeWidth="1.2" />
                  <circle cx="60" cy="60" r="52" fill="none" stroke="rgba(214, 193, 147, 0.32)" strokeWidth="0.7" strokeDasharray="2 3" />
                  <circle cx="60" cy="60" r="33" fill="none" stroke="rgba(214, 193, 147, 0.45)" strokeWidth="0.9" />
                  <text className="ois-rexon-stamp-arc">
                    <textPath href="#ois-rexon-stamp-ring" startOffset="50%" textAnchor="middle">
                      {t('DISTRIBUTION OFFICIELLE • FRANCE • ', 'OFFICIAL DISTRIBUTOR • FRANCE • ')}
                    </textPath>
                  </text>
                  <text x="60" y="59" textAnchor="middle" className="ois-rexon-stamp-center">
                    OIS
                  </text>
                  <text x="60" y="72" textAnchor="middle" className="ois-rexon-stamp-sub">
                    QMR
                  </text>
                </svg>
              </div>
              <div className="ois-rexon-stamp-meta">
                <span className="ois-rexon-stamp-kicker">
                  {t('Distribution officielle France', 'Official Distributor in France')}
                </span>
                <span className="ois-rexon-stamp-tech">
                  {t('Technologie QMR brevetée', 'Patented QMR Technology')}
                </span>
              </div>
            </div>

            <h2 className="cartier-serif-editorial ois-rexon-title">
              RexonEye<sup className="ois-rexon-reg">®</sup>
              {t(', la ', ', ')}
              <em>{t('résonance', 'resonance')}</em>
              {t(' contre la sécheresse oculaire.', ' against dry eye.')}
            </h2>

            <p className="ois-rexon-text">
              {t('Distribué officiellement en France par ', 'Officially distributed in France by ')}
              <strong>Ophtalmic Intelligence System</strong>
              {t(', le dispositif ', ', ')}
              <strong>RexonEye®</strong>
              {t(
                ' propose une prise en charge non invasive et indolore de la sécheresse oculaire.',
                ' offers a non-invasive, painless treatment for dry eye syndrome.'
              )}
            </p>

            <ul className="ois-rexon-features">
              <li>
                <span className="ois-rexon-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 3l7 3v5c0 4.5-3 8.2-7 10-4-1.8-7-5.5-7-10V6l7-3z" />
                    <path d="M9.5 12l1.8 1.8L15 10" />
                  </svg>
                </span>
                <div>
                  <strong>{t('Non invasif & indolore', 'Non-invasive & painless')}</strong>
                  <span>{t('Prise en charge douce et confortable au cabinet', 'Gentle, comfortable in-office care')}</span>
                </div>
              </li>
              <li>
                <span className="ois-rexon-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M2 12c2-4 4-4 6 0s4 4 6 0 4-4 6 0 2 2 2 0" />
                    <circle cx="12" cy="12" r="9" strokeOpacity="0.28" />
                  </svg>
                </span>
                <div>
                  <strong>{t('Technologie QMR brevetée', 'Patented QMR technology')}</strong>
                  <span>{t('Résonance Moléculaire Quantique de haute précision', 'High-precision Quantum Molecular Resonance')}</span>
                </div>
              </li>
            </ul>

            <div className="ois-rexon-actions">
              <a
                href={OIS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="cta-luxury"
              >
                <span>{t('Site ophtalmic-ois.com', 'Visit ophtalmic-ois.com')}</span>
                <span className="cta-arrow" aria-hidden="true">↗</span>
              </a>
              <button
                type="button"
                className="btn-lux btn-lux-ghost-light"
                onClick={() => onNavigateTo('/sante')}
              >
                {t('Ophtalmic Santé →', 'Ophtalmic Santé →')}
              </button>
            </div>
          </div>

          <div className="ois-rexon-visual">
            <div className="ois-rexon-frame">
              <video
                src="/videos/rexon-eye.mp4"
                poster="/images/ois/rexon-eye-poster.webp"
                autoPlay
                muted
                loop
                playsInline
                preload="metadata"
                aria-label={t(
                  'Démonstration du dispositif RexonEye® pour le traitement de la sécheresse oculaire',
                  'Demonstration of the RexonEye® device for dry eye treatment'
                )}
              />
            </div>
            <p className="ois-rexon-caption">
              {t(
                'Dispositif médical CE · Traitement de la sécheresse oculaire par Résonance Moléculaire Quantique',
                'CE Medical Device · Dry eye treatment powered by Quantum Molecular Resonance'
              )}
            </p>
          </div>
        </div>
      </section>

      {/* ── SECTION 3: 3 VISUAL ACCOMPANIMENT PILLARS ── */}
      <section className="section-ivory ois-pillars-band" data-header-theme="light">
        <div className="shell">
          <div className="ois-pillars-head">
            <div className="eyebrow eyebrow--light">
              <span className="eyebrow-rule" />
              {t('Services & Engagements OIS', 'OIS Services & Commitments')}
            </div>
            <h2 className="cartier-serif-editorial sol-heading">
              {t('Un partenaire présent ', 'A dedicated partner ')}<em>{t('à chaque étape.', 'at every stage.')}</em>
            </h2>
          </div>

          <div className="ois-pillars-grid">
            {oisPillars.map((item) => (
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
                    {t('Voir sur ophtalmic-ois.com', 'View on ophtalmic-ois.com')} <span aria-hidden="true">↗</span>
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
              {t(
                'Service OIS · 01 49 90 74 83 · support-ois@ophtalmic.fr',
                'OIS Service · 01 49 90 74 83 · support-ois@ophtalmic.fr'
              )}
            </div>
            <h2 className="cartier-serif-editorial dynami-p-heading">
              {t('Équiper votre cabinet ou ', 'Equip your practice or ')}<em>{t('magasin d’optique.', 'optical store.')}</em>
            </h2>
          </div>
          <div className="faq-help-actions">
            <a
              href={OIS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="cta-luxury cta-luxury--dark"
            >
              <span>{t('Visiter ophtalmic-ois.com', 'Visit ophtalmic-ois.com')}</span>
              <span className="cta-arrow" aria-hidden="true">↗</span>
            </a>
            <button
              type="button"
              className="btn-lux btn-lux-ghost-dark"
              onClick={() => onNavigateTo('/contact')}
            >
              {t('Contacter l’équipe →', 'Contact the team →')}
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
