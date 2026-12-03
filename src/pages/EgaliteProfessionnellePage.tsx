interface EgaliteProfessionnellePageProps {
  onNavigateTo: (selector: string) => void;
}

interface EqualityIndicator {
  num: string;
  label: string;
  score: string;
  pct: number | null;
  desc: string;
  status: 'high' | 'perfect' | 'na' | 'focus';
}

const INDICATORS: EqualityIndicator[] = [
  {
    num: '01',
    label: 'Écart de rémunération',
    score: '36 / 40',
    pct: 90,
    desc: 'Écart de rémunération entre les femmes et les hommes.',
    status: 'high',
  },
  {
    num: '02',
    label: 'Augmentations individuelles',
    score: '35 / 35',
    pct: 100,
    desc: 'Écart de taux d’augmentations individuelles entre les femmes et les hommes.',
    status: 'perfect',
  },
  {
    num: '03',
    label: 'Retour congé maternité',
    score: 'Incalculable',
    pct: null,
    desc: 'Pourcentage de salariées ayant bénéficié d’une augmentation dans l’année suivant le retour de congé de maternité.',
    status: 'na',
  },
  {
    num: '04',
    label: 'Dix plus hautes rémunérations',
    score: '0 / 10',
    pct: 0,
    desc: 'Nombre de salariés du sexe sous-représenté parmi les dix plus hautes rémunérations.',
    status: 'focus',
  },
];

