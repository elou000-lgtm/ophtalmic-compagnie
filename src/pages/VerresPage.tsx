import { useMemo, useState } from 'react';
import {
  VERRE_FAMILIES,
  VERRE_FILTERS,
  type VerreCategory,
} from '../data/verres';
import { VerresScrollHero } from '../components/VerresScrollHero';

interface VerresPageProps {
  onOpenOphtalbox: () => void;
  onOpenVerre: (id: string) => void;
  onNavigateTo: (selector: string) => void;
}

const VERRES_ONLY_FILTERS = VERRE_FILTERS.filter((c) => c !== 'Montures');
const VERRES_ONLY_FAMILIES = VERRE_FAMILIES.filter((f) => f.category !== 'Montures');

export function VerresPage({ onOpenOphtalbox, onOpenVerre, onNavigateTo }: VerresPageProps) {
  const [category, setCategory] = useState<VerreCategory>('Tous');

  const filteredFamilies = useMemo(() => {
    if (category === 'Tous') return VERRES_ONLY_FAMILIES;
    return VERRES_ONLY_FAMILIES.filter((fam) => fam.category === category);
  }, [category]);

  const scrollToFamily = (id: string) => {
    const el = document.getElementById(`verre-fam-${id}`);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="lens-page">
      {/* ── SPECTACULAR 4-ACT SCROLL-DRIVEN WEBGL2 VERRES & MONTURES HERO ─── */}
      <VerresScrollHero />

      {/* ── CENTERED CATEGORY SELECTOR & QUICK-JUMP RIBBON ────────────────── */}
      <section
        data-header-theme="light"
        className="section-white lens-selector-band"
        aria-label="Sélectionner une catégorie"
      >
        <div className="shell lens-selector-inner">
          <div className="lens-selector-head">
            <span className="eyebrow eyebrow--light">
              <span className="eyebrow-rule" />
              Univers optique
            </span>
          </div>

          <div className="lens-correction-pills" role="tablist" aria-label="Filtrer par catégorie">
            {VERRES_ONLY_FILTERS.map((c) => {
              const active = category === c;
              return (
                <button
                  key={c}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  className={`lens-corr-btn ${active ? 'is-active' : ''}`}
                  onClick={() => setCategory(c)}
                >
                  {c}
                </button>
              );
            })}
          </div>

          <div className="lens-jump-strip lens-jump-strip--light">
            {VERRES_ONLY_FAMILIES.map((fam) => (
              <button
                key={fam.id}
                type="button"
                className="lens-jump-item lens-jump-item--light"
                onClick={() => scrollToFamily(fam.id)}
              >
                <span className="lens-jump-num">{fam.index}</span>
                <span>{fam.name}</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ── ARCHITECTURAL SHOWCASE BY CATEGORY (5 CURATED CHAPTERS) ───────── */}
      {filteredFamilies.map((fam) => {
        const themeClass =
          fam.accentTheme === 'dark'
            ? 'section-dark lens-family--dark'
            : fam.accentTheme === 'ivory'
              ? 'section-ivory lens-family--light'
              : 'section-white lens-family--light';

        return (
          <section
            key={fam.id}
            id={`verre-fam-${fam.id}`}
            data-header-theme={fam.accentTheme === 'dark' ? 'dark' : 'light'}
            className={`lens-family-section ${themeClass}`}
            aria-labelledby={`verre-fam-heading-${fam.id}`}
          >
            <div className="shell lens-family-grid">
              {/* Left Sticky Architectural Visual & Narrative */}
              <div className="lens-family-sticky">
                <div className="lens-family-meta">
                  <span className="lens-family-index">{fam.index}</span>
                  <span className="lens-family-badge">{fam.materialBadge}</span>
                </div>

                <h2 id={`verre-fam-heading-${fam.id}`} className="lens-family-title">
                  {fam.name}
                </h2>
                <p className="lens-family-subtitle">{fam.subtitle}</p>
                <p className="lens-family-desc">{fam.description}</p>

                <div className="lens-family-visual">
                  {fam.video ? (
                    <video
                      src={fam.video}
                      autoPlay
                      muted
                      loop
                      playsInline
                      preload="metadata"
                      style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                    />
                  ) : (
                    <img
                      src={fam.image}
                      alt={fam.name}
                      style={
                        fam.imagePosition ? { objectPosition: fam.imagePosition } : undefined
                      }
                      loading="lazy"
                      decoding="async"
                    />
                  )}
                </div>
              </div>

              {/* Right Interactive Product Cards */}
              <div className="lens-products-column">
                <div className="lens-products-head">
                  <span className="lens-products-kicker">
                    {String(fam.products.length).padStart(2, '0')} solution
                    {fam.products.length > 1 ? 's' : ''} dans cet univers
                  </span>
                </div>

                <div className="lens-products-list">
                  {fam.products.map((prod) => (
                    <article
                      key={prod.id}
                      className="lens-product-tile is-clickable"
                      onClick={() => onOpenVerre(prod.id)}
                    >
                      <div className="lens-tile-packshot">
                        <img
                          src={prod.image}
                          alt={prod.name}
                          loading="lazy"
                          decoding="async"
                        />
                      </div>

                      <div className="lens-tile-content">
                        <div className="lens-tile-top">
                          <div className="lens-tile-tags">
                            <span className="lens-tile-renewal">{prod.category}</span>
                            <span className="lens-tile-material">Ophtalmic Vision</span>
                          </div>
                        </div>

                        <h3 className="lens-tile-name">{prod.name}</h3>
                        {prod.subtitle && <p className="lens-tile-tagline">{prod.subtitle}</p>}

                        <div className="lens-tile-actions">
                          <a
                            href={`/verres-et-montures/${prod.id}`}
                            className="lens-tile-link"
                            onClick={(e) => {
                              e.preventDefault();
                              e.stopPropagation();
                              onOpenVerre(prod.id);
                            }}
                          >
                            <span>Voir la fiche produit</span>
                            <span aria-hidden="true">→</span>
                          </a>
                          <a
                            href="https://www.ophtalmic-espace.fr/EspaceClient/"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="lens-tile-link lens-tile-link--subtle"
                            onClick={(e) => e.stopPropagation()}
                          >
                            <span>Commander sur E-SPACE</span>
                            <span aria-hidden="true">↗</span>
                          </a>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            </div>
          </section>
        );
      })}

      {/* ── PROFESSIONAL VISION ECOSYSTEM BAND ────────────────────────────── */}
      <section
        data-header-theme="light"
        className="section-ivory lens-pro-band"
        aria-label="Outils professionnels verres et montures"
      >
        <div className="shell lens-pro-grid">
          <a
            href="https://www.ophtalmic-espace.fr/EspaceClient/"
            target="_blank"
            rel="noopener noreferrer"
            className="lens-pro-card"
          >
            <span className="eyebrow eyebrow--light">01 · Opticiens</span>
            <h3 className="lens-pro-title">E-SPACE Client</h3>
            <p className="lens-pro-desc">
              Commande en ligne 24h/24 de l’ensemble des verres Origine France Garantie et montures.
            </p>
            <span className="lens-pro-cta">Accéder au portail ↗</span>
          </a>

          <button
            type="button"
            className="lens-pro-card"
            onClick={() => onNavigateTo('/innovation')}
          >
            <span className="eyebrow eyebrow--light">02 · Laboratoire Villepinte</span>
            <h3 className="lens-pro-title">Ophtalmic Vision</h3>
            <p className="lens-pro-desc">
              Surfaçage Freeform point par point, traitements antireflet et contrôle métrologique unitaire.
            </p>
            <span className="lens-pro-cta">Découvrir le laboratoire →</span>
          </button>

          <button
            type="button"
            className="lens-pro-card lens-pro-card--dark"
            onClick={onOpenOphtalbox}
          >
            <span className="eyebrow">03 · Écosystème connecté</span>
            <h3 className="lens-pro-title">OPHTALBOX</h3>
            <p className="lens-pro-desc">
              Accès unifié aux outils d’accompagnement optique, mesures 3D Dynami OSM et services pro.
            </p>
            <span className="lens-pro-cta">Voir la démonstration →</span>
          </button>
        </div>
      </section>
    </div>
  );
}
