import { useMemo } from 'react';
import {
  getVerreById,
  getVerresData,
  type VerreFamily,
  type VerreProduct,
} from '../data/verres';
import { getVerreDetail } from '../data/verresDetails';
import { useLocale } from '../i18n/LocaleContext';

interface VerreDetailPageProps {
  product: VerreProduct;
  family: VerreFamily;
  onNavigateBack: () => void;
  onOpenVerre: (id: string) => void;
  onOpenOphtalbox: () => void;
}

export function VerreDetailPage({
  product,
  family,
  onNavigateBack,
  onOpenVerre,
  onOpenOphtalbox,
}: VerreDetailPageProps) {
  const { locale, t } = useLocale();

  const { families, categoryLabels } = useMemo(
    () => getVerresData(locale),
    [locale]
  );

  const localizedMatch = useMemo(
    () => getVerreById(product.id, locale),
    [product.id, locale]
  );

  const currentProduct = localizedMatch?.product ?? product;
  const currentFamily = localizedMatch?.family ?? family;

  const detail = useMemo(
    () => getVerreDetail(product.id, locale),
    [product.id, locale]
  );

  const paragraphs = detail?.paragraphs ?? [];
  const advantages = detail?.advantages ?? [];
  const guarantees = detail?.guarantees ?? [];

  const siblings = currentFamily.products
    .filter((p) => p.id !== currentProduct.id)
    .slice(0, 6);
  const related =
    siblings.length > 0
      ? siblings
      : families
          .flatMap((f) => f.products)
          .filter((p) => p.id !== currentProduct.id)
          .slice(0, 3);

  return (
    <article className="verre-detail-page" aria-labelledby="verre-detail-title">
      {/* ── CINEMATIC DARK ARCHITECTURAL HERO WITH AMBIENT BACKDROP ───────── */}
      <header className="section-dark verre-hero" data-header-theme="dark">
        <div className="verre-hero-backdrop" aria-hidden="true">
          <img
            src={currentFamily.image}
            alt=""
            style={
              currentFamily.imagePosition
                ? { objectPosition: currentFamily.imagePosition }
                : undefined
            }
          />
          <div className="verre-hero-scrim" />
          <div className="verre-hero-prism" />
        </div>

        <div className="shell verre-hero-inner">
          <div className="lens-detail-topbar">
            <button
              type="button"
              className="article-back-btn"
              onClick={onNavigateBack}
            >
              <span aria-hidden="true">←</span>
              <span>{t('Tous les verres et montures', 'All lenses & frames')}</span>
            </button>

            <span className="lens-detail-fam-label">
              {currentFamily.index} · {currentFamily.name}
            </span>
          </div>

          <div className="verre-hero-grid">
            <div className="verre-hero-copy">
              <div className="lens-detail-badges">
                <span className="lens-tile-renewal">
                  {categoryLabels[currentProduct.category]}
                </span>
                <span className="lens-tile-material">{currentFamily.materialBadge}</span>
              </div>

              <h1 id="verre-detail-title" className="verre-hero-title">
                {currentProduct.name}
              </h1>

              {(detail?.subtitle || currentProduct.subtitle) && (
                <p className="verre-hero-subtitle">
                  {detail?.subtitle || currentProduct.subtitle}
                </p>
              )}

              {paragraphs[0] && (
                <p className="verre-hero-lead">{paragraphs[0]}</p>
              )}

              <div className="lens-detail-actions">
                <a
                  href="https://www.ophtalmic-espace.fr/EspaceClient/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="cta-luxury"
                >
                  <span>{t('Commander sur E-SPACE Client', 'Order on E-SPACE Client')}</span>
                  <span className="cta-arrow" aria-hidden="true">↗</span>
                </a>

                <button
                  type="button"
                  className="news-action-ghost"
                  onClick={onOpenOphtalbox}
                >
                  <span>{t('Accès Ophtalbox', 'Access Ophtalbox')}</span>
                  <span aria-hidden="true">→</span>
                </button>
              </div>
            </div>

            {/* Gallery Pedestal Vitrine */}
            <div className="verre-hero-vitrine">
              <div className="verre-vitrine-frame">
                <div className="verre-vitrine-stage">
                  <img
                    src={currentProduct.image}
                    alt={currentProduct.name}
                    loading="eager"
                    decoding="async"
                  />
                </div>
                <div className="verre-vitrine-caption">
                  <span>Ophtalmic Vision</span>
                  <span>{categoryLabels[currentProduct.category]}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* ── ARCHITECTURAL KEY SPECS RIBBON ────────────────────────────────── */}
      <section
        className="section-ivory verre-ribbon"
        data-header-theme="light"
        aria-label={t('Repères techniques', 'Technical highlights')}
      >
        <div className="shell verre-ribbon-grid">
          <div className="verre-ribbon-item">
            <span className="verre-ribbon-label">{t('01 · Univers', '01 · Universe')}</span>
            <span className="verre-ribbon-val">{currentFamily.name}</span>
          </div>
          <div className="verre-ribbon-item">
            <span className="verre-ribbon-label">{t('02 · Signature', '02 · Signature')}</span>
            <span className="verre-ribbon-val">{currentFamily.materialBadge}</span>
          </div>
          <div className="verre-ribbon-item">
            <span className="verre-ribbon-label">{t('03 · Qualité', '03 · Quality')}</span>
            <span className="verre-ribbon-val">
              {t('Contrôle métrologique unitaire', 'Individual metrological inspection')}
            </span>
          </div>
        </div>
      </section>

      {/* ── EDITORIAL PRESENTATION & NUMBERED PLUS PRODUIT CARDS ─────────── */}
      <section className="section-white verre-body-section" data-header-theme="light">
        <div className="shell verre-body-grid">
          {/* Left Sticky Editorial Narrative */}
          <div className="verre-narrative-col">
            <div className="verre-narrative-sticky">
              <p className="eyebrow eyebrow--light" style={{ marginBottom: '1.25rem' }}>
                <span className="eyebrow-rule" />
                {t('Présentation officielle', 'Official presentation')}
              </p>
              <h2 className="verre-body-heading">
                {t(
                  <>
                    La haute précision <em>au service du regard.</em>
                  </>,
                  <>
                    High precision <em>in service of vision.</em>
                  </>
                )}
              </h2>

              <div className="verre-narrative-paragraphs">
                {paragraphs.map((p, idx) => (
                  <p key={idx} className={idx === 0 ? 'verre-para-lead' : undefined}>
                    {p}
                  </p>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Plus Produit Architectural Cards */}
          <div className="verre-benefits-col">
            <div className="verre-benefits-head">
              <p className="eyebrow eyebrow--light">
                <span className="eyebrow-rule" />
                {t('Plus produit & bénéfices clés', 'Key product benefits')}
              </p>
              {advantages.length > 0 && (
                <span className="verre-benefits-count">
                  {String(advantages.length).padStart(2, '0')}{' '}
                  {t('atouts majeurs', 'key strengths')}
                </span>
              )}
            </div>

            {advantages.length > 0 ? (
              <div className="verre-benefits-grid">
                {advantages.map((adv, idx) => (
                  <div key={idx} className="verre-benefit-card">
                    <span className="verre-benefit-num">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <p className="verre-benefit-text">{adv}</p>
                  </div>
                ))}
              </div>
            ) : (
              <div className="verre-benefits-grid">
                <div className="verre-benefit-card">
                  <span className="verre-benefit-num">01</span>
                  <p className="verre-benefit-text">{currentFamily.description}</p>
                </div>
                <div className="verre-benefit-card">
                  <span className="verre-benefit-num">02</span>
                  <p className="verre-benefit-text">
                    {t(
                      'Disponible sur commande pour les opticiens partenaires via le portail E-SPACE Client.',
                      'Available to order for partner opticians via the E-SPACE Client portal.'
                    )}
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* ── DARK GUARANTEES & SERVICES BAND ───────────────────────────────── */}
      {guarantees.length > 0 && (
        <section className="section-dark verre-guarantees-section" data-header-theme="dark">
          <div className="shell">
            <div className="verre-guarantees-head">
              <div>
                <p className="eyebrow" style={{ marginBottom: '1rem' }}>
                  <span className="eyebrow-rule" />
                  {t('Engagements Ophtalmic Vision', 'Ophtalmic Vision commitments')}
                </p>
                <h2 className="verre-guarantees-title">
                  {t(
                    <>
                      Nos garanties &amp; <em>services.</em>
                    </>,
                    <>
                      Our guarantees &amp; <em>services.</em>
                    </>
                  )}
                </h2>
              </div>

              <a
                href="https://www.ophtalmic-espace.fr/EspaceClient/"
                target="_blank"
                rel="noopener noreferrer"
                className="link-editorial"
                style={{ color: '#ffffff' }}
              >
                <span>{t('Commander sur E-SPACE Client', 'Order on E-SPACE Client')}</span>
                <span className="arrow-icon" aria-hidden="true">↗</span>
              </a>
            </div>

            <div className="verre-guarantees-grid">
              {guarantees.map((g, idx) => (
                <div key={idx} className="verre-guarantee-card">
                  <span className="verre-guarantee-num">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <p>{g}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── RELATED PRODUCTS IN SAME UNIVERSE ─────────────────────────────── */}
      {related.length > 0 && (
        <section className="section-ivory lens-related-section" data-header-theme="light">
          <div className="shell">
            <div className="lens-related-head">
              <p className="eyebrow eyebrow--light">
                <span className="eyebrow-rule" />
                {t('Dans le même univers', 'In the same universe')} · {currentFamily.name}
              </p>
              <button
                type="button"
                className="link-editorial"
                onClick={onNavigateBack}
              >
                <span>{t('Voir tout le catalogue', 'View full catalog')}</span>
                <span className="arrow-icon" aria-hidden="true">→</span>
              </button>
            </div>

            <div className="lens-related-grid">
              {related.map((rel) => (
                <button
                  key={rel.id}
                  type="button"
                  className="lens-related-card"
                  onClick={() => onOpenVerre(rel.id)}
                >
                  <div className="lens-related-thumb">
                    <img src={rel.image} alt={rel.name} loading="lazy" decoding="async" />
                  </div>
                  <span className="lens-related-meta">{categoryLabels[rel.category]}</span>
                  <h3 className="lens-related-name">{rel.name}</h3>
                  <span className="lens-related-cta">{t('Découvrir →', 'Discover →')}</span>
                </button>
              ))}
            </div>
          </div>
        </section>
      )}
    </article>
  );
}