export function EgaliteProfessionnellePage({ onNavigateTo }: EgaliteProfessionnellePageProps) {
  return (
    <div className="legal-page">
      {/* ── HERO ── */}
      <header className="section-dark legal-hero" data-header-theme="dark">
        <div className="shell egalite-hero-grid">
          <div className="legal-hero-inner">
            <div className="eyebrow">Index Femmes-Hommes · Année de référence 2024</div>
            <h1 className="display-hero legal-hero-title egalite-hero-title">
              ÉGALITÉ
              <br />
              PROFESSIONNELLE.
            </h1>
            <p className="legal-hero-sub">
              La note obtenue par la société <strong>OPHTALMIC COMPAGNIE</strong> au{' '}
              <strong>15 mai 2025</strong>, calculée sur l’année de référence civile{' '}
              <strong>2024</strong>, est de <strong>84 / 100</strong>.
            </p>
          </div>

          <div className="egalite-score-card" aria-label="Note globale de l'index égalité professionnelle : 84 sur 100">
            <span className="egalite-score-kicker">Index global · 2024</span>
            <div className="egalite-score-figure">
              84<span className="egalite-score-denom">/100</span>
            </div>
            <div className="egalite-score-bar" aria-hidden="true">
              <div className="egalite-score-fill" style={{ width: '84%' }} />
            </div>
            <p className="egalite-score-meta">
              Publié au 15 mai 2025 · Calculé sur 85 points calculables ramenés sur 100
            </p>
          </div>
        </div>
      </header>

      {/* ── 4-INDICATOR SCORECARD ── */}
      <section className="section-ivory legal-facts-section" data-header-theme="light">
        <div className="shell">
          <div className="egalite-section-head">
            <div className="eyebrow">Analyse détaillée de la note</div>
            <h2 className="display-section" style={{ marginTop: '0.55rem' }}>
              Les quatre indicateurs de l’index.
            </h2>
          </div>

          <div className="egalite-indicators-grid">
            {INDICATORS.map((ind) => (
              <article key={ind.num} className={`egalite-ind-card is-${ind.status}`}>
                <div className="egalite-ind-top">
                  <span className="egalite-ind-num">Indicateur {ind.num}</span>
                  <span className="egalite-ind-score">{ind.score}</span>
                </div>
                <h3 className="egalite-ind-title">{ind.label}</h3>
                <div className="egalite-ind-track" aria-hidden="true">
                  {ind.pct !== null ? (
                    <div className="egalite-ind-bar" style={{ width: `${ind.pct}%` }} />
                  ) : (
                    <div className="egalite-ind-na" />
                  )}
                </div>
                <p className="egalite-ind-desc">{ind.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ── MEASURES & PROGRESSION OBJECTIVES ── */}
      <section className="section-white legal-body-section" data-header-theme="light">
        <div className="shell legal-layout">
          <aside className="legal-sidebar">
            <div className="legal-toc">
              <div className="legal-toc-title">Synthèse &amp; objectifs</div>
              <dl className="egalite-summary-dl">
                <div>
                  <dt>Note globale</dt>
                  <dd>84 / 100</dd>
                </div>
                <div>
                  <dt>Date de calcul</dt>
                  <dd>15 mai 2025</dd>
                </div>
                <div>
                  <dt>Année de référence</dt>
                  <dd>Civile 2024</dd>
                </div>
                <div>
                  <dt>Objectif Indicateur 4</dt>
                  <dd>&gt; 4 / 10</dd>
                </div>
              </dl>
            </div>

            <div className="legal-docs-box">
              <div className="legal-toc-title">Pages associées</div>
              <ul className="legal-docs-list">
                <li>
                  <button type="button" onClick={() => onNavigateTo('/recrutement')}>
                    Recrutement &amp; carrières →
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => onNavigateTo('/mentions-legales')}>
                    Mentions légales →
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => onNavigateTo('/sunshine-act')}>
                    Transparence — Sunshine Act →
                  </button>
                </li>
              </ul>
            </div>
          </aside>

          <div className="legal-content">
            <div className="egalite-plan-intro">
              <div className="eyebrow">Plan d’action Ophtalmic Compagnie</div>
              <h2 className="display-section" style={{ marginTop: '0.55rem' }}>
                Mesures de correction et objectifs de progression.
              </h2>
            </div>

            {/* 01 */}
            <article className="legal-article">
              <div className="legal-article-head">
                <span className="legal-article-num">01</span>
                <h3 className="legal-article-title">Écart du taux d’augmentations individuelles</h3>
              </div>

              <ul className="legal-bullet-list">
                <li>
                  Rappeler aux managers le principe selon lequel tout employeur est tenu d’assurer,
                  pour un même travail ou pour un travail de valeur égale, l’égalité de rémunération
                  entre les hommes et les femmes ;
                </li>
                <li>
                  Rappeler que l’exercice à temps partiel de l’activité professionnelle d’un salarié
                  est sans incidence sur l’appréciation de sa performance, et donc sans incidence
                  sur le niveau d’augmentation individuelle attribuée ;
                </li>
                <li>
                  Rappeler que le fait d’avoir bénéficié d’un congé de maternité-paternité,
                  d’adoption, d’un congé parental d’éducation, d’un congé de présence parentale ou
                  de soutien familial ne constitue en aucune façon un élément objectif pouvant
                  justifier une moindre rémunération ;
                </li>
                <li>
                  Garantir l’évolution des rémunérations des hommes et des femmes, selon les mêmes
                  critères basés uniquement sur la performance de la personne, ses compétences
                  métier et son expérience professionnelle.
                </li>
              </ul>
            </article>

            {/* 02 */}
            <article className="legal-article">
              <div className="legal-article-head">
                <span className="legal-article-num">02</span>
                <h3 className="legal-article-title">Retour congé maternité</h3>
              </div>

              <p>
                La société OPHTALMIC COMPAGNIE favorisera les augmentations dans l’année suivant un
                retour de congé maternité en application des principes ci-dessus, à savoir :
              </p>

              <ul className="legal-bullet-list">
                <li>
                  Rappeler que le fait d’avoir bénéficié d’un congé de maternité-paternité,
                  d’adoption, d’un congé parental d’éducation, d’un congé de présence parentale ou
                  de soutien familial ne constitue en aucune façon un élément objectif pouvant
                  justifier une moindre rémunération.
                </li>
              </ul>
            </article>

            {/* 03 */}
            <article className="legal-article">
              <div className="legal-article-head">
                <span className="legal-article-num">03</span>
                <h3 className="legal-article-title">Dix plus hautes rémunérations</h3>
              </div>

              <p>
                Afin de résorber l’écart constaté, la société OPHTALMIC COMPAGNIE s’engage à
                respecter le principe d’égalité entre les femmes et les hommes sur les rémunérations
                pour les emplois équivalents, en agissant de la manière suivante :
              </p>

              <ul className="legal-bullet-list">
                <li>
                  Présenter dans la mesure du possible au moins un profil féminin dans les
                  candidatures présélectionnées sur des postes d’encadrement ;
                </li>
                <li>
                  Viser une note supérieure à <strong>4/10</strong> sur cet indicateur.
                </li>
              </ul>
            </article>
          </div>
        </div>
      </section>

      {/* ── BOTTOM BAND ── */}
      <section className="section-dark faq-help-band" data-header-theme="dark">
        <div className="shell faq-help-inner">
          <div>
            <div className="eyebrow">Carrières &amp; culture d’entreprise</div>
            <h2 className="display-section" style={{ color: '#FFFFFF', marginTop: '0.6rem' }}>
              Rejoindre les équipes d’Ophtalmic Compagnie.
            </h2>
          </div>
          <div className="faq-help-actions">
            <button
              type="button"
              className="btn-lux btn-lux-light"
              onClick={() => onNavigateTo('/recrutement')}
            >
              Voir nos offres d’emploi →
            </button>
            <button
              type="button"
              className="btn-lux btn-lux-ghost-light"
              onClick={() => onNavigateTo('/historique')}
            >
              Découvrir La Compagnie →
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
