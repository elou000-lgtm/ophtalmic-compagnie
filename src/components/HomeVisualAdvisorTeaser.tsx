import { useLocale } from '../i18n/LocaleContext';

interface HomeVisualAdvisorTeaserProps {
  onNavigateTo: (selector: string) => void;
}

export function HomeVisualAdvisorTeaser({
  onNavigateTo,
}: HomeVisualAdvisorTeaserProps) {
  const { t } = useLocale();

  const needs = [
    {
      num: '01',
      labelFr: 'Presbytie',
      labelEn: 'Presbyopia',
      titleFr: 'Voir net de près comme de loin',
      titleEn: 'See clearly near and far',
    },
    {
      num: '02',
      labelFr: 'Correction',
      labelEn: 'Correction',
      titleFr: 'Corriger ma vue au quotidien',
      titleEn: 'Correct my everyday vision',
    },
    {
      num: '03',
      labelFr: 'Protection & Solaire',
      labelEn: 'Protection & Sun',
      titleFr: 'Protéger mes yeux de la lumière',
      titleEn: 'Protect my eyes from light',
    },
    {
      num: '04',
      labelFr: 'Enfant',
      labelEn: 'Child',
      titleFr: 'Freiner la myopie de mon enfant',
      titleEn: 'Help slow my child’s myopia',
    },
    {
      num: '05',
      labelFr: 'Contactologie',
      labelEn: 'Contact Lenses',
      titleFr: 'Porter des lentilles confortables',
      titleEn: 'Wear comfortable contact lenses',
    },
    {
      num: '06',
      labelFr: 'Confort oculaire',
      labelEn: 'Ocular Comfort',
      titleFr: 'Apaiser mes yeux secs ou fatigués',
      titleEn: 'Soothe dry or tired eyes',
    },
  ];

  const openAdvisor = () => onNavigateTo('/trouver-ma-solution');

  return (
    <section
      id="solution-visuelle-teaser"
      className="home-advisor-section"
      data-header-theme="light"
      aria-labelledby="home-advisor-heading"
    >
      <div className="shell home-advisor-grid">
        <div className="home-advisor-copy">
          <p className="eyebrow eyebrow--light">
            <span className="eyebrow-rule" />
            {t(
              'Conseil personnalisé · Guide en 3 questions',
              'Personalized Guidance · 3-Step Guide'
            )}
          </p>

          <h2
            id="home-advisor-heading"
            className="cartier-serif-editorial home-advisor-title"
          >
            {t(
              <>
                Trouver ma <em>solution visuelle.</em>
              </>,
              <>
                Find my <em>visual solution.</em>
              </>
            )}
          </h2>

          <p className="home-advisor-desc">
            {t(
              'Verres de précision, lentilles sur mesure, protection solaire ou bien-être oculaire : répondez à 3 questions simples pour identifier les solutions Ophtalmic adaptées à votre quotidien et préparer votre échange avec votre opticien.',
              'Precision lenses, bespoke contact lenses, sun protection, or ocular care: answer 3 simple questions to identify the Ophtalmic solutions tailored to your daily life and prepare your visit with your optician.'
            )}
          </p>

          <div className="home-advisor-actions">
            <button
              type="button"
              className="home-advisor-btn"
              onClick={openAdvisor}
            >
              <span>
                {t('Trouver ma solution visuelle', 'Find my visual solution')}
              </span>
              <span aria-hidden="true">→</span>
            </button>
            <span className="home-advisor-meta">
              {t('3 questions · Moins d’une minute', '3 questions · Under a minute')}
            </span>
          </div>

          <p className="home-advisor-disclaimer">
            {t(
              'Ce guide a une vocation purement indicative et informative. Il ne constitue pas un avis médical et ne remplace en aucun cas un examen de la vue réalisé par un ophtalmologiste ni le conseil personnalisé de votre opticien.',
              'This guide is provided for informational and indicative purposes only. It does not constitute medical advice and is no substitute for an eye examination by an ophthalmologist or personalised guidance from your optician.'
            )}
          </p>
        </div>

        <div className="home-advisor-cards">
          {needs.map((item) => (
            <button
              key={item.num}
              type="button"
              className="home-advisor-card"
              onClick={openAdvisor}
            >
              <div className="home-advisor-card-top">
                <span className="home-advisor-card-num">{item.num}</span>
                <span className="home-advisor-card-label">
                  {t(item.labelFr, item.labelEn)}
                </span>
              </div>
              <strong className="home-advisor-card-title">
                {t(item.titleFr, item.titleEn)}
              </strong>
              <span className="home-advisor-card-arrow" aria-hidden="true">
                →
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
