import { useEffect, useState } from 'react';

interface InnovationPageProps {
  onNavigateTo: (selector: string) => void;
  onOpenOphtalbox: () => void;
}

const INNOVATION_DOMAINS = [
  {
    number: '01',
    title: 'Lentilles de contact',
    text: 'Développer de nouveaux matériaux et technologies pour améliorer durablement le confort visuel.',
    image: '/images/innovation/contact-lenses.jpg',
    href: '/lentilles-de-contact',
    external: false,
  },
  {
    number: '02',
    title: 'Verres ophtalmiques',
    text: 'Explorer de nouvelles solutions optiques et façonner les matériaux de demain.',
    image: '/images/innovation/ophthalmic-lenses.png',
    href: '/verres-et-montures',
    external: false,
  },
  {
    number: '03',
    title: 'Santé oculaire',
    text: 'Concevoir des solutions pour préserver la santé de vos yeux au quotidien, freiner la myopie et lutter contre la sécheresse oculaire.',
    image: '/images/innovation/ocular-health.png',
    href: '/sante',
    external: false,
  },
];

const ECO_PILLARS = [
  {
    num: '01',
    title: 'Produire autrement',
    text: 'De manière écoresponsable.',
  },
  {
    num: '02',
    title: 'Réduire',
    text: 'L’empreinte de nos procédés.',
  },
  {
    num: '03',
    title: 'Recycler',
    text: 'Donner une seconde vie utile.',
  },
];

const CONTROL_STEPS = [
  { num: '01', title: 'Analyser', text: 'Produits existants' },
  { num: '02', title: 'Évaluer', text: 'Conformité aux normes' },
  { num: '03', title: 'Vérifier', text: 'Efficacité & sécurité' },
  { num: '04', title: 'Optimiser', text: 'Performance' },
];

