import { LENS_FAMILIES, type LensFamily, type LensProduct } from '../data/lentilles';
import { LENS_DETAILS } from '../data/lentillesDetails';

interface LensDetailPageProps {
  product: LensProduct;
  family: LensFamily;
  onNavigateBack: () => void;
  onOpenLens: (id: string) => void;
  onOpenOphtalbox: () => void;
}

export function LensDetailPage({
  product,
  family,
  onNavigateBack,
  onOpenLens,
  onOpenOphtalbox,
}: LensDetailPageProps) {
  const detail = LENS_DETAILS[product.id];
  const siblings = family.products.filter((p) => p.id !== product.id);
  const related =
    siblings.length > 0
      ? siblings
      : LENS_FAMILIES.flatMap((f) => f.products)
          .filter((p) => p.id !== product.id)
          .slice(0, 3);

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
              <span>Toutes les lentilles de contact</span>
            </button>

            <span className="lens-detail-fam-label">{family.name}</span>
          </div>

          <div className="lens-detail-grid">
            <div className="lens-detail-copy">
              <div className="lens-detail-badges">
                <span className="lens-tile-renewal">{product.renewal}</span>
                <span className="lens-tile-material">{product.material}</span>
                <span className="lens-detail-corr-tag">{product.correction}</span>
              </div>

              <h1 id="lens-detail-title" className="lens-detail-title">
                {product.name}
              </h1>

              {(detail?.subtitle || product.tagline) && (
                <p className="lens-detail-subtitle">
                  {detail?.subtitle || product.tagline}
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
                  <span>Commander sur E-SPACE Client</span>
                  <span className="cta-arrow" aria-hidden="true">↗</span>
                </a>

                <a
                  href="https://www.ophtalweb.fr"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="news-action-ghost"
                >
                  <span>Lentille d’essai OPHTALWEB</span>
                  <span aria-hidden="true">↗</span>
                </a>
              </div>
            </div>

            {/* Studio Packshot Vitrine */}
            <div className="lens-detail-vitrine">
              <div className="lens-detail-packshot-card">
                <img
                  src={`/images/lentilles/${product.id}.webp`}
                  alt={product.name}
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
              Présentation clinique
            </p>
            <h2 className="lens-specs-heading">
              Conçue pour la <em>précision</em> d’adaptation.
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
                Cabinet &amp; Magasin connecté
              </p>
              <p className="lens-specs-probox-copy">
                Retrouvez instantanément vos lentilles d’essai en cabinet grâce au meuble connecté{' '}
                <strong>Ophtalbox</strong>.
              </p>
              <button
                type="button"
                className="link-editorial"
                onClick={onOpenOphtalbox}
              >
                <span>Découvrir Ophtalbox</span>
                <span className="arrow-icon" aria-hidden="true">→</span>
              </button>
            </div>
          </div>

          {/* Right Column: Official Technical Parameters Grid */}
          <div className="lens-specs-sheet">
            <div className="lens-specs-sheet-head">
              <p className="eyebrow eyebrow--light">
                <span className="eyebrow-rule" />
                Caractéristiques techniques officielles
              </p>
              <span className="lens-specs-count">
                {String(detail?.specs.length ?? 0).padStart(2, '0')} paramètres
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
        aria-label="Dans la même gamme"
      >
        <div className="shell">
          <div className="article-next-head">
            <p className="eyebrow eyebrow--light">
              <span className="eyebrow-rule" />
              {siblings.length > 0 ? `Dans la gamme ${family.name}` : 'Autres lentilles de contact'}
            </p>
            <button
              type="button"
              className="link-editorial"
              onClick={onNavigateBack}
            >
              <span>Voir tout le catalogue</span>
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
                <span className="lens-related-cta">Voir la fiche technique →</span>
              </button>
            ))}
          </div>
        </div>
      </section>
    </article>
  );
}
