import { useMemo, useState } from 'react';
import {
  CORRECTION_FILTERS,
  LENS_FAMILIES,
  type CorrectionFilter,
} from '../data/lentilles';
import { LentillesScrollHero } from '../components/LentillesScrollHero';

interface LentillesPageProps {
  onOpenOphtalbox: () => void;
  onOpenLens: (id: string) => void;
}

export function LentillesPage({ onOpenOphtalbox, onOpenLens }: LentillesPageProps) {
  const [correction, setCorrection] = useState<CorrectionFilter>('Toutes');

  const filteredFamilies = useMemo(() => {
    if (correction === 'Toutes') return LENS_FAMILIES;
    return LENS_FAMILIES.map((fam) => ({
      ...fam,
      products: fam.products.filter((p) => p.correctionKey.includes(correction)),
    })).filter((fam) => fam.products.length > 0);
  }, [correction]);

  const scrollToFamily = (id: string) => {
    const el = document.getElementById(`fam-${id}`);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="lens-page">
      {/* ── SPECTACULAR 4-ACT SCROLL-DRIVEN WEBGL2 CONTACTOLOGY HERO ──────── */}
      <LentillesScrollHero />

      {/* ── INTERACTIVE CORRECTION SELECTOR & QUICK-JUMP RIBBON ───────────── */}
      <section
        data-header-theme="light"
        className="section-white lens-selector-band"
        aria-label="Sélectionner une correction"
      >
        <div className="shell lens-selector-inner">
          <div className="lens-selector-head">
            <span className="eyebrow eyebrow--light">
              <span className="eyebrow-rule" />
              Correction visuelle
            </span>
          </div>

          <div className="lens-correction-pills" role="tablist" aria-label="Filtrer par amétropie">
            {CORRECTION_FILTERS.map((c) => {
              const active = correction === c;
              return (
                <button
                  key={c}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  className={`lens-corr-btn ${active ? 'is-active' : ''}`}
                  onClick={() => setCorrection(c)}
                >
                  {c}
                </button>
              );
            })}
          </div>

          <div className="lens-jump-strip lens-jump-strip--light">
            {LENS_FAMILIES.map((fam) => (
              <button
                key={fam.id}
                type="button"
                className="lens-jump-item lens-jump-item--light"
                onClick={() => scrollToFamily(fam.id)}
              >
                <span className="lens-jump-num">{fam.index}</span>
                <span>{fam.name.replace(/^Ophtalmic\s+/, '')}</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ── ARCHITECTURAL SHOWCASE BY FAMILY (7 CURATED CHAPTERS) ─────────── */}
      {filteredFamilies.map((fam) => {
        const themeClass =
          fam.accentTheme === 'dark'
            ? 'section-dark lens-family--dark'
            : fam.accentTheme === 'ivory'
              ? 'section-ivory lens-family--ivory'
              : 'section-white lens-family--light';

        return (
          <section
            key={fam.id}
            id={`fam-${fam.id}`}
            data-header-theme={fam.accentTheme === 'dark' ? 'dark' : 'light'}
            className={`lens-family-section ${themeClass}`}
            aria-labelledby={`fam-heading-${fam.id}`}
          >
            <div className="shell lens-family-grid">
              {/* Left Sticky Architectural Visual & Narrative */}
              <div className="lens-family-sticky">
                <div className="lens-family-meta">
                  <span className="lens-family-index">{fam.index}</span>
                  <span className="lens-family-badge">{fam.materialBadge}</span>
                </div>

                <h2 id={`fam-heading-${fam.id}`} className="lens-family-title">
                  {fam.name}
                </h2>
                <p className="lens-family-subtitle">{fam.subtitle}</p>
                <p className="lens-family-desc">{fam.description}</p>

                <div className="lens-family-visual">
                  {fam.video ? (
                    <video
                      src={fam.video}
                      poster={fam.image}
                      autoPlay
                      muted
                      loop
                      playsInline
                      preload="metadata"
                      aria-label={fam.name}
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
                    {String(fam.products.length).padStart(2, '0')} référence
                    {fam.products.length > 1 ? 's' : ''} dans cette gamme
                  </span>
                </div>

                <div className="lens-products-list">
                  {fam.products.map((prod) => (
                    <article
                      key={prod.id}
                      className="lens-product-tile is-clickable"
                      onClick={() => onOpenLens(prod.id)}
                    >
                      <div className="lens-tile-packshot">
                        <img
                          src={`/images/lentilles/${prod.id}.webp`}
                          alt={prod.name}
                          loading="lazy"
                          decoding="async"
                        />
                      </div>

                      <div className="lens-tile-content">
                        <div className="lens-tile-top">
                          <div className="lens-tile-tags">
                            <span className="lens-tile-renewal">{prod.renewal}</span>
                            <span className="lens-tile-material">{prod.material}</span>
                          </div>
                          <span className="lens-tile-correction">{prod.correction}</span>
                        </div>

                        <h3 className="lens-tile-name">{prod.name}</h3>
                        {prod.tagline && <p className="lens-tile-tagline">{prod.tagline}</p>}

                        <div className="lens-tile-actions">
                          <a
                            href={`/lentilles-de-contact/${prod.id}`}
                            className="lens-tile-link"
                            onClick={(e) => {
                              e.preventDefault();
                              e.stopPropagation();
                              onOpenLens(prod.id);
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

      {/* ── PROFESSIONAL CONTACTOLOGY ECOSYSTEM BAND ──────────────────────── */}
      <section
        data-header-theme="light"
        className="section-ivory lens-pro-band"
        aria-label="Outils professionnels contactologie"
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
              Commande rapide de l’ensemble des gammes de lentilles, suivi logistique et réassort.
            </p>
            <span className="lens-pro-cta">Accéder au portail ↗</span>
          </a>

          <a
            href="https://www.ophtalweb.fr"
            target="_blank"
            rel="noopener noreferrer"
            className="lens-pro-card"
          >
            <span className="eyebrow eyebrow--light">02 · Ophtalmologistes</span>
            <h3 className="lens-pro-title">OPHTALWEB</h3>
            <p className="lens-pro-desc">
              Calculateurs d’adaptation contactologique et commande de lentilles d’essai RX.
            </p>
            <span className="lens-pro-cta">Ouvrir OPHTALWEB ↗</span>
          </a>

          <button
            type="button"
            className="lens-pro-card lens-pro-card--dark"
            onClick={onOpenOphtalbox}
          >
            <span className="eyebrow">03 · Cabinet connecté</span>
            <h3 className="lens-pro-title">OPHTALBOX</h3>
            <p className="lens-pro-desc">
              Meuble connecté de lentilles d’essai avec recherche lumineuse et réassort automatisé.
            </p>
            <span className="lens-pro-cta">Voir la démonstration →</span>
          </button>
        </div>
      </section>
    </div>
  );
}
