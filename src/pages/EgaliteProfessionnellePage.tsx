import { useLocale } from '../i18n/LocaleContext';

interface EgaliteProfessionnellePageProps {
  onNavigateTo: (selector: string) => void;
}

interface EqualityIndicator {
  num: string;
  labelFr: string;
  labelEn: string;
  scoreFr: string;
  scoreEn: string;
  pct: number | null;
  descFr: string;
  descEn: string;
  status: 'high' | 'perfect' | 'na' | 'focus';
}

const INDICATORS: EqualityIndicator[] = [
  {
    num: '01',
    labelFr: 'Écart de rémunération',
    labelEn: 'Gender Pay Gap',
    scoreFr: '36 / 40',
    scoreEn: '36 / 40',
    pct: 90,
    descFr: 'Écart de rémunération entre les femmes et les hommes.',
    descEn: 'Remuneration gap between women and men.',
    status: 'high',
  },
  {
    num: '02',
    labelFr: 'Augmentations individuelles',
    labelEn: 'Individual Pay Increases',
    scoreFr: '35 / 35',
    scoreEn: '35 / 35',
    pct: 100,
    descFr: 'Écart de taux d’augmentations individuelles entre les femmes et les hommes.',
    descEn: 'Gap in individual pay increase rates between women and men.',
    status: 'perfect',
  },
  {
    num: '03',
    labelFr: 'Retour congé maternité',
    labelEn: 'Return from Maternity Leave',
    scoreFr: 'Incalculable',
    scoreEn: 'Not calculable',
    pct: null,
    descFr:
      'Pourcentage de salariées ayant bénéficié d’une augmentation dans l’année suivant le retour de congé de maternité.',
    descEn:
      'Percentage of female employees who received a pay increase in the year following their return from maternity leave.',
    status: 'na',
  },
  {
    num: '04',
    labelFr: 'Dix plus hautes rémunérations',
    labelEn: 'Ten Highest Earners',
    scoreFr: '0 / 10',
    scoreEn: '0 / 10',
    pct: 0,
    descFr:
      'Nombre de salariés du sexe sous-représenté parmi les dix plus hautes rémunérations.',
    descEn:
      'Number of employees from the under-represented gender among the ten highest-paid individuals.',
    status: 'focus',
  },
];

