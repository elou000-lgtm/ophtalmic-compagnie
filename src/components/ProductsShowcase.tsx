import { useState } from 'react';
import { PRODUCT_CATEGORIES } from '../data/ophtalmic';

interface ProductsShowcaseProps {
  onNavigateTo?: (selector: string) => void;
}

export function ProductsShowcase({ onNavigateTo }: ProductsShowcaseProps) {
  const [activeId, setActiveId] = useState<string>(PRODUCT_CATEGORIES[0].id);

  return (
    <section
      id="produits"
      data-header-theme="light"
      className="section-ivory products-section"
      aria-labelledby="products-heading"
    >
      <div className="shell">
        <div className="section-header-split">
          <div className="reveal-fade">
            <p className="eyebrow" style={{ marginBottom: '1.35rem' }}>
              <span className="eyebrow-rule" />
              Innovation & Produits
            </p>
            <h2 id="products-heading" className="display-lg">
              L’ingénierie optique dans chaque discipline.
            </h2>
          </div>

          <p className="body-copy reveal-fade" style={{ maxWidth: '450px' }}>
            Une collection complète d’équipements visuels et cliniques pensés pour offrir aux
            professionnels précision, fiabilité et liberté d’adaptation.
          </p>
        </div>

        <div className="products-showcase">
          {/* Sticky Luxury Visual Stage (Desktop) */}
          <div className="products-stage-sticky reveal-fade">
            <div className="products-stage-frame">
              {PRODUCT_CATEGORIES.map((cat) => (
                <img
                  key={cat.id}
                  src={cat.image}
                  alt={cat.imageAlt}
                  className={`products-stage-img ${cat.id === activeId ? 'is-active' : ''}`}
                  loading="lazy"
                  decoding="async"
                />
              ))}
            </div>
          </div>

          {/* Architectural Category Index */}
          <div className="products-index-list" role="tablist" aria-label="Catégories de produits">
            {PRODUCT_CATEGORIES.map((cat) => {
              const isActive = cat.id === activeId;
              return (
                <div
                  key={cat.id}
                  className={`product-row ${isActive ? 'is-active' : ''}`}
                  onMouseEnter={() => setActiveId(cat.id)}
                >
                  <button
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    className="product-row-head"
                    style={{ width: '100%' }}
                    onClick={() => setActiveId(cat.id)}
                  >
                    <span className="product-row-left">
                      <span className="product-row-num">{cat.index}</span>
                      <span className="product-row-title">{cat.title}</span>
                    </span>
                    <span aria-hidden="true" style={{ fontSize: '0.85rem', opacity: isActive ? 1 : 0.4 }}>
                      {isActive ? '—' : '+'}
                    </span>
                  </button>

                  <div className="product-row-body">
                    <div className="product-row-inner">
                      <img
                        src={cat.image}
                        alt={cat.imageAlt}
                        className="product-row-mobile-img"
                        loading="lazy"
                        decoding="async"
                      />
                      <p className="product-row-desc">{cat.description}</p>
                      {cat.href.startsWith('/') && onNavigateTo ? (
                        <a
                          href={cat.href}
                          className="link-editorial"
                          onClick={(e) => {
                            e.preventDefault();
                            onNavigateTo(cat.href);
                          }}
                        >
                          <span>Découvrir la gamme</span>
                          <span className="arrow-icon" aria-hidden="true">→</span>
                        </a>
                      ) : (
                        <a
                          href={cat.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="link-editorial"
                        >
                          <span>Découvrir la gamme</span>
                          <span className="arrow-icon" aria-hidden="true">↗</span>
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
