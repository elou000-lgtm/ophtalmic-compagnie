import { useMemo, useState } from 'react';
import { getVerresData, type VerreCategory } from '../data/verres';
import { VerresScrollHero } from '../components/VerresScrollHero';
import { useLocale } from '../i18n/LocaleContext';

interface VerresPageProps {
  onOpenOphtalbox: () => void;
  onOpenVerre: (id: string) => void;
  onNavigateTo: (selector: string) => void;
}

export function VerresPage({ onOpenOphtalbox, onOpenVerre, onNavigateTo }: VerresPageProps) {
  const { locale, t } = useLocale();
  const [category, setCategory] = useState<VerreCategory>('Tous');

  const { filters, categoryLabels, families } = useMemo(
    () => getVerresData(locale),
    [locale]
  );

  const verresOnlyFilters = useMemo(
    () => filters.filter((c) => c !== 'Montures'),
    [filters]
  );

  const verresOnlyFamilies = useMemo(
    () => families.filter((f) => f.category !== 'Montures'),
    [families]
  );

  const filteredFamilies = useMemo(() => {
    if (category === 'Tous') return verresOnlyFamilies;
    return verresOnlyFamilies.filter((fam) => fam.category === category);
  }, [category, verresOnlyFamilies]);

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
        aria-label={t('Sélectionner une catégorie', 'Select a category')}
      >
        <div className="shell lens-selector-inner">
          <div className="lens-selector-head">
            <span className="eyebrow eyebrow--light">
              <span className="eyebrow-rule" />
              {t('Univers optique', 'Optical universe')}
            </span>
          </div>

          <div
            className="lens-correction-pills"
            role="tablist"
            aria-label={t('Filtrer par catégorie', 'Filter by category')}
          >
            {verresOnlyFilters.map((c) => {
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
                  {categoryLabels[c]}
                </button>
              );
            })}
          </div>

          <div className="lens-jump-strip lens-jump-strip--light">
            {verresOnlyFamilies.map((fam) => (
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
                    {String(fam.products.length).padStart(2, '0')}{' '}
                    {t(
                      `solution${fam.products.length > 1 ? 's' : ''} dans cet univers`,
                      `solution${fam.products.length > 1 ? 's' : ''} in this universe`
                    )}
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
                            <span className="lens-tile-renewal">
                              {categoryLabels[prod.category]}
                            </span>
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

      {/* ── PROFESSIONAL VISION ECOSYSTEM BAND ────────────────────────────── */}
      <section
        data-header-theme="light"
        className="section-ivory lens-pro-band"
        aria-label={t(
          'Outils professionnels verres et montures',
          'Professional tools for lenses and frames'
        )}
      >
        <div className="shell lens-pro-grid">
          <a
            href="https://www.ophtalmic-espace.fr/EspaceClient/"
            target="_blank"
            rel="noopener noreferrer"
            className="lens-pro-card"
          >
            <span className="eyebrow eyebrow--light">{t('01 · Opticiens', '01 · Opticians')}</span>
            <h3 className="lens-pro-title">E-SPACE Client</h3>
            <p className="lens-pro-desc">
              {t(
                'Commande en ligne 24h/24 de l’ensemble des verres Origine France Garantie et montures.',
                '24/7 online ordering for all Origine France Garantie lenses and frames.'
              )}
            </p>
            <span className="lens-pro-cta">{t('Accéder au portail ↗', 'Access the portal ↗')}</span>
          </a>

          <button
            type="button"
            className="lens-pro-card"
            onClick={() => onNavigateTo('/innovation')}
          >
            <span className="eyebrow eyebrow--light">
              {t('02 · Laboratoire Villepinte', '02 · Villepinte Laboratory')}
            </span>
            <h3 className="lens-pro-title">Ophtalmic Vision</h3>
            <p className="lens-pro-desc">
              {t(
                'Surfaçage Freeform point par point, traitements antireflet et contrôle métrologique unitaire.',
                'Point-by-point Freeform surfacing, anti-reflective coatings, and individual metrological inspection.'
              )}
            </p>
            <span className="lens-pro-cta">
              {t('Découvrir le laboratoire →', 'Discover the laboratory →')}
            </span>
          </button>

          <button
            type="button"
            className="lens-pro-card lens-pro-card--dark"
            onClick={onOpenOphtalbox}
          >
            <span className="eyebrow">
              {t('03 · Écosystème connecté', '03 · Connected ecosystem')}
            </span>
            <h3 className="lens-pro-title">OPHTALBOX</h3>
            <p className="lens-pro-desc">
              {t(
                'Accès unifié aux outils d’accompagnement optique, mesures 3D Dynami OSM et services pro.',
                'Unified access to optical support tools, Dynami OSM 3D measurements, and professional services.'
              )}
            </p>
            <span className="lens-pro-cta">
              {t('Voir la démonstration →', 'Watch the demonstration →')}
            </span>
          </button>
        </div>
      </section>
    </div>
  );
}
