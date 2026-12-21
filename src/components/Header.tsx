import { useEffect, useState } from 'react';
import { getMegaMenus } from '../data/ophtalmic';
import { useLocale } from '../i18n/LocaleContext';

interface HeaderProps {
  routeKey: string;
  onNavigateTo: (selector: string) => void;
  onOpenOphtalbox: () => void;
  onOpenSearch: () => void;
}

type MegaKey = 'metiers' | 'produits' | 'innovation' | 'groupe';

export function Header({ routeKey, onNavigateTo, onOpenOphtalbox, onOpenSearch }: HeaderProps) {
  const { locale, setLocale, t } = useLocale();
  const megaMenus = getMegaMenus(locale);

  const [compact, setCompact] = useState(false);
  const [overDark, setOverDark] = useState(true);
  const [hiddenForScrollDriven, setHiddenForScrollDriven] = useState(false);
  const [openMega, setOpenMega] = useState<MegaKey | null>(null);
  const [hoveredIdx, setHoveredIdx] = useState<number>(0);
  const [isHoveringList, setIsHoveringList] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileSection, setMobileSection] = useState<MegaKey | null>(null);

  const openMenuTab = (key: MegaKey | null) => {
    setOpenMega(key);
    setHoveredIdx(0);
    setIsHoveringList(false);
  };

  useEffect(() => {
    const syncHeaderTheme = () => {
      setCompact(window.scrollY > 56);
      const probeY = 44;
      const themed = document.querySelectorAll<HTMLElement>('[data-header-theme]');
      let isDark = true;
      themed.forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.top <= probeY && rect.bottom > probeY) {
          isDark = el.dataset.headerTheme !== 'light';
        }
      });
      setOverDark(isDark);

      const hideZones = document.querySelectorAll<HTMLElement>('[data-header-hide="scroll-driven"]');
      let shouldHide = false;
      hideZones.forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.top <= probeY && rect.bottom > probeY + 60) {
          const isAtTopOfPage = window.scrollY < 48 && rect.top >= -48;
          if (!isAtTopOfPage) {
            shouldHide = true;
          }
        }
      });
      setHiddenForScrollDriven(shouldHide);
    };

    syncHeaderTheme();
    const rafId = window.requestAnimationFrame(syncHeaderTheme);
    const timerId = window.setTimeout(syncHeaderTheme, 120);
    window.addEventListener('scroll', syncHeaderTheme, { passive: true });
    window.addEventListener('resize', syncHeaderTheme, { passive: true });
    return () => {
      window.cancelAnimationFrame(rafId);
      window.clearTimeout(timerId);
      window.removeEventListener('scroll', syncHeaderTheme);
      window.removeEventListener('resize', syncHeaderTheme);
    };
  }, [routeKey]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpenMega(null);
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const activeMenu = openMega ? megaMenus[openMega] : null;
  const activePreviewIdx =
    activeMenu && hoveredIdx >= 0 && hoveredIdx < activeMenu.links.length ? hoveredIdx : 0;
  const activePreviewItem = activeMenu ? activeMenu.links[activePreviewIdx] : null;
  const useLightInk = overDark && !openMega && !mobileOpen;

  const handleInternalClick = (href: string, action?: 'ophtalbox') => {
    openMenuTab(null);
    setMobileOpen(false);
    if (action === 'ophtalbox') {
      onOpenOphtalbox();
      return;
    }
    if (href.startsWith('#') || href.startsWith('/')) {
      onNavigateTo(href);
    }
  };

  return (
    <>
      <header
        className={[
          'site-header',
          compact ? 'is-compact' : '',
          useLightInk ? 'is-over-dark' : 'is-over-light',
          openMega || mobileOpen ? 'is-mega-open' : '',
          hiddenForScrollDriven && !openMega && !mobileOpen ? 'is-scroll-hidden' : '',
        ]
          .filter(Boolean)
          .join(' ')}
        onMouseLeave={() => openMenuTab(null)}
      >
        <div className="header-inner">
          <a
            href="#hero"
            className="brand-logo-link"
            aria-label={t(
              'Ophtalmic Compagnie — Retour en haut de page',
              'Ophtalmic Compagnie — Back to top'
            )}
            onClick={(e) => {
              e.preventDefault();
              handleInternalClick('#hero');
            }}
          >
            <img
              src={
                useLightInk
                  ? '/images/brand/ophtalmic-logo-white.png?v=2'
                  : '/images/brand/ophtalmic-logo-dark.png?v=2'
              }
              alt="Ophtalmic Compagnie"
              className="brand-logo-img"
              width={215}
              height={43}
            />
          </a>

          <nav className="primary-nav" aria-label={t('Navigation principale', 'Primary navigation')}>
            <button
              type="button"
              className={`nav-item-btn ${openMega === 'metiers' ? 'is-active' : ''}`}
              aria-expanded={openMega === 'metiers'}
              aria-controls="mega-menu-panel"
              onMouseEnter={() => openMenuTab('metiers')}
              onClick={() => openMenuTab(openMega === 'metiers' ? null : 'metiers')}
            >
              {t('Nos pôles', 'Our Divisions')}
            </button>

            <button
              type="button"
              className={`nav-item-btn ${openMega === 'produits' ? 'is-active' : ''}`}
              aria-expanded={openMega === 'produits'}
              aria-controls="mega-menu-panel"
              onMouseEnter={() => openMenuTab('produits')}
              onClick={() => openMenuTab(openMega === 'produits' ? null : 'produits')}
            >
              {t('Nos produits', 'Our Products')}
            </button>

            <button
              type="button"
              className={`nav-item-btn ${openMega === 'innovation' ? 'is-active' : ''}`}
              aria-expanded={openMega === 'innovation'}
              aria-controls="mega-menu-panel"
              onMouseEnter={() => openMenuTab('innovation')}
              onClick={() => openMenuTab(openMega === 'innovation' ? null : 'innovation')}
            >
              {t('Innovation', 'Innovation')}
            </button>

            <a
              href="/actualites"
              className="nav-item-link"
              onMouseEnter={() => openMenuTab(null)}
              onClick={(e) => {
                e.preventDefault();
                handleInternalClick('/actualites');
              }}
            >
              {t('Actualités', 'News')}
            </a>

            <button
              type="button"
              className={`nav-item-btn ${openMega === 'groupe' ? 'is-active' : ''}`}
              aria-expanded={openMega === 'groupe'}
              aria-controls="mega-menu-panel"
              onMouseEnter={() => openMenuTab('groupe')}
              onClick={() => openMenuTab(openMega === 'groupe' ? null : 'groupe')}
            >
              {t('La Compagnie', 'The Company')}
            </button>
          </nav>

          <div className="header-right-actions" onMouseEnter={() => openMenuTab(null)}>
            <div className="header-icon-group">
              <button
                type="button"
                className="header-locator-btn"
                aria-label={t('Rechercher sur le site (⌘K)', 'Search the site (⌘K)')}
                data-tooltip={t('Rechercher', 'Search')}
                onClick={() => {
                  openMenuTab(null);
                  onOpenSearch();
                }}
              >
                <svg
                  viewBox="0 0 24 24"
                  width="17"
                  height="17"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.55"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <circle cx="11" cy="11" r="6.8" />
                  <path d="m19.5 19.5-3.8-3.8" />
                </svg>
              </button>

              <a
                href="/opticiens-partenaires"
                className={`header-locator-btn ${routeKey === '/opticiens-partenaires' ? 'is-active' : ''}`}
                aria-label={t('Opticiens partenaires', 'Partner Opticians')}
                data-tooltip={t('Opticiens partenaires', 'Partner Opticians')}
                onClick={(e) => {
                  e.preventDefault();
                  handleInternalClick('/opticiens-partenaires');
                }}
              >
                <svg
                  viewBox="0 0 24 24"
                  width="17"
                  height="17"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.55"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 1 1 13 0c0 5.4-6.5 11-6.5 11Z" />
                  <circle cx="12" cy="10" r="2.2" />
                </svg>
              </a>
            </div>

            <div className="lang-switch" role="group" aria-label={t('Changer de langue', 'Change language')}>
              <button
                type="button"
                className={`lang-switch-btn ${locale === 'fr' ? 'is-active' : ''}`}
                aria-pressed={locale === 'fr'}
                onClick={() => setLocale('fr')}
              >
                FR
              </button>
              <span className="lang-switch-sep" aria-hidden="true">/</span>
              <button
                type="button"
                className={`lang-switch-btn ${locale === 'en' ? 'is-active' : ''}`}
                aria-pressed={locale === 'en'}
                onClick={() => setLocale('en')}
              >
                EN
              </button>
            </div>
          </div>

          <div className="mobile-header-actions">
            {mobileOpen && (
              <button
                type="button"
                className="mobile-search-btn"
                aria-label={t('Rechercher sur le site', 'Search the site')}
                onClick={() => {
                  openMenuTab(null);
                  setMobileOpen(false);
                  setMobileSection(null);
                  onOpenSearch();
                }}
              >
                <svg
                  viewBox="0 0 24 24"
                  width="19"
                  height="19"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.55"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <circle cx="11" cy="11" r="6.8" />
                  <path d="m19.5 19.5-3.8-3.8" />
                </svg>
              </button>
            )}

            <button
              type="button"
              className={`mobile-menu-toggle ${mobileOpen ? 'is-open' : ''}`}
              aria-label={mobileOpen ? t('Fermer le menu', 'Close menu') : t('Ouvrir le menu', 'Open menu')}
              aria-expanded={mobileOpen}
              onClick={() => {
                openMenuTab(null);
                setMobileOpen((v) => !v);
              }}
            >
              <span />
              <span />
            </button>
          </div>
        </div>

        {/* Full-Width Luxury Editorial 3-Column Mega-Menu with Dynamic Hover Visual Stage */}
        <div
          id="mega-menu-panel"
          className={`mega-panel ${!compact ? 'is-top' : ''} ${activeMenu ? 'is-open' : ''}`}
          aria-hidden={!activeMenu}
        >
          {activeMenu && (
            <>
              <div className="mega-grid">
                {/* Col 1: Editorial Intro */}
                <div className="mega-col-intro">
                  <p className="eyebrow eyebrow--light">
                    <span className="eyebrow-rule" />
                    {activeMenu.eyebrow}
                  </p>
                  <h2 className="mega-summary-title">{activeMenu.label}</h2>
                  <p className="mega-summary-copy">{activeMenu.summary}</p>
                </div>

                {/* Col 2: Numbered Interactive Link Index */}
                <ul
                  className={`mega-links-list ${isHoveringList ? 'has-hover' : ''}`}
                  onMouseLeave={() => setIsHoveringList(false)}
                >
                  {activeMenu.links.map((item, idx) => {
                    const isFocused = isHoveringList && activePreviewIdx === idx;
                    const isStaticItem = !item.href && !item.action;
                    const rowContent = (
                      <>
                        <div className="mega-link-left">
                          <div>
                            <div className="mega-link-title">{item.label}</div>
                            {item.description && (
                              <p className="mega-link-desc">{item.description}</p>
                            )}
                          </div>
                        </div>
                        {(item.hoverLogo || isStaticItem) && (
                          <div className="mega-link-right">
                            {item.hoverLogo && (
                              <img
                                src={item.hoverLogo}
                                alt=""
                                aria-hidden="true"
                                className="mega-link-hover-logo"
                              />
                            )}
                            {isStaticItem && (
                              <span className="mega-link-soon">
                                {t('Bientôt disponible', 'Coming soon')}
                              </span>
                            )}
                          </div>
                        )}
                      </>
                    );

                    return (
                      <li key={item.label}>
                        {isStaticItem ? (
                          <div
                            className={`mega-link-row ${isFocused ? 'is-focused' : ''}`}
                            style={{ cursor: 'default' }}
                            onMouseEnter={() => {
                              setHoveredIdx(idx);
                              setIsHoveringList(true);
                            }}
                          >
                            {rowContent}
                          </div>
                        ) : item.action === 'ophtalbox' ||
                          item.href.startsWith('#') ||
                          item.href.startsWith('/') ? (
                          <button
                            type="button"
                            className={`mega-link-row ${isFocused ? 'is-focused' : ''}`}
                            onMouseEnter={() => {
                              setHoveredIdx(idx);
                              setIsHoveringList(true);
                            }}
                            onFocus={() => {
                              setHoveredIdx(idx);
                              setIsHoveringList(true);
                            }}
                            onClick={() => handleInternalClick(item.href, item.action)}
                          >
                            {rowContent}
                          </button>
                        ) : (
                          <a
                            href={item.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={`mega-link-row ${isFocused ? 'is-focused' : ''}`}
                            onMouseEnter={() => {
                              setHoveredIdx(idx);
                              setIsHoveringList(true);
                            }}
                            onFocus={() => {
                              setHoveredIdx(idx);
                              setIsHoveringList(true);
                            }}
                            onClick={() => openMenuTab(null)}
                          >
                            {rowContent}
                          </a>
                        )}
                      </li>
                    );
                  })}
                </ul>

                {/* Col 3: Dynamic Crossfade Visual Stage Synchronized with Hovered Link */}
                <figure className="mega-preview-figure">
                  <div className="mega-preview-stage">
                    {activeMenu.links.map((item, idx) => {
                      const imgSrc = item.previewImage ?? activeMenu.previewImage;
                      const imgAlt = item.previewCaption ?? item.label;
                      if (item.previewVideo) {
                        return (
                          <video
                            key={`${activeMenu.id}-${item.label}`}
                            src={item.previewVideo}
                            poster={imgSrc}
                            autoPlay
                            muted
                            loop
                            playsInline
                            preload="metadata"
                            aria-label={imgAlt}
                            className={`mega-preview-img ${activePreviewIdx === idx ? 'is-active' : ''}`}
                          />
                        );
                      }
                      return (
                        <img
                          key={`${activeMenu.id}-${item.label}`}
                          src={imgSrc}
                          alt={imgAlt}
                          className={`mega-preview-img ${activePreviewIdx === idx ? 'is-active' : ''}`}
                          decoding="async"
                        />
                      );
                    })}
                  </div>

                  <figcaption className="mega-preview-meta">
                    <span className="mega-preview-label">
                      {activePreviewItem?.label ?? activeMenu.label}
                    </span>
                    <span className="mega-preview-caption">
                      {activePreviewItem?.previewCaption ?? activeMenu.previewCaption}
                    </span>
                  </figcaption>
                </figure>
              </div>
            </>
          )}
        </div>
      </header>

      {/* Mega-Menu Backdrop */}
      <div
        className={`mega-backdrop ${openMega ? 'is-open' : ''}`}
        onClick={() => setOpenMega(null)}
        aria-hidden="true"
      />

      {/* Luminous Light Mobile Fullscreen Navigation Drawer */}
      <div className={`mobile-drawer ${mobileOpen ? 'is-open' : ''}`} aria-hidden={!mobileOpen}>
        <nav aria-label={t('Navigation mobile', 'Mobile navigation')}>
          <ul className="mobile-nav-list">
            {(['metiers', 'produits', 'innovation'] as MegaKey[]).map((key) => {
              const section = megaMenus[key];
              const isExpanded = mobileSection === key;
              return (
                <li key={key} className={`mobile-nav-group ${isExpanded ? 'is-expanded' : ''}`}>
                  <button
                    type="button"
                    className="mobile-nav-link"
                    style={{ width: '100%' }}
                    aria-expanded={isExpanded}
                    onClick={() => setMobileSection(isExpanded ? null : key)}
                  >
                    <span>{section.label}</span>
                    <span className="mobile-nav-toggle-icon" aria-hidden="true">
                      {isExpanded ? '−' : '+'}
                    </span>
                  </button>
                  {isExpanded && (
                    <ul className="mobile-subnav-list">
                      {section.links.map((item) => (
                        <li key={item.label}>
                          {!item.href && !item.action ? (
                            <span
                              className="mobile-subnav-link"
                              style={{ cursor: 'default' }}
                            >
                              <span style={{ opacity: 0.72 }}>{item.label}</span>
                              <span className="mobile-subnav-soon">
                                {t('Bientôt disponible', 'Coming soon')}
                              </span>
                            </span>
                          ) : item.action === 'ophtalbox' ||
                          item.href.startsWith('/') ||
                          item.href.startsWith('#') ? (
                            <button
                              type="button"
                              className="mobile-subnav-link"
                              onClick={() => {
                                setMobileSection(null);
                                handleInternalClick(item.href, item.action);
                              }}
                            >
                              <span>{item.label}</span>
                              <span aria-hidden="true">→</span>
                            </button>
                          ) : (
                            <a
                              href={item.href}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="mobile-subnav-link"
                              onClick={() => {
                                setMobileSection(null);
                                setMobileOpen(false);
                              }}
                            >
                              <span>{item.label}</span>
                              <span aria-hidden="true">↗</span>
                            </a>
                          )}
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              );
            })}

            <li>
              <a
                href="/actualites"
                className="mobile-nav-link"
                onClick={(e) => {
                  e.preventDefault();
                  setMobileSection(null);
                  handleInternalClick('/actualites');
                }}
              >
                <span>{t('Actualités', 'News')}</span>
                <span aria-hidden="true">→</span>
              </a>
            </li>

            <li className={`mobile-nav-group ${mobileSection === 'groupe' ? 'is-expanded' : ''}`}>
              <button
                type="button"
                className="mobile-nav-link"
                style={{ width: '100%' }}
                aria-expanded={mobileSection === 'groupe'}
                onClick={() => setMobileSection(mobileSection === 'groupe' ? null : 'groupe')}
              >
                <span>{t('La Compagnie', 'The Company')}</span>
                <span className="mobile-nav-toggle-icon" aria-hidden="true">
                  {mobileSection === 'groupe' ? '−' : '+'}
                </span>
              </button>
              {mobileSection === 'groupe' && (
                <ul className="mobile-subnav-list">
                  {megaMenus.groupe.links.map((item) => (
                    <li key={item.label}>
                      <button
                        type="button"
                        className="mobile-subnav-link"
                        onClick={() => {
                          setMobileSection(null);
                          handleInternalClick(item.href, item.action);
                        }}
                      >
                        <span>{item.label}</span>
                        <span aria-hidden="true">→</span>
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </li>

            <li>
              <a
                href="/contact"
                className="mobile-nav-link"
                onClick={(e) => {
                  e.preventDefault();
                  setMobileSection(null);
                  handleInternalClick('/contact');
                }}
              >
                <span>{t('Contact', 'Contact')}</span>
                <span aria-hidden="true">→</span>
              </a>
            </li>
          </ul>
        </nav>

        <div className="mobile-lang-row" role="group" aria-label={t('Changer de langue', 'Change language')}>
          <button
            type="button"
            className={`lang-switch-btn ${locale === 'fr' ? 'is-active' : ''}`}
            aria-pressed={locale === 'fr'}
            onClick={() => setLocale('fr')}
          >
            FR
          </button>
          <span className="lang-switch-sep" aria-hidden="true">/</span>
          <button
            type="button"
            className={`lang-switch-btn ${locale === 'en' ? 'is-active' : ''}`}
            aria-pressed={locale === 'en'}
            onClick={() => setLocale('en')}
          >
            EN
          </button>
        </div>

        <div>
          <p className="eyebrow eyebrow--light" style={{ marginBottom: '1.25rem' }}>
            <span className="eyebrow-rule" />
            {t('Conseil & réseau optique', 'Guidance & Eye Care Network')}
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
            <a
              href="/trouver-ma-solution"
              className="cta-luxury cta-luxury--dark"
              style={{ padding: '0.8rem 1.3rem' }}
              onClick={(e) => {
                e.preventDefault();
                setMobileSection(null);
                handleInternalClick('/trouver-ma-solution');
              }}
            >
              <span>{t('Ma solution visuelle', 'My visual solution')}</span>
              <span aria-hidden="true">→</span>
            </a>
            <a
              href="/opticiens-partenaires"
              className="cta-luxury cta-luxury--dark"
              style={{ padding: '0.8rem 1.3rem' }}
              onClick={(e) => {
                e.preventDefault();
                setMobileSection(null);
                handleInternalClick('/opticiens-partenaires');
              }}
            >
              <span>{t('Opticiens partenaires', 'Partner opticians')}</span>
              <span aria-hidden="true">→</span>
            </a>
            <a
              href="/annuaire-ophtalmologistes"
              className="cta-luxury cta-luxury--dark"
              style={{ padding: '0.8rem 1.3rem' }}
              onClick={(e) => {
                e.preventDefault();
                setMobileSection(null);
                handleInternalClick('/annuaire-ophtalmologistes');
              }}
            >
              <span>{t('Annuaire ophtalmologistes', 'Ophthalmologists directory')}</span>
              <span aria-hidden="true">→</span>
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
