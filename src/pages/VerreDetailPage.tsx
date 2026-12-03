import { VERRE_FAMILIES, type VerreFamily, type VerreProduct } from '../data/verres';
import { VERRES_DETAILS } from '../data/verresDetails';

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
  const detail = VERRES_DETAILS[product.id];
  const paragraphs = detail?.paragraphs ?? [];
  const advantages = detail?.advantages ?? [];
  const guarantees = detail?.guarantees ?? [];

  const siblings = family.products.filter((p) => p.id !== product.id).slice(0, 6);
  const related =
    siblings.length > 0
      ? siblings
      : VERRE_FAMILIES.flatMap((f) => f.products)
          .filter((p) => p.id !== product.id)
          .slice(0, 3);

  return (
    <article className="verre-detail-page" aria-labelledby="verre-detail-title">
      {/* ── CINEMATIC DARK ARCHITECTURAL HERO WITH AMBIENT BACKDROP ───────── */}
      <header className="section-dark verre-hero" data-header-theme="dark">
        <div className="verre-hero-backdrop" aria-hidden="true">
          <img
            src={family.image}
            alt=""
            style={family.imagePosition ? { objectPosition: family.imagePosition } : undefined}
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
              <span>Tous les verres et montures</span>
            </button>

            <span className="lens-detail-fam-label">
              {family.index} · {family.name}
            </span>
          </div>

          <div className="verre-hero-grid">
            <div className="verre-hero-copy">
              <div className="lens-detail-badges">
                <span className="lens-tile-renewal">{product.category}</span>
                <span className="lens-tile-material">{family.materialBadge}</span>
              </div>

              <h1 id="verre-detail-title" className="verre-hero-title">
                {product.name}
              </h1>

              {(detail?.subtitle || product.subtitle) && (
                <p className="verre-hero-subtitle">
                  {detail?.subtitle || product.subtitle}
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
                  <span>Commander sur E-SPACE Client</span>
                  <span className="cta-arrow" aria-hidden="true">↗</span>
                </a>

                <button
                  type="button"
                  className="news-action-ghost"
                  onClick={onOpenOphtalbox}
                >
                  <span>Accès Ophtalbox</span>
                  <span aria-hidden="true">→</span>
                </button>
              </div>
            </div>

            {/* Gallery Pedestal Vitrine */}
            <div className="verre-hero-vitrine">
              <div className="verre-vitrine-frame">
                <div className="verre-vitrine-stage">
                  <img
                    src={product.image}
                    alt={product.name}
                    loading="eager"
                    decoding="async"
                  />
                </div>
                <div className="verre-vitrine-caption">
                  <span>Ophtalmic Vision</span>
                  <span>{product.category}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* ── ARCHITECTURAL KEY SPECS RIBBON ────────────────────────────────── */}
      <section className="section-ivory verre-ribbon" data-header-theme="light" aria-label="Repères techniques">
        <div className="shell verre-ribbon-grid">
          <div className="verre-ribbon-item">
            <span className="verre-ribbon-label">01 · Univers</span>
            <span className="verre-ribbon-val">{family.name}</span>
          </div>
          <div className="verre-ribbon-item">
            <span className="verre-ribbon-label">02 · Signature</span>
            <span className="verre-ribbon-val">{family.materialBadge}</span>
          </div>
          <div className="verre-ribbon-item">
            <span className="verre-ribbon-label">03 · Qualité</span>
            <span className="verre-ribbon-val">Contrôle métrologique unitaire</span>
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
                Présentation officielle
              </p>
              <h2 className="verre-body-heading">
                La haute précision <em>au service du regard.</em>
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
                Plus produit &amp; bénéfices clés
              </p>
              {advantages.length > 0 && (
                <span className="verre-benefits-count">
                  {String(advantages.length).padStart(2, '0')} atouts majeurs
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
                  <p className="verre-benefit-text">{family.description}</p>
                </div>
                <div className="verre-benefit-card">
                  <span className="verre-benefit-num">02</span>
                  <p className="verre-benefit-text">
                    Disponible sur commande pour les opticiens partenaires via le portail E-SPACE Client.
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
                  Engagements Ophtalmic Vision
                </p>
                <h2 className="verre-guarantees-title">
                  Nos garanties &amp; <em>services.</em>
                </h2>
              </div>

              <a
                href="https://www.ophtalmic-espace.fr/EspaceClient/"
                target="_blank"
                rel="noopener noreferrer"
                className="link-editorial"
                style={{ color: '#ffffff' }}
              >
                <span>Commander sur E-SPACE Client</span>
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
                Dans le même univers · {family.name}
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
                  <span className="lens-related-meta">{rel.category}</span>
                  <h3 className="lens-related-name">{rel.name}</h3>
                  <span className="lens-related-cta">Découvrir →</span>
                </button>
              ))}
            </div>
          </div>
        </section>
      )}
    </article>
  );
}
