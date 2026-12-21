import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { getServicesData } from '../data/services';
import { useLocale } from '../i18n/LocaleContext';

gsap.registerPlugin(ScrollTrigger);

interface ServicesPageProps {
  onOpenOphtalbox: () => void;
  onNavigateTo: (selector: string) => void;
}

export function ServicesPage({ onOpenOphtalbox: _onOpenOphtalbox, onNavigateTo }: ServicesPageProps) {
  const { locale, isEn, t } = useLocale();
  const { metrics, orderToDeliverySteps, distributionExpertiseCards } = getServicesData(locale);
  const heroRef = useRef<HTMLElement>(null);
  const pageRef = useRef<HTMLDivElement>(null);
  // Scroll parallax & subtle reveals
  useEffect(() => {
    const root = pageRef.current;
    if (!root) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      const heroImg = root.querySelector<HTMLElement>('.hist-hero-bg-img');
      if (heroImg && heroRef.current) {
        gsap.fromTo(
          heroImg,
          { scale: 1.05, yPercent: -2 },
          {
            scale: 1.15,
            yPercent: 7,
            ease: 'none',
            scrollTrigger: {
              trigger: heroRef.current,
              start: 'top top',
              end: 'bottom top',
              scrub: 0.7,
            },
          }
        );
      }

      gsap.utils.toArray<HTMLElement>('.srv-reveal').forEach((el) => {
        gsap.fromTo(
          el,
          { y: 26, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.85,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 90%',
              once: true,
            },
          }
        );
      });
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={pageRef} className="srv-page">
      {/* ── MONUMENTAL OPENING HERO ───────────────────────────────────────── */}
      <header ref={heroRef} className="section-dark hist-hero" data-header-theme="dark">
        <div className="hist-hero-media" aria-hidden="true">
          <img
            src="/images/master/services-hero.webp"
            alt={t(
              'Ophtalmic Services — Plate-forme de distribution multimarques',
              'Ophtalmic Services — Multi-brand distribution platform'
            )}
            className="hist-hero-bg-img srv-hero-bg-img"
            loading="eager"
            decoding="async"
          />
          <div className="srv-hero-scrim" />
        </div>

        <div className="shell hist-hero-content">
          <div className="hist-hero-bottom">
            <div className="hist-hero-titles">
              <p className="lens-hero-kicker">
                {t(
                  'Ophtalmic Services · Distribution multimarques',
                  'Ophtalmic Services · Multi-brand distribution'
                )}
              </p>
              <h1 className="display-hero hist-hero-h1">
                {isEn ? (
                  <>
                    BESPOKE
                    <br />
                    FLUIDITY.
                  </>
                ) : (
                  <>
                    LA FLUIDITÉ
                    <br />
                    SUR MESURE.
                  </>
                )}
              </h1>
              <p className="hist-hero-lead">
                {t(
                  'Ophtalmic Services s’est imposé comme la 1ʳᵉ plate-forme de distribution multimarques de lentilles de contact en France — au service de tous les opticiens.',
                  'Ophtalmic Services has established itself as France’s leading multi-brand contact lens distribution platform — serving every optician nationwide.'
                )}
              </p>
            </div>
          </div>
        </div>
      </header>

      {/* ── OFFICIAL STATEMENT & 6-CARD SYMMETRICAL METRICS BENTO ────────── */}
      <section
        className="section-ivory srv-intro-section"
        data-header-theme="light"
        aria-labelledby="srv-intro-heading"
      >
        <div className="shell">
          <div className="srv-intro-grid">
            <div>
              <p className="eyebrow eyebrow--light" style={{ marginBottom: '1.25rem' }}>
                <span className="eyebrow-rule" />
                {t(
                  'Distribution multimarques de lentilles & produits',
                  'Multi-brand lens & optical care distribution'
                )}
              </p>
              <h2 id="srv-intro-heading" className="srv-section-title">
                {isEn ? (
                  <>
                    Human support, <em>at every step.</em>
                  </>
                ) : (
                  <>
                    Un accompagnement humain, <em>à chaque étape.</em>
                  </>
                )}
              </h2>
            </div>

            <div className="srv-intro-copy">
              <p>
                {t(
                  'Ophtalmic Services s’est imposé comme la 1ʳᵉ plate-forme de distribution multimarques de lentilles de contact en France. Acteur historique, Ophtalmic Services a révolutionné les codes de ce marché en apportant de la fluidité dans la distribution des produits et des services à tous les opticiens français.',
                  'Ophtalmic Services has established itself as France’s #1 multi-brand contact lens distribution platform. A pioneering force in the industry, Ophtalmic Services has redefined market standards by bringing seamless fluidity to product and service distribution for all French opticians.'
                )}
              </p>
              <p>
                {t(
                  'De la distribution aux métiers de la vision, Ophtalmic Services renforce aujourd’hui son expertise auprès de ses clients et partenaires à travers un accompagnement renouvelé, du conseil et du service tout au long du process de distribution des produits.',
                  'From distribution to eyecare professions, Ophtalmic Services continues to deepen its expertise alongside its clients and partners through renewed support, tailored advice, and dedicated service throughout the entire distribution chain.'
                )}
              </p>
            </div>
          </div>

          {/* Symmetrical 6-tile Architectural Bento (2 rows of 3) */}
          <div className="srv-metrics-grid">
            {metrics.map((m, idx) => (
              <div
                key={idx}
                className={`hist-figure-card srv-metric-card ${idx === 0 ? 'hist-figure-card--featured' : ''}`}
              >
                <span className="hist-figure-val">{m.value}</span>
                <span className="hist-figure-label">{m.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── PILLAR 01: ORDER TO DELIVERY (DARK ARCHITECTURAL CHAPTER) ─────── */}
      <section
        className="section-dark srv-chapter-dark"
        data-header-theme="dark"
        aria-labelledby="srv-p1-heading"
      >
        <div className="shell srv-chapter-grid">
          <div className="srv-chapter-sticky-col">
            <div className="srv-chapter-sticky">
              <p className="eyebrow">
                <span className="eyebrow-rule" />
                {t(
                  '01 · Logistique & service client',
                  '01 · Logistics & client service'
                )}
              </p>
              <h2 id="srv-p1-heading" className="srv-chapter-title">
                {isEn ? (
                  <>
                    From order to delivery, <em>without compromise.</em>
                  </>
                ) : (
                  <>
                    De la commande à la livraison, <em>sans compromis.</em>
                  </>
                )}
              </h2>
              <p className="srv-chapter-lead">
                {t(
                  'Une chaîne logistique et relationnelle conçue pour répondre en temps réel aux exigences quotidiennes de votre magasin d’optique.',
                  'A logistics and client-service chain engineered to meet the daily demands of your optical practice in real time.'
                )}
              </p>

              <div className="srv-chapter-visual">
                <video
                  src="/videos/distri.mp4"
                  poster="/images/master/services-logistics.webp"
                  autoPlay
                  muted
                  loop
                  playsInline
                  preload="metadata"
                  aria-label={t(
                    'Chaîne automatisée de préparation et distribution Ophtalmic Services',
                    'Automated order fulfillment and distribution line at Ophtalmic Services'
                  )}
                />
              </div>
            </div>
          </div>

          <div className="srv-steps-col">
            {orderToDeliverySteps.map((step) => (
              <article key={step.index} className="srv-step-card srv-reveal">
                <div className="srv-step-top">
                  <h3 className="srv-step-title">{step.title}</h3>
                  <span className="srv-step-badge">{step.badge}</span>
                </div>
                <p className="srv-step-desc">{step.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ── PILLAR 02: DISTRIBUTION EXPERTISE & EDI (STUDIO WHITE CHAPTER) ── */}
      <section
        className="section-white srv-expertise-section"
        data-header-theme="light"
        aria-labelledby="srv-p2-heading"
      >
        <div className="shell">
          <div className="srv-expertise-head">
            <div>
              <p className="eyebrow eyebrow--light" style={{ marginBottom: '1.25rem' }}>
                <span className="eyebrow-rule" />
                {t(
                  '02 · Notre expertise de la distribution',
                  '02 · Our distribution expertise'
                )}
              </p>
              <h2 id="srv-p2-heading" className="srv-section-title">
                {isEn ? (
                  <>
                    Continuous, <em>personalized</em> assistance.
                  </>
                ) : (
                  <>
                    Une assistance permanente et <em>personnalisée.</em>
                  </>
                )}
              </h2>
            </div>

            <p className="srv-expertise-quote">
              {t(
                '« Le référencement d’Ophtalmic Services par la plupart des enseignes et centrales est une preuve de la confiance qu’elles nous témoignent. »',
                '“Ophtalmic Services’ listing by most major optical chains and buying groups stands as proof of the trust they place in us.”'
              )}
            </p>
          </div>

          <div className="srv-expertise-layout">
            <figure className="srv-expertise-visual srv-reveal">
              <img
                src="/images/master/services-expertise-optician.webp"
                alt={t(
                  'Accompagnement personnalisé des opticiens partenaires Ophtalmic Services',
                  'Personalized support for Ophtalmic Services partner opticians'
                )}
                loading="lazy"
                decoding="async"
              />
              <figcaption className="srv-expertise-visual-cap">
                <span>Ophtalmic Services</span>
                <strong>
                  {t(
                    '12 000 opticiens accompagnés en France',
                    '12,000 opticians supported across France'
                  )}
                </strong>
              </figcaption>
              <div className="srv-expertise-visual-cta">
                <button
                  type="button"
                  className="cta-luxury srv-expertise-partner-btn"
                  onClick={() => onNavigateTo('/opticiens-partenaires')}
                >
                  <span>
                    {t(
                      'Consulter les opticiens partenaires',
                      'Browse partner opticians'
                    )}
                  </span>
                  <span className="cta-arrow" aria-hidden="true">→</span>
                </button>
              </div>
            </figure>

            <div className="srv-expertise-grid">
              {distributionExpertiseCards.map((card) => (
                <article key={card.index} className="srv-exp-card srv-reveal">
                  <div className="srv-exp-top">
                    <span className="srv-exp-badge">{card.badge}</span>
                  </div>
                  <h3 className="srv-exp-title">{card.title}</h3>
                  <p className="srv-exp-desc">{card.description}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── DIGITAL PORTALS & PRO ECOSYSTEM BAND ──────────────────────────── */}
      <section
        data-header-theme="light"
        className="section-ivory lens-pro-band"
        aria-label={t(
          'Portails et outils professionnels Ophtalmic',
          'Ophtalmic professional portals and tools'
        )}
      >
        <div className="shell lens-pro-grid">
          <a
            href="https://www.ophtalmic-espace.fr/EspaceClient/"
            target="_blank"
            rel="noopener noreferrer"
            className="lens-pro-card"
          >
            <span className="eyebrow eyebrow--light">
              {t('01 · Commandes 24/7', '01 · 24/7 Ordering')}
            </span>
            <h3 className="lens-pro-title lens-pro-title--logo">
              <img
                src="/images/brand/espace-logo.png"
                alt="e·SPACE by Ophtalmic"
                className="lens-pro-logo lens-pro-logo--espace"
              />
            </h3>
            <p className="lens-pro-desc">
              {t(
                'Passez vos commandes multimarques en temps réel, suivez vos expéditions et gérez vos retours et avoirs en ligne.',
                'Place multi-brand orders in real time, track shipments, and manage returns and credit notes online.'
              )}
            </p>
            <span className="lens-pro-cta">{t('Accéder au portail ↗', 'Access the portal ↗')}</span>
          </a>

          <a
            href="https://www.ophtalweb.fr"
            target="_blank"
            rel="noopener noreferrer"
            className="lens-pro-card"
          >
            <span className="eyebrow eyebrow--light">
              {t('02 · Adaptation & Essais', '02 · Fitting & Trials')}
            </span>
            <h3 className="lens-pro-title lens-pro-title--logo">
              <img
                src="/images/brand/ophtalweb-logo.png"
                alt="Ophtalweb Contactologie"
                className="lens-pro-logo lens-pro-logo--espace"
              />
            </h3>
            <p className="lens-pro-desc">
              {t(
                'Outils d’aide à l’adaptation contactologique et commande de lentilles d’essai pour les professionnels de la vue.',
                'Contact lens fitting assistance tools and trial lens ordering for eyecare professionals.'
              )}
            </p>
            <span className="lens-pro-cta">{t('Ouvrir OPHTALWEB ↗', 'Open OPHTALWEB ↗')}</span>
          </a>

          <a
            href="https://databox.ophtalmic-compagnie.fr/"
            target="_blank"
            rel="noopener noreferrer"
            className="lens-pro-card"
          >
            <span className="eyebrow eyebrow--light">
              {t('03 · Calculateur', '03 · Fitting calculator')}
            </span>
            <h3 className="lens-pro-title lens-pro-title--logo">
              <img
                src="/images/brand/databox-logo.png?v=2"
                alt="dataBOX"
                className="lens-pro-logo"
              />
            </h3>
            <p className="lens-pro-desc">
              {t(
                'Le puissant calculateur mis à disposition des professionnels de la vue pour simplifier l’adaptation et la commande de lentilles de contact.',
                'The powerful calculator made available to eye care professionals to simplify contact lens fitting and ordering.'
              )}
            </p>
            <span className="lens-pro-cta">
              {t('Ouvrir DATABOX ↗', 'Open DATABOX ↗')}
            </span>
          </a>
        </div>

        <div className="shell srv-bottom-nav">
          <button
            type="button"
            className="link-editorial"
            onClick={() => onNavigateTo('/lentilles-de-contact')}
          >
            <span>{t('Explorer les Lentilles de contact', 'Explore Contact Lenses')}</span>
            <span className="arrow-icon" aria-hidden="true">→</span>
          </button>
          <button
            type="button"
            className="link-editorial"
            onClick={() => onNavigateTo('/verres-et-montures')}
          >
            <span>{t('Explorer les Verres & Montures', 'Explore Lenses & Frames')}</span>
            <span className="arrow-icon" aria-hidden="true">→</span>
          </button>
        </div>
      </section>
    </div>
  );
}
