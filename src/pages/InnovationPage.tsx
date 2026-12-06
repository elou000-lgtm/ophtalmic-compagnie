import { useEffect, useState } from 'react';
import { useLocale } from '../i18n/LocaleContext';

interface InnovationPageProps {
  onNavigateTo: (selector: string) => void;
  onOpenOphtalbox: () => void;
}

const INNOVATION_DOMAINS = [
  {
    number: '01',
    title: 'Lentilles de contact',
    titleEn: 'Contact Lenses',
    text: 'Développer de nouveaux matériaux et technologies pour améliorer durablement le confort visuel.',
    textEn: 'Developing next-generation materials and technologies to sustainably elevate visual comfort.',
    image: '/images/innovation/contact-lenses.jpg',
    href: '/lentilles-de-contact',
    external: false,
  },
  {
    number: '02',
    title: 'Verres ophtalmiques',
    titleEn: 'Ophthalmic Lenses',
    text: 'Explorer de nouvelles solutions optiques et façonner les matériaux de demain.',
    textEn: 'Exploring pioneering optical solutions and engineering the lens materials of tomorrow.',
    image: '/images/innovation/ophthalmic-lenses.png',
    href: '/verres-et-montures',
    external: false,
  },
  {
    number: '03',
    title: 'Santé oculaire',
    titleEn: 'Ocular Health',
    text: 'Concevoir des solutions pour préserver la santé de vos yeux au quotidien, freiner la myopie et lutter contre la sécheresse oculaire.',
    textEn: 'Formulating solutions to safeguard daily ocular health, manage myopia progression and combat dry eye.',
    image: '/images/innovation/ocular-health.png',
    href: '/sante',
    external: false,
  },
];

const ECO_PILLARS = [
  {
    num: '01',
    title: 'Produire autrement',
    titleEn: 'Produce Differently',
    text: 'De manière écoresponsable.',
    textEn: 'Through eco-responsible manufacturing.',
  },
  {
    num: '02',
    title: 'Réduire',
    titleEn: 'Reduce',
    text: 'L’empreinte de nos procédés.',
    textEn: 'The environmental footprint of our processes.',
  },
  {
    num: '03',
    title: 'Recycler',
    titleEn: 'Recycle',
    text: 'Donner une seconde vie utile.',
    textEn: 'Giving optical materials a purposeful second life.',
  },
];

const CONTROL_STEPS = [
  { num: '01', title: 'Analyser', titleEn: 'Analyse', text: 'Produits existants', textEn: 'Existing products' },
  { num: '02', title: 'Évaluer', titleEn: 'Assess', text: 'Conformité aux normes', textEn: 'Regulatory compliance' },
  { num: '03', title: 'Vérifier', titleEn: 'Verify', text: 'Efficacité & sécurité', textEn: 'Efficacy & safety' },
  { num: '04', title: 'Optimiser', titleEn: 'Optimise', text: 'Performance', textEn: 'Optical performance' },
];

