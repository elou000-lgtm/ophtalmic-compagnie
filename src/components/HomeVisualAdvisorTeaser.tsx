import { useLocale } from '../i18n/LocaleContext';

interface HomeVisualAdvisorTeaserProps {
  onNavigateTo: (selector: string) => void;
}

export function HomeVisualAdvisorTeaser({
  onNavigateTo,
}: HomeVisualAdvisorTeaserProps) {
  const { t } = useLocale();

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

        <button
          type="button"
          className="home-advisor-visual"
          onClick={openAdvisor}
          aria-label={t(
            'Démarrer le guide Trouver ma solution visuelle',
            'Start the Find my visual solution guide'
          )}
        >
          <img
            src="/images/master/visual-advisor-teaser.jpg?v=2"
            alt={t(
              'Accompagnement optique personnalisé Ophtalmic Compagnie',
              'Personalized optical guidance by Ophtalmic Compagnie'
            )}
            loading="lazy"
            decoding="async"
          />
        </button>
      </div>
    </section>
  );
}
