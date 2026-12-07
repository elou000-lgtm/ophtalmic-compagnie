import { getProfessionalEcosystem } from '../data/ophtalmic';
import { useLocale } from '../i18n/LocaleContext';

interface ProfessionalEcosystemProps {
  onOpenOphtalbox: () => void;
  onNavigateTo?: (selector: string) => void;
}

export function ProfessionalEcosystem({ onOpenOphtalbox, onNavigateTo }: ProfessionalEcosystemProps) {
  const { locale, t } = useLocale();
  const professionalEcosystem = getProfessionalEcosystem(locale);

  return (
    <section
      id="ecosysteme"
      data-header-theme="light"
      className="section-white ecosystem-section"
      aria-labelledby="ecosystem-heading"
    >
      <div className="shell">
        <div className="section-header-split">
          <div className="reveal-fade">
            <p className="eyebrow eyebrow--light" style={{ marginBottom: '1.35rem' }}>
              <span className="eyebrow-rule" />
              {t('Écosystème professionnel', 'Professional ecosystem')}
            </p>
            <h2 id="ecosystem-heading" className="display-lg">
              {t(
                'Des portails conçus pour chaque métier de la santé visuelle.',
                'Portals tailored to every eye care discipline.'
              )}
            </h2>
          </div>

          <p className="body-copy reveal-fade" style={{ maxWidth: '440px' }}>
            {t(
              'Accédez directement à vos plateformes sécurisées de commande, de suivi, d’adaptation contactologique et de formation continue.',
              'Direct access to your secure platforms for ordering, tracking, contact lens fitting and continuing education.'
            )}
          </p>
        </div>

        <div className="ecosystem-bento">
          {professionalEcosystem.map((group, idx) => {
            const variantClass =
              idx === 0
                ? 'bento-card--hero'
                : idx === 1
                  ? 'bento-card--dark'
                  : 'bento-card--compact';

            return (
              <article
                key={group.index}
                className={`bento-card ${variantClass} reveal-fade`}
              >
                <div className="bento-card-top">
                  <div className="bento-media">
                    <img
                      src={group.image}
                      alt={group.imageAlt}
                      className="ecosystem-visual-img"
                      style={
                        group.imagePosition
                          ? { objectPosition: group.imagePosition }
                          : undefined
                      }
                      loading="lazy"
                      decoding="async"
                    />
                  </div>

                  <div className="bento-header-copy">
                    <span className="bento-index">
                      {group.index} · {group.tag}
                    </span>
                    <h3 className="ecosystem-role-title">{group.role}</h3>
                    <p className="ecosystem-role-summary">{group.summary}</p>
                  </div>
                </div>

                <div className="bento-portals">
                  {group.portals.map((portal) =>
                    portal.action === 'ophtalbox' ? (
                      <button
                        key={portal.name}
                        type="button"
                        className="portal-row"
                        onClick={onOpenOphtalbox}
                      >
                        <span className="portal-row-top">
                          <span className="portal-name">{portal.name}</span>
                          <span className="portal-arrow-pill" aria-hidden="true">→</span>
                        </span>
                        <span className="portal-desc">{portal.description}</span>
                      </button>
                    ) : portal.href.startsWith('/') ? (
                      <a
                        key={portal.name}
                        href={portal.href}
                        className="portal-row"
                        onClick={(e) => {
                          if (onNavigateTo) {
                            e.preventDefault();
                            onNavigateTo(portal.href);
                          }
                        }}
                      >
                        <span className="portal-row-top">
                          <span className="portal-name">{portal.name}</span>
                          <span className="portal-arrow-pill" aria-hidden="true">→</span>
                        </span>
                        <span className="portal-desc">{portal.description}</span>
                      </a>
                    ) : (
                      <a
                        key={portal.name}
                        href={portal.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="portal-row"
                      >
                        <span className="portal-row-top">
                          <span className="portal-name">{portal.name}</span>
                          <span className="portal-arrow-pill" aria-hidden="true">↗</span>
                        </span>
                        <span className="portal-desc">{portal.description}</span>
                      </a>
                    )
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