export function InnovationPage({ onNavigateTo, onOpenOphtalbox }: InnovationPageProps) {
  const { t, isEn } = useLocale();
  const [videoOpen, setVideoOpen] = useState(false);

  useEffect(() => {
    if (!videoOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setVideoOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [videoOpen]);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="inno-page">
      {/* ── SECTION 1: CINEMATIC R&D HERO ── */}
      <header className="section-dark inno-hero" data-header-theme="dark">
        <div className="inno-hero-media" aria-hidden="true">
          <img src="/images/innovation/lab-hero.jpg" alt="" />
          <div className="inno-hero-scrim" />
        </div>

        <div className="shell inno-hero-inner">
          <div className="inno-hero-grid">
            <div className="inno-hero-copy">
              <h1 className="cartier-serif-display inno-hero-title">
                Ophtalmic R&amp;D
                <br />
                <em>{t('Une vision d’avenir.', 'A Vision of the Future.')}</em>
              </h1>

              <p className="inno-hero-lead">
                {isEn ? (
                  <>
                    At the heart of the <strong>Technopole Bordeaux Montesquieu</strong>, our
                    dedicated team of French scientists imagines, engineers and shapes tomorrow’s
                    visual solutions every day.
                  </>
                ) : (
                  <>
                    Au cœur du <strong>Technopole Bordeaux Montesquieu</strong>, notre équipe de
                    scientifiques français passionnés imagine, développe et façonne chaque jour les
                    solutions visuelles de demain.
                  </>
                )}
              </p>

              <div className="inno-hero-actions">
                <button
                  type="button"
                  className="cta-luxury"
                  onClick={() => scrollToSection('inno-mission')}
                >
                  <span>{t('Découvrir notre expertise', 'Discover Our Expertise')}</span>
                  <span className="cta-arrow" aria-hidden="true">↓</span>
                </button>
                <button
                  type="button"
                  className="news-action-ghost"
                  onClick={() => setVideoOpen(true)}
                >
                  <span>{t('La R&D en vidéo', 'Watch the R&D Film')}</span>
                  <span aria-hidden="true">▶</span>
                </button>
              </div>
            </div>

            {/* Interactive Video Preview Card */}
            <button
              type="button"
              className="inno-hero-videocard"
              onClick={() => setVideoOpen(true)}
              aria-label={t(
                'Découvrir nos laboratoires Ophtalmic R&D en vidéo',
                'Discover our Ophtalmic R&D laboratories on video'
              )}
            >
              <img
                src="/images/innovation/romain-jagu.png"
                alt={t(
                  'Laboratoire Ophtalmic R&D — Technopole Bordeaux Montesquieu',
                  'Ophtalmic R&D Laboratory — Technopole Bordeaux Montesquieu'
                )}
              />
              <div className="inno-hero-videocard-scrim" />
              <span className="inno-play-ring" aria-hidden="true">
                <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor">
                  <path d="M8 5.5v13l11-6.5-11-6.5z" />
                </svg>
              </span>
              <div className="inno-hero-videocard-meta">
                <span className="inno-vc-kicker">{t('Film laboratoire · Bordeaux', 'Laboratory Film · Bordeaux')}</span>
                <strong className="inno-vc-title">
                  {t('Entrez au cœur d’Ophtalmic R&D', 'Step Inside Ophtalmic R&D')}
                </strong>
              </div>
            </button>
          </div>
        </div>
      </header>

      {/* ── SECTION 2: NOTRE MISSION ── */}
      <section id="inno-mission" className="section-white inno-band" data-header-theme="light">
        <div className="shell inno-split">
          <div className="inno-copy">
            <div className="eyebrow eyebrow--light">
              <span className="eyebrow-rule" />
              {t('01 · Notre mission', '01 · Our Mission')}
            </div>
            <h2 className="cartier-serif-editorial inno-heading">
              {t('Inventer aujourd’hui la vision ', 'Inventing Today the Vision ')}
              <em>{t('du futur.', 'of Tomorrow.')}</em>
            </h2>
            <p className="inno-lead">
              {t(
                'En conjuguant expertise scientifique et exploration technologique, l’équipe Ophtalmic R&D conçoit et développe des innovations performantes, fiables et sécurisées, pensées pour répondre aux besoins concrets des professionnels de la vue et des porteurs.',
                'Uniting scientific rigour with technological exploration, the Ophtalmic R&D team designs and develops high-performance, reliable and safe innovations tailored to the real-world needs of eye care professionals and wearers.'
              )}
            </p>

            <div className="inno-mission-pillars">
              <div className="inno-mission-pillar">
                <span className="inno-mp-num">01</span>
                <strong>{t('Lentilles de contact', 'Contact Lenses')}</strong>
              </div>
              <div className="inno-mission-pillar">
                <span className="inno-mp-num">02</span>
                <strong>{t('Verres ophtalmiques', 'Ophthalmic Lenses')}</strong>
              </div>
              <div className="inno-mission-pillar">
                <span className="inno-mp-num">03</span>
                <strong>{t('Santé oculaire', 'Ocular Health')}</strong>
              </div>
            </div>
          </div>

          <figure className="inno-figure">
            <div className="inno-figure-frame">
              <img
                src="/images/innovation/scientist.jpg"
                alt={t(
                  'Scientifique utilisant un microscope au Laboratoire Ophtalmic R&D',
                  'Scientist working with a microscope at the Ophtalmic R&D Laboratory'
                )}
                loading="lazy"
              />
            </div>
            <figcaption className="inno-figcaption">
              <strong>{t('Laboratoire Ophtalmic R&D', 'Ophtalmic R&D Laboratory')}</strong>
              <span>
                {t(
                  'Technopole Bordeaux Montesquieu · Université de Bordeaux',
                  'Technopole Bordeaux Montesquieu · University of Bordeaux'
                )}
              </span>
            </figcaption>
          </figure>
        </div>
      </section>

      {/* ── SECTION 3: NOS DOMAINES D'INNOVATION ── */}
      <section id="inno-domaines" className="section-ivory inno-band" data-header-theme="light">
        <div className="shell">
          <div className="inno-section-head">
            <div className="eyebrow eyebrow--light">
              <span className="eyebrow-rule" />
              {t('02 · Nos domaines d’innovation', '02 · Our Fields of Innovation')}
            </div>
            <div className="inno-section-head-row">
              <h2 className="cartier-serif-editorial inno-heading">
                {t('Explorer. Concevoir. ', 'Explore. Engineer. ')}
                <em>{t('Innover.', 'Innovate.')}</em>
              </h2>
              <p className="inno-section-sub">
                {t(
                  'Trois champs d’expertise, une même exigence : améliorer durablement la vision.',
                  'Three fields of expertise, one shared standard: sustainably advancing human vision.'
                )}
              </p>
            </div>
          </div>

          <div className="inno-domains-grid">
            {INNOVATION_DOMAINS.map((domain) => (
              <article key={domain.number} className="inno-domain-card">
                <div className="inno-domain-media">
                  <img src={domain.image} alt={t(domain.title, domain.titleEn)} loading="lazy" />
                </div>
                <div className="inno-domain-body">
                  <h3>{t(domain.title, domain.titleEn)}</h3>
                  <p>{t(domain.text, domain.textEn)}</p>
                  {domain.external ? (
                    <a
                      href={domain.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inno-domain-link"
                    >
                      <span>{t('En savoir plus', 'Learn more')}</span>
                      <span aria-hidden="true">↗</span>
                    </a>
                  ) : (
                    <button
                      type="button"
                      className="inno-domain-link"
                      onClick={() => onNavigateTo(domain.href)}
                    >
                      <span>{t('En savoir plus', 'Learn more')}</span>
                      <span aria-hidden="true">→</span>
                    </button>
                  )}
                </div>
              </article>
            ))}
          </div>

          {/* Flagship Innovations Strip connecting Dynami OSM, Laboratoire Villepinte & Ophtalbox */}
          <div className="inno-flagships-bar">
            <button
              type="button"
              className="inno-flagship-tile"
              onClick={() => onNavigateTo('/verres-et-montures/dynami-osm')}
            >
              <span className="inno-ft-kicker">
                {t('Innovation phare · SILMO d’Or 2026', 'Flagship Innovation · Silmo d’Or 2026')}
              </span>
              <strong>Ophtalmic Dynami OSM</strong>
              <span className="inno-ft-meta">
                {t(
                  'Mesure VR 3D & surfaçage Freeform personnalisé →',
                  '3D VR ocular measurement & bespoke Freeform surfacing →'
                )}
              </span>
            </button>

            <button
              type="button"
              className="inno-flagship-tile"
              onClick={() => onNavigateTo('#savoir-faire')}
            >
              <span className="inno-ft-kicker">
                {t(
                  'Origine France Garantie · AFNOR 83956',
                  'Origine France Garantie (Certified French Origin) · AFNOR 83956'
                )}
              </span>
              <strong>{t('Laboratoire de Villepinte', 'Villepinte Laboratory')}</strong>
              <span className="inno-ft-meta">
                {t(
                  'Unité de surfaçage numérique de haute précision →',
                  'High-precision digital surfacing facility →'
                )}
              </span>
            </button>

            <button
              type="button"
              className="inno-flagship-tile"
              onClick={onOpenOphtalbox}
            >
              <span className="inno-ft-kicker">
                {t('Écosystème connecté', 'Connected Ecosystem')}
              </span>
              <strong>Ophtalbox</strong>
              <span className="inno-ft-meta">
                {t(
                  'Meuble intelligent de lentilles d’essai en cabinet →',
                  'Intelligent in-practice trial contact lens cabinet →'
                )}
              </span>
            </button>
          </div>
        </div>
      </section>

      {/* ── SECTION 4: ÉCORESPONSABILITÉ & ÉCONOMIE CIRCULAIRE ── */}
      <section id="inno-eco" className="section-white inno-band" data-header-theme="light">
        <div className="shell inno-split inno-split--eco">
          <div className="inno-figure-frame inno-eco-frame">
            <img
              src="/images/innovation/optical-recycling-editorial.webp"
              alt={t(
                'Verres ophtalmiques cristallins et polymères recyclés — Ophtalmic R&D',
                'Crystal-clear ophthalmic lenses and recycled polymers — Ophtalmic R&D'
              )}
              loading="lazy"
            />
          </div>

          <div className="inno-copy">
            <div className="eyebrow eyebrow--light">
              <span className="eyebrow-rule" />
              {t('03 · Une innovation responsable', '03 · Responsible Innovation')}
            </div>
            <h2 className="cartier-serif-editorial inno-heading">
              {t('Réinventer la production et le recyclage ', 'Reinventing Manufacturing and Recycling ')}
              <em>{t('en optique.', 'in Optics.')}</em>
            </h2>
            <p className="inno-lead">
              {t(
                'Notre mission de recherche va au-delà de la performance : Ophtalmic R&D vise à développer des procédés de fabrication plus responsables dans le secteur de l’optique et à donner une seconde vie aux matériaux et déchets issus de cette filière.',
                'Our research mission extends beyond optical performance: Ophtalmic R&D develops more sustainable manufacturing processes for the optical industry and pioneers ways to give materials and waste from the sector a second life.'
              )}
            </p>

            <div className="inno-eco-grid">
              {ECO_PILLARS.map((pillar) => (
                <div key={pillar.num} className="inno-eco-card">
                  <span className="inno-eco-num">{pillar.num}</span>
                  <h3>{t(pillar.title, pillar.titleEn)}</h3>
                  <p>{t(pillar.text, pillar.textEn)}</p>
                </div>
              ))}
            </div>

            <div
              className="inno-circular-strip"
              aria-label={t('Boucle d’économie circulaire', 'Circular economy loop')}
            >
              <span>{t('Recherche', 'Research')}</span>
              <span className="inno-circ-sep" aria-hidden="true">→</span>
              <span>{t('Économie circulaire', 'Circular Economy')}</span>
              <span className="inno-circ-sep" aria-hidden="true">→</span>
              <span>{t('Ressources', 'Resources')}</span>
            </div>
          </div>
        </div>
      </section>

      {/* ── SECTION 5: MATÉRIOVIGILANCE & CONTRÔLE ── */}
      <section id="inno-controle" className="section-ivory inno-band" data-header-theme="light">
        <div className="shell">
          <div className="inno-control-head">
            <div className="eyebrow eyebrow--light">
              <span className="eyebrow-rule" />
              {t('04 · Contrôler, analyser et optimiser', '04 · Control, Analyse & Optimise')}
            </div>
            <h2 className="cartier-serif-editorial inno-heading">
              {t('Une matériovigilance continue', 'Continuous Materiovigilance')}
              <br />
              {t('pour des ', 'for ')}
              <em>{t('produits sûrs.', 'Safe, Reliable Products.')}</em>
            </h2>
            <p className="inno-lead" style={{ maxWidth: '72ch' }}>
              {t(
                'Notre équipe de scientifiques assure la surveillance des produits et dispositifs médicaux élaborés par Ophtalmic Compagnie. Cette démarche permet d’identifier, d’évaluer et de suivre tout incident éventuel, tout en contribuant à l’amélioration continue de leur sécurité et de leur fiabilité.',
                'Our scientific team oversees the post-market surveillance of all products and medical devices developed by Ophtalmic Compagnie. This rigorous materiovigilance programme identifies, assesses and tracks any potential incident while driving continuous improvements in safety and reliability.'
              )}
            </p>
          </div>

          <div className="inno-process-grid">
            {CONTROL_STEPS.map((step) => (
              <article key={step.num} className="inno-process-card">
                <span className="inno-process-num">{step.num}</span>
                <h3>{t(step.title, step.titleEn)}</h3>
                <p>{t(step.text, step.textEn)}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ── SECTION 6: LA R&D EN VIDÉO ── */}
      <section id="inno-video" className="section-dark inno-video-band" data-header-theme="dark">
        <div className="inno-video-bg" aria-hidden="true">
          <video
            src="/videos/innovation-microscope.mp4"
            poster="/images/innovation/microscope.jpg"
            autoPlay
            loop
            muted
            playsInline
          />
          <div className="inno-video-scrim" />
        </div>

        <div className="shell inno-video-inner">
          <div className="inno-video-copy">
            <div className="eyebrow">
              <span className="eyebrow-rule" />
              {t('05 · La R&D en vidéo', '05 · R&D on Film')}
            </div>
            <h2 className="cartier-serif-editorial inno-heading inno-heading--light">
              {t('Entrez au cœur ', 'Step Inside ')}
              <em>{t('d’Ophtalmic R&D.', 'Ophtalmic R&D.')}</em>
            </h2>
            <p className="inno-video-lead">
              {t(
                'Découvrez notre laboratoire R&D, nos équipes scientifiques ainsi que les technologies mobilisées pour concevoir les innovations visuelles de demain.',
                'Explore our R&D laboratory, meet our scientific teams and discover the technologies harnessed to engineer tomorrow’s visual innovations.'
              )}
            </p>
          </div>

          <button
            type="button"
            className="inno-large-play"
            onClick={() => setVideoOpen(true)}
            aria-label={t('Lancer la vidéo Ophtalmic R&D', 'Play the Ophtalmic R&D film')}
          >
            <svg viewBox="0 0 24 24" width="30" height="30" fill="currentColor" aria-hidden="true">
              <path d="M8 5.5v13l11-6.5-11-6.5z" />
            </svg>
          </button>
        </div>
      </section>

      {/* ── SECTION 7: ENVIE D'ÉCHANGER ── */}
      <section className="section-white inno-contact-band" data-header-theme="light">
        <div className="shell inno-contact-grid">
          <div>
            <div className="eyebrow eyebrow--light">
              <span className="eyebrow-rule" />
              {t('06 · Envie d’échanger ?', '06 · Start a Conversation')}
            </div>
            <h2 className="cartier-serif-editorial inno-heading">
              {t('Ensemble, façonnons l’avenir ', 'Together, Let Us Shape the Future ')}
              <em>{t('de la vision.', 'of Vision.')}</em>
            </h2>
          </div>

          <div className="inno-contact-right">
            <p className="inno-lead" style={{ marginTop: 0 }}>
              {t(
                'Une question, un projet, une collaboration scientifique ?',
                'A question, a project, or a scientific collaboration?'
              )}
            </p>
            <div className="inno-contact-actions">
              <button
                type="button"
                className="cta-luxury cta-luxury--dark"
                onClick={() => onNavigateTo('/contact')}
              >
                <span>{t('Nous contacter', 'Contact Us')}</span>
                <span className="cta-arrow" aria-hidden="true">→</span>
              </button>
              <button
                type="button"
                className="btn-lux btn-lux-ghost-dark"
                onClick={() => onNavigateTo('/verres-et-montures/dynami-osm')}
              >
                {t('Découvrir Dynami OSM →', 'Discover Dynami OSM →')}
              </button>
              <button
                type="button"
                className="btn-lux btn-lux-ghost-dark"
                onClick={() => onNavigateTo('/recrutement')}
              >
                {t('Rejoindre nos équipes →', 'Join Our Teams →')}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ── YOUTUBE MODAL ── */}
      {videoOpen && (
        <div
          className="inno-modal"
          role="dialog"
          aria-modal="true"
          aria-label={t('Vidéo Ophtalmic R&D', 'Ophtalmic R&D Film')}
          onClick={() => setVideoOpen(false)}
        >
          <div className="inno-modal-dialog" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="inno-modal-close"
              onClick={() => setVideoOpen(false)}
              aria-label={t('Fermer la vidéo', 'Close video')}
            >
              ×
            </button>
            <iframe
              src="https://www.youtube.com/embed/BbOd6tobMvo?autoplay=1&rel=0"
              title={t(
                'Ophtalmic R&D — Entrez au cœur de notre laboratoire',
                'Ophtalmic R&D — Step Inside Our Laboratory'
              )}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
            />
          </div>
        </div>
      )}
    </div>
  );
}
