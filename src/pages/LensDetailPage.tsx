import {
  getLensById,
  getLentillesData,
  type LensFamily,
  type LensProduct,
} from '../data/lentilles';
import { getLensDetail } from '../data/lentillesDetails';
import { useLocale } from '../i18n/LocaleContext';

interface LensDetailPageProps {
  product: LensProduct;
  family: LensFamily;
  onNavigateBack: () => void;
  onOpenLens: (id: string) => void;
  onOpenOphtalbox: () => void;
  onOpenLocator?: () => void;
}

export function LensDetailPage({
  product,
  family,
  onNavigateBack,
  onOpenLens,
  onOpenLocator,
}: LensDetailPageProps) {
  const { locale, t } = useLocale();
  const localizedEntry = getLensById(product.id, locale);
  const currentProduct = localizedEntry?.product ?? product;
  const currentFamily = localizedEntry?.family ?? family;
  const detail = getLensDetail(currentProduct.id, locale);
  const { families } = getLentillesData(locale);

  const siblings = currentFamily.products.filter((p) => p.id !== currentProduct.id);
  const related =
    siblings.length > 0
      ? siblings
      : families
          .flatMap((f) => f.products)
          .filter((p) => p.id !== currentProduct.id)
          .slice(0, 3);

  const specsCount = detail?.specs.length ?? 0;

  return (
    <article className="lens-detail-page" aria-labelledby="lens-detail-title">
      {/* ── SPECTACULAR DARK HERO WITH PACKSHOT VITRINE ─────────────────── */}
      <header className="section-dark lens-detail-hero" data-header-theme="dark">
        <div className="shell lens-detail-hero-inner">
          <div className="lens-detail-topbar">
            <button
              type="button"
              className="article-back-btn"
              onClick={onNavigateBack}
            >
              <span aria-hidden="true">←</span>
              <span>{t('Toutes les lentilles de contact', 'All contact lenses')}</span>
            </button>

            <span className="lens-detail-fam-label">{currentFamily.name}</span>
          </div>

          <div className="lens-detail-grid">
            <div className="lens-detail-copy">
              <div className="lens-detail-badges">
                <span className="lens-tile-renewal">{currentProduct.renewal}</span>
                <span className="lens-tile-material">{currentProduct.material}</span>
                <span className="lens-detail-corr-tag">{currentProduct.correction}</span>
              </div>

              <h1 id="lens-detail-title" className="lens-detail-title">
                {currentProduct.name}
              </h1>

              {(detail?.subtitle || currentProduct.tagline) && (
                <p className="lens-detail-subtitle">
                  {detail?.subtitle || currentProduct.tagline}
                </p>
              )}

              {detail?.paragraphs[0] && (
                <p className="lens-detail-lead">{detail.paragraphs[0]}</p>
              )}

              <div className="lens-detail-actions">
                <a
                  href="https://www.ophtalmic-espace.fr/EspaceClient/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="cta-luxury"
                >
                  <span>
                    {t('Commander sur E-SPACE', 'Order on E-SPACE')}
                  </span>
                  <span className="cta-arrow" aria-hidden="true">↗</span>
                </a>

                <a
                  href="https://www.ophtalweb.fr"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="news-action-ghost"
                >
                  <span>{t('Lentille d’essai OPHTALWEB', 'OPHTALWEB trial lens')}</span>
                  <span aria-hidden="true">↗</span>
                </a>

                <a
                  href="/opticiens-partenaires"
                  className="news-action-ghost"
                  onClick={(e) => {
                    if (onOpenLocator) {
                      e.preventDefault();
                      onOpenLocator();
                    }
                  }}
                >
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M12 21s-6-5.686-6-11a6 6 0 1 1 12 0c0 5.314-6 11-6 11Z" />
                    <circle cx="12" cy="10" r="2.2" />
                  </svg>
                  <span>
                    {t(
                      'Trouver votre professionnel de la vue',
                      'Find your eye care professional'
                    )}
                  </span>
                </a>
              </div>
            </div>

            {/* Studio Packshot Vitrine */}
            <div className="lens-detail-vitrine">
              <div className="lens-detail-packshot-card">
                <img
                  src={`/images/lentilles/${currentProduct.id}.webp`}
                  alt={currentProduct.name}
                  loading="eager"
                  decoding="async"
                />
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* ── OFFICIAL DESCRIPTION & COMPLETE TECHNICAL SPECIFICATIONS ─────── */}
      <section className="section-white lens-specs-section" data-header-theme="light">
        <div className="shell lens-specs-grid">
          {/* Left Column: Full Official Presentation */}
          <div className="lens-specs-narrative">
            <p className="eyebrow eyebrow--light" style={{ marginBottom: '1.25rem' }}>
              <span className="eyebrow-rule" />
              {t('Présentation clinique', 'Clinical overview')}
            </p>
            <h2 className="lens-specs-heading">
              {locale === 'en' ? (
                <>
                  Engineered for fitting <em>precision</em>.
                </>
              ) : (
                <>
                  Conçue pour la <em>précision</em> d’adaptation.
                </>
              )}
            </h2>

            <div className="lens-specs-paragraphs">
              {(detail?.paragraphs ?? []).map((p, idx) => (
                <p key={idx} className="lens-specs-para">
                  {p}
                </p>
              ))}
            </div>

            <div className="lens-specs-probox">
              <p className="eyebrow eyebrow--light" style={{ marginBottom: '0.6rem' }}>
                {t('Calculateur contactologie', 'Contactology Calculator')}
              </p>
              <p className="lens-specs-probox-copy">
                {locale === 'en' ? (
                  <>
                    The powerful <strong>Databox</strong> calculator made available to eye care
                    professionals to simplify contact lens fitting and ordering.
                  </>
                ) : (
                  <>
                    Le puissant calculateur <strong>Databox</strong> mis à disposition des
                    professionnels de la vue pour simplifier l’adaptation et la commande de
                    lentilles de contact.
                  </>
                )}
              </p>
              <a
                href="https://databox.ophtalmic-compagnie.fr/"
                target="_blank"
                rel="noopener noreferrer"
                className="link-editorial"
              >
                <span>{t('Ouvrir Databox', 'Open Databox')}</span>
                <span className="arrow-icon" aria-hidden="true">↗</span>
              </a>
            </div>
          </div>

          {/* Right Column: Official Technical Parameters Grid */}
          <div className="lens-specs-sheet">
            <div className="lens-specs-sheet-head">
              <p className="eyebrow eyebrow--light">
                <span className="eyebrow-rule" />
                {t('Caractéristiques techniques officielles', 'Official technical specifications')}
              </p>
              <span className="lens-specs-count">
                {String(specsCount).padStart(2, '0')}{' '}
                {t(
                  `paramètre${specsCount > 1 ? 's' : ''}`,
                  `parameter${specsCount > 1 ? 's' : ''}`
                )}
              </span>
            </div>

            <dl className="lens-specs-dl">
              {(detail?.specs ?? []).map((spec) => (
                <div key={spec.label} className="lens-spec-row">
                  <dt className="lens-spec-dt">{spec.label}</dt>
                  <dd className="lens-spec-dd">{spec.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {/* ── RELATED LENSES IN THE SAME FAMILY ───────────────────────────── */}
      <section
        className="section-ivory lens-related-section"
        data-header-theme="light"
        aria-label={t('Dans la même gamme', 'In the same range')}
      >
        <div className="shell">
          <div className="article-next-head">
            <p className="eyebrow eyebrow--light">
              <span className="eyebrow-rule" />
              {siblings.length > 0
                ? t(`Dans la gamme ${currentFamily.name}`, `In the ${currentFamily.name} range`)
                : t('Autres lentilles de contact', 'Other contact lenses')}
            </p>
            <button
              type="button"
              className="link-editorial"
              onClick={onNavigateBack}
            >
              <span>{t('Voir tout le catalogue', 'View full catalogue')}</span>
              <span className="arrow-icon" aria-hidden="true">→</span>
            </button>
          </div>

          <div className="lens-related-grid">
            {related.slice(0, 4).map((item) => (
              <button
                key={item.id}
                type="button"
                className="lens-related-card"
                onClick={() => onOpenLens(item.id)}
              >
                <div className="lens-related-img">
                  <img
                    src={`/images/lentilles/${item.id}.webp`}
                    alt={item.name}
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <span className="lens-related-corr">{item.correction}</span>
                <span className="lens-related-name">{item.shortName}</span>
                <span className="lens-related-cta">
                  {t('Voir la fiche technique →', 'View technical sheet →')}
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>
    </article>
  );
}
