import { useMemo, useState } from 'react';
import { getLentillesData, type CorrectionFilter } from '../data/lentilles';
import { LentillesScrollHero } from '../components/LentillesScrollHero';
import { useLocale } from '../i18n/LocaleContext';

interface LentillesPageProps {
  onOpenOphtalbox: () => void;
  onOpenLens: (id: string) => void;
}

export function LentillesPage({ onOpenOphtalbox, onOpenLens }: LentillesPageProps) {
  const { locale, t } = useLocale();
  const { correctionFilters, correctionFilterLabels, families } = getLentillesData(locale);
  const [correction, setCorrection] = useState<CorrectionFilter>('Toutes');

  const filteredFamilies = useMemo(() => {
    if (correction === 'Toutes') return families;
    return families
      .map((fam) => ({
        ...fam,
        products: fam.products.filter((p) => p.correctionKey.includes(correction)),
      }))
      .filter((fam) => fam.products.length > 0);
  }, [correction, families]);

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
        aria-label={t('Sélectionner une correction', 'Select a visual correction')}
      >
        <div className="shell lens-selector-inner">
          <div className="lens-selector-head">
            <span className="eyebrow eyebrow--light">
              <span className="eyebrow-rule" />
              {t('Correction visuelle', 'Visual correction')}
            </span>
          </div>

          <div
            className="lens-correction-pills"
            role="tablist"
            aria-label={t('Filtrer par amétropie', 'Filter by visual correction')}
          >
            {correctionFilters.map((c) => {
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
                  {correctionFilterLabels[c]}
                </button>
              );
            })}
          </div>

          <div className="lens-jump-strip lens-jump-strip--light">
            {families.map((fam) => (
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
                    {String(fam.products.length).padStart(2, '0')}{' '}
                    {t(
                      `référence${fam.products.length > 1 ? 's' : ''} dans cette gamme`,
                      `reference${fam.products.length > 1 ? 's' : ''} in this range`
                    )}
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
                            <span>{t('Voir la fiche produit', 'View product sheet')}</span>
                            <span aria-hidden="true">→</span>
                          </a>
                          <a
                            href="https://www.ophtalmic-espace.fr/EspaceClient/"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="lens-tile-link lens-tile-link--subtle"
                            onClick={(e) => e.stopPropagation()}
                          >
                            <span>{t('Commander sur E-SPACE', 'Order on E-SPACE')}</span>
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
        aria-label={t('Outils professionnels contactologie', 'Professional contactology tools')}
      >
        <div className="shell lens-pro-grid">
          <a
            href="https://www.ophtalmic-espace.fr/EspaceClient/"
            target="_blank"
            rel="noopener noreferrer"
            className="lens-pro-card"
          >
            <span className="eyebrow eyebrow--light">{t('01 · Opticiens', '01 · Opticians')}</span>
            <h3 className="lens-pro-title">{t('E-SPACE Client', 'E-SPACE Client Portal')}</h3>
            <p className="lens-pro-desc">
              {t(
                'Commande rapide de l’ensemble des gammes de lentilles, suivi logistique et réassort.',
                'Fast ordering across all contact lens ranges, logistics tracking and replenishment.'
              )}
            </p>
            <span className="lens-pro-cta">{t('Accéder au portail ↗', 'Access portal ↗')}</span>
          </a>

          <a
            href="https://www.ophtalweb.fr"
            target="_blank"
            rel="noopener noreferrer"
            className="lens-pro-card"
          >
            <span className="eyebrow eyebrow--light">
              {t('02 · Ophtalmologistes', '02 · Ophthalmologists')}
            </span>
            <h3 className="lens-pro-title">OPHTALWEB</h3>
            <p className="lens-pro-desc">
              {t(
                'Calculateurs d’adaptation contactologique et commande de lentilles d’essai RX.',
                'Contact lens fitting calculators and custom RX trial lens ordering.'
              )}
            </p>
            <span className="lens-pro-cta">{t('Ouvrir OPHTALWEB ↗', 'Open OPHTALWEB ↗')}</span>
          </a>

          <button
            type="button"
            className="lens-pro-card lens-pro-card--dark"
            onClick={onOpenOphtalbox}
          >
            <span className="eyebrow">
              {t('03 · Cabinet connecté', '03 · Connected practice')}
            </span>
            <h3 className="lens-pro-title">OPHTALBOX</h3>
            <p className="lens-pro-desc">
              {t(
                'Meuble connecté de lentilles d’essai avec recherche lumineuse et réassort automatisé.',
                'Connected trial lens cabinet with illuminated search and automated replenishment.'
              )}
            </p>
            <span className="lens-pro-cta">
              {t('Voir la démonstration →', 'View demonstration →')}
            </span>
          </button>
        </div>
      </section>
    </div>
  );
}