export function InnovationPage({ onNavigateTo, onOpenOphtalbox }: InnovationPageProps) {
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
              <div className="eyebrow">
                <span className="eyebrow-rule" />
                La science au service de la santé visuelle
              </div>

              <h1 className="cartier-serif-display inno-hero-title">
                Ophtalmic R&amp;D
                <br />
                <em>Une vision d’avenir.</em>
              </h1>

              <p className="inno-hero-lead">
                Au cœur du <strong>Technopole Bordeaux Montesquieu</strong>, notre équipe de
                scientifiques français passionnés imagine, développe et façonne chaque jour les
                solutions visuelles de demain.
              </p>

              <div className="inno-hero-actions">
                <button
                  type="button"
                  className="cta-luxury"
                  onClick={() => scrollToSection('inno-mission')}
                >
                  <span>Découvrir notre expertise</span>
                  <span className="cta-arrow" aria-hidden="true">↓</span>
                </button>
                <button
                  type="button"
                  className="news-action-ghost"
                  onClick={() => setVideoOpen(true)}
                >
                  <span>La R&amp;D en vidéo</span>
                  <span aria-hidden="true">▶</span>
                </button>
              </div>
            </div>

            {/* Interactive Video Preview Card */}
            <button
              type="button"
              className="inno-hero-videocard"
              onClick={() => setVideoOpen(true)}
              aria-label="Découvrir nos laboratoires Ophtalmic R&D en vidéo"
            >
              <img
                src="/images/innovation/romain-jagu.png"
                alt="Laboratoire Ophtalmic R&D — Technopole Bordeaux Montesquieu"
              />
              <div className="inno-hero-videocard-scrim" />
              <span className="inno-play-ring" aria-hidden="true">
                <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor">
                  <path d="M8 5.5v13l11-6.5-11-6.5z" />
                </svg>
              </span>
              <div className="inno-hero-videocard-meta">
                <span className="inno-vc-kicker">Film laboratoire · Bordeaux</span>
                <strong className="inno-vc-title">Entrez au cœur d’Ophtalmic R&amp;D</strong>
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
              01 · Notre mission
            </div>
            <h2 className="cartier-serif-editorial inno-heading">
              Inventer aujourd’hui la vision <em>du futur.</em>
            </h2>
            <p className="inno-lead">
              En conjuguant expertise scientifique et exploration technologique, l’équipe Ophtalmic
              R&amp;D conçoit et développe des innovations performantes, fiables et sécurisées,
              pensées pour répondre aux besoins concrets des professionnels de la vue et des
              porteurs.
            </p>

            <div className="inno-mission-pillars">
              <div className="inno-mission-pillar">
                <span className="inno-mp-num">01</span>
                <strong>Lentilles de contact</strong>
              </div>
              <div className="inno-mission-pillar">
                <span className="inno-mp-num">02</span>
                <strong>Verres ophtalmiques</strong>
              </div>
              <div className="inno-mission-pillar">
                <span className="inno-mp-num">03</span>
                <strong>Santé oculaire</strong>
              </div>
            </div>
          </div>

          <figure className="inno-figure">
            <div className="inno-figure-frame">
              <img
                src="/images/innovation/scientist.jpg"
                alt="Scientifique utilisant un microscope au Laboratoire Ophtalmic R&D"
                loading="lazy"
              />
            </div>
            <figcaption className="inno-figcaption">
              <strong>Laboratoire Ophtalmic R&amp;D</strong>
              <span>Technopole Bordeaux Montesquieu · Université de Bordeaux</span>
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
              02 · Nos domaines d’innovation
            </div>
            <div className="inno-section-head-row">
              <h2 className="cartier-serif-editorial inno-heading">
                Explorer. Concevoir. <em>Innover.</em>
              </h2>
              <p className="inno-section-sub">
                Trois champs d’expertise, une même exigence : améliorer durablement la vision.
              </p>
            </div>
          </div>

          <div className="inno-domains-grid">
            {INNOVATION_DOMAINS.map((domain) => (
              <article key={domain.number} className="inno-domain-card">
                <div className="inno-domain-media">
                  <img src={domain.image} alt={domain.title} loading="lazy" />
                </div>
                <div className="inno-domain-body">
                  <h3>{domain.title}</h3>
                  <p>{domain.text}</p>
                  {domain.external ? (
                    <a
                      href={domain.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inno-domain-link"
                    >
                      <span>En savoir plus</span>
                      <span aria-hidden="true">↗</span>
                    </a>
                  ) : (
                    <button
                      type="button"
                      className="inno-domain-link"
                      onClick={() => onNavigateTo(domain.href)}
                    >
                      <span>En savoir plus</span>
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
              <span className="inno-ft-kicker">Innovation phare · SILMO d’Or 2026</span>
              <strong>Ophtalmic Dynami OSM</strong>
              <span className="inno-ft-meta">Mesure VR 3D &amp; surfaçage Freeform personnalisé →</span>
            </button>

            <button
              type="button"
              className="inno-flagship-tile"
              onClick={() => onNavigateTo('#savoir-faire')}
            >
              <span className="inno-ft-kicker">Origine France Garantie · AFNOR 83956</span>
              <strong>Laboratoire de Villepinte</strong>
              <span className="inno-ft-meta">Unité de surfaçage numérique de haute précision →</span>
            </button>

            <button
              type="button"
              className="inno-flagship-tile"
              onClick={onOpenOphtalbox}
            >
              <span className="inno-ft-kicker">Écosystème connecté</span>
              <strong>Ophtalbox</strong>
              <span className="inno-ft-meta">Meuble intelligent de lentilles d’essai en cabinet →</span>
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
              alt="Verres ophtalmiques cristallins et polymères recyclés — Ophtalmic R&D"
              loading="lazy"
            />
          </div>

          <div className="inno-copy">
            <div className="eyebrow eyebrow--light">
              <span className="eyebrow-rule" />
              03 · Une innovation responsable
            </div>
            <h2 className="cartier-serif-editorial inno-heading">
              Réinventer la production et le recyclage <em>en optique.</em>
            </h2>
            <p className="inno-lead">
              Notre mission de recherche va au-delà de la performance : Ophtalmic R&amp;D vise à
              développer des procédés de fabrication plus responsables dans le secteur de l’optique
              et à donner une seconde vie aux matériaux et déchets issus de cette filière.
            </p>

            <div className="inno-eco-grid">
              {ECO_PILLARS.map((pillar) => (
                <div key={pillar.num} className="inno-eco-card">
                  <span className="inno-eco-num">{pillar.num}</span>
                  <h3>{pillar.title}</h3>
                  <p>{pillar.text}</p>
                </div>
              ))}
            </div>

            <div className="inno-circular-strip" aria-label="Boucle d'économie circulaire">
              <span>Recherche</span>
              <span className="inno-circ-sep" aria-hidden="true">→</span>
              <span>Économie circulaire</span>
              <span className="inno-circ-sep" aria-hidden="true">→</span>
              <span>Ressources</span>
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
              04 · Contrôler, analyser et optimiser
            </div>
            <h2 className="cartier-serif-editorial inno-heading">
              Une matériovigilance continue
              <br />
              pour des <em>produits sûrs.</em>
            </h2>
            <p className="inno-lead" style={{ maxWidth: '72ch' }}>
              Notre équipe de scientifiques assure la surveillance des produits et dispositifs
              médicaux élaborés par Ophtalmic Compagnie. Cette démarche permet d’identifier,
              d’évaluer et de suivre tout incident éventuel, tout en contribuant à l’amélioration
              continue de leur sécurité et de leur fiabilité.
            </p>
          </div>

          <div className="inno-process-grid">
            {CONTROL_STEPS.map((step) => (
              <article key={step.num} className="inno-process-card">
                <span className="inno-process-num">{step.num}</span>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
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
              05 · La R&amp;D en vidéo
            </div>
            <h2 className="cartier-serif-editorial inno-heading inno-heading--light">
              Entrez au cœur <em>d’Ophtalmic R&amp;D.</em>
            </h2>
            <p className="inno-video-lead">
              Découvrez notre laboratoire R&amp;D, nos équipes scientifiques ainsi que les
              technologies mobilisées pour concevoir les innovations visuelles de demain.
            </p>
          </div>

          <button
            type="button"
            className="inno-large-play"
            onClick={() => setVideoOpen(true)}
            aria-label="Lancer la vidéo Ophtalmic R&D"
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
              06 · Envie d’échanger ?
            </div>
            <h2 className="cartier-serif-editorial inno-heading">
              Ensemble, façonnons l’avenir <em>de la vision.</em>
            </h2>
          </div>

          <div className="inno-contact-right">
            <p className="inno-lead" style={{ marginTop: 0 }}>
              Une question, un projet, une collaboration scientifique ?
            </p>
            <div className="inno-contact-actions">
              <button
                type="button"
                className="cta-luxury cta-luxury--dark"
                onClick={() => onNavigateTo('/contact')}
              >
                <span>Nous contacter</span>
                <span className="cta-arrow" aria-hidden="true">→</span>
              </button>
              <button
                type="button"
                className="btn-lux btn-lux-ghost-dark"
                onClick={() => onNavigateTo('/verres-et-montures/dynami-osm')}
              >
                Découvrir Dynami OSM →
              </button>
              <button
                type="button"
                className="btn-lux btn-lux-ghost-dark"
                onClick={() => onNavigateTo('/recrutement')}
              >
                Rejoindre nos équipes →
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
          aria-label="Vidéo Ophtalmic R&D"
          onClick={() => setVideoOpen(false)}
        >
          <div className="inno-modal-dialog" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="inno-modal-close"
              onClick={() => setVideoOpen(false)}
              aria-label="Fermer la vidéo"
            >
              ×
            </button>
            <iframe
              src="https://www.youtube.com/embed/BbOd6tobMvo?autoplay=1&rel=0"
              title="Ophtalmic R&D — Entrez au cœur de notre laboratoire"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
            />
          </div>
        </div>
      )}
    </div>
  );
}