export function EgaliteProfessionnellePage({ onNavigateTo }: EgaliteProfessionnellePageProps) {
  const { t } = useLocale();

  return (
    <div className="legal-page">
      {/* ── HERO ── */}
      <header className="section-dark legal-hero" data-header-theme="dark">
        <div className="shell egalite-hero-grid">
          <div className="legal-hero-inner">
            <div className="eyebrow">
              {t(
                'Index Femmes-Hommes · Année de référence 2024',
                'Gender Equality Index · Reference Year 2024'
              )}
            </div>
            <h1 className="display-hero legal-hero-title egalite-hero-title">
              {t('ÉGALITÉ', 'GENDER')}
              <br />
              {t('PROFESSIONNELLE.', 'EQUALITY.')}
            </h1>
            <p className="legal-hero-sub">
              {t('La note obtenue par la société ', 'The score achieved by ')}
              <strong>OPHTALMIC COMPAGNIE</strong>
              {t(' au ', ' as of ')}
              <strong>{t('15 mai 2025', '15 May 2025')}</strong>
              {t(
                ', calculée sur l’année de référence civile ',
                ', calculated for the calendar reference year '
              )}
              <strong>2024</strong>
              {t(', est de ', ', is ')}
              <strong>84 / 100</strong>.
            </p>
          </div>

          <div
            className="egalite-score-card"
            aria-label={t(
              "Note globale de l'index égalité professionnelle : 84 sur 100",
              'Overall Gender Equality Index score: 84 out of 100'
            )}
          >
            <span className="egalite-score-kicker">
              {t('Index global · 2024', 'Overall Index · 2024')}
            </span>
            <div className="egalite-score-figure">
              84<span className="egalite-score-denom">/100</span>
            </div>
            <div className="egalite-score-bar" aria-hidden="true">
              <div className="egalite-score-fill" style={{ width: '84%' }} />
            </div>
            <p className="egalite-score-meta">
              {t(
                'Publié au 15 mai 2025 · Calculé sur 85 points calculables ramenés sur 100',
                'Published on 15 May 2025 · Calculated on 85 calculable points scaled to 100'
              )}
            </p>
          </div>
        </div>
      </header>

      {/* ── 4-INDICATOR SCORECARD ── */}
      <section className="section-ivory legal-facts-section" data-header-theme="light">
        <div className="shell">
          <div className="egalite-section-head">
            <div className="eyebrow">
              {t('Analyse détaillée de la note', 'Detailed Score Breakdown')}
            </div>
            <h2 className="display-section" style={{ marginTop: '0.55rem' }}>
              {t('Les quatre indicateurs de l’index.', 'The four index indicators.')}
            </h2>
          </div>

          <div className="egalite-indicators-grid">
            {INDICATORS.map((ind) => (
              <article key={ind.num} className={`egalite-ind-card is-${ind.status}`}>
                <div className="egalite-ind-top">
                  <span className="egalite-ind-num">
                    {t('Indicateur', 'Indicator')} {ind.num}
                  </span>
                  <span className="egalite-ind-score">{t(ind.scoreFr, ind.scoreEn)}</span>
                </div>
                <h3 className="egalite-ind-title">{t(ind.labelFr, ind.labelEn)}</h3>
                <div className="egalite-ind-track" aria-hidden="true">
                  {ind.pct !== null ? (
                    <div className="egalite-ind-bar" style={{ width: `${ind.pct}%` }} />
                  ) : (
                    <div className="egalite-ind-na" />
                  )}
                </div>
                <p className="egalite-ind-desc">{t(ind.descFr, ind.descEn)}</p>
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
              <div className="legal-toc-title">
                {t('Synthèse & objectifs', 'Summary & Targets')}
              </div>
              <dl className="egalite-summary-dl">
                <div>
                  <dt>{t('Note globale', 'Overall Score')}</dt>
                  <dd>84 / 100</dd>
                </div>
                <div>
                  <dt>{t('Date de calcul', 'Calculation Date')}</dt>
                  <dd>{t('15 mai 2025', '15 May 2025')}</dd>
                </div>
                <div>
                  <dt>{t('Année de référence', 'Reference Year')}</dt>
                  <dd>{t('Civile 2024', 'Calendar 2024')}</dd>
                </div>
                <div>
                  <dt>{t('Objectif Indicateur 4', 'Indicator 4 Target')}</dt>
                  <dd>&gt; 4 / 10</dd>
                </div>
              </dl>
            </div>

            <div className="legal-docs-box">
              <div className="legal-toc-title">{t('Pages associées', 'Related Pages')}</div>
              <ul className="legal-docs-list">
                <li>
                  <button type="button" onClick={() => onNavigateTo('/recrutement')}>
                    {t('Recrutement & carrières →', 'Careers & Recruitment →')}
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => onNavigateTo('/mentions-legales')}>
                    {t('Mentions légales →', 'Legal Notice →')}
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => onNavigateTo('/sunshine-act')}>
                    {t('Transparence — Sunshine Act →', 'Transparency — Sunshine Act →')}
                  </button>
                </li>
              </ul>
            </div>
          </aside>

          <div className="legal-content">
            <div className="egalite-plan-intro">
              <div className="eyebrow">
                {t('Plan d’action Ophtalmic Compagnie', 'Ophtalmic Compagnie Action Plan')}
              </div>
              <h2 className="display-section" style={{ marginTop: '0.55rem' }}>
                {t(
                  'Mesures de correction et objectifs de progression.',
                  'Corrective measures and progression targets.'
                )}
              </h2>
            </div>

            {/* 01 */}
            <article className="legal-article">
              <div className="legal-article-head">
                <span className="legal-article-num">01</span>
                <h3 className="legal-article-title">
                  {t(
                    'Écart du taux d’augmentations individuelles',
                    'Individual Pay Increase Rate Gap'
                  )}
                </h3>
              </div>

              <ul className="legal-bullet-list">
                <li>
                  {t(
                    'Rappeler aux managers le principe selon lequel tout employeur est tenu d’assurer, pour un même travail ou pour un travail de valeur égale, l’égalité de rémunération entre les hommes et les femmes ;',
                    'Remind managers of the principle that every employer is required to guarantee equal pay between men and women for the same work or work of equal value;'
                  )}
                </li>
                <li>
                  {t(
                    'Rappeler que l’exercice à temps partiel de l’activité professionnelle d’un salarié est sans incidence sur l’appréciation de sa performance, et donc sans incidence sur le niveau d’augmentation individuelle attribuée ;',
                    'Reaffirm that working part-time has no bearing on an employee’s performance appraisal, and therefore no bearing on the level of individual pay increase awarded;'
                  )}
                </li>
                <li>
                  {t(
                    'Rappeler que le fait d’avoir bénéficié d’un congé de maternité-paternité, d’adoption, d’un congé parental d’éducation, d’un congé de présence parentale ou de soutien familial ne constitue en aucune façon un élément objectif pouvant justifier une moindre rémunération ;',
                    'Reaffirm that having taken maternity or paternity leave, adoption leave, parental leave, family care leave, or family support leave can under no circumstances constitute an objective ground for lower remuneration;'
                  )}
                </li>
                <li>
                  {t(
                    'Garantir l’évolution des rémunérations des hommes et des femmes, selon les mêmes critères basés uniquement sur la performance de la personne, ses compétences métier et son expérience professionnelle.',
                    'Ensure salary progression for both men and women follows the exact same criteria, based solely on individual performance, professional expertise, and career experience.'
                  )}
                </li>
              </ul>
            </article>

            {/* 02 */}
            <article className="legal-article">
              <div className="legal-article-head">
                <span className="legal-article-num">02</span>
                <h3 className="legal-article-title">
                  {t('Retour congé maternité', 'Return from Maternity Leave')}
                </h3>
              </div>

              <p>
                {t(
                  'La société OPHTALMIC COMPAGNIE favorisera les augmentations dans l’année suivant un retour de congé maternité en application des principes ci-dessus, à savoir :',
                  'OPHTALMIC COMPAGNIE will actively support pay increases within the year following a return from maternity leave in accordance with the principles set out above, namely:'
                )}
              </p>

              <ul className="legal-bullet-list">
                <li>
                  {t(
                    'Rappeler que le fait d’avoir bénéficié d’un congé de maternité-paternité, d’adoption, d’un congé parental d’éducation, d’un congé de présence parentale ou de soutien familial ne constitue en aucune façon un élément objectif pouvant justifier une moindre rémunération.',
                    'Reaffirm that having taken maternity or paternity leave, adoption leave, parental leave, family care leave, or family support leave can under no circumstances constitute an objective ground for lower remuneration.'
                  )}
                </li>
              </ul>
            </article>

            {/* 03 */}
            <article className="legal-article">
              <div className="legal-article-head">
                <span className="legal-article-num">03</span>
                <h3 className="legal-article-title">
                  {t('Dix plus hautes rémunérations', 'Ten Highest Earners')}
                </h3>
              </div>

              <p>
                {t(
                  'Afin de résorber l’écart constaté, la société OPHTALMIC COMPAGNIE s’engage à respecter le principe d’égalité entre les femmes et les hommes sur les rémunérations pour les emplois équivalents, en agissant de la manière suivante :',
                  'To close the observed gap, OPHTALMIC COMPAGNIE commits to upholding equal pay between women and men for equivalent roles through the following actions:'
                )}
              </p>

              <ul className="legal-bullet-list">
                <li>
                  {t(
                    'Présenter dans la mesure du possible au moins un profil féminin dans les candidatures présélectionnées sur des postes d’encadrement ;',
                    'Include at least one female candidate wherever possible among shortlisted applicants for management positions;'
                  )}
                </li>
                <li>
                  {t('Viser une note supérieure à ', 'Target a score above ')}
                  <strong>4/10</strong>
                  {t(' sur cet indicateur.', ' on this indicator.')}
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
            <div className="eyebrow">
              {t('Carrières & culture d’entreprise', 'Careers & Company Culture')}
            </div>
            <h2 className="display-section" style={{ color: '#FFFFFF', marginTop: '0.6rem' }}>
              {t(
                'Rejoindre les équipes d’Ophtalmic Compagnie.',
                'Join the teams at Ophtalmic Compagnie.'
              )}
            </h2>
          </div>
          <div className="faq-help-actions">
            <button
              type="button"
              className="btn-lux btn-lux-light"
              onClick={() => onNavigateTo('/recrutement')}
            >
              {t('Voir nos offres d’emploi →', 'View Open Positions →')}
            </button>
            <button
              type="button"
              className="btn-lux btn-lux-ghost-light"
              onClick={() => onNavigateTo('/historique')}
            >
              {t('Découvrir La Compagnie →', 'Discover The Company →')}
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
