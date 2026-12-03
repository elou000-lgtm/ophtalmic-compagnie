import { useEffect, useState } from 'react';
import { MEGA_MENUS, siteUrl } from '../data/ophtalmic';

interface HeaderProps {
  routeKey: string;
  onNavigateTo: (selector: string) => void;
  onOpenOphtalbox: () => void;
}

type MegaKey = keyof typeof MEGA_MENUS;

export function Header({ routeKey, onNavigateTo, onOpenOphtalbox }: HeaderProps) {
  const [compact, setCompact] = useState(false);
  const [overDark, setOverDark] = useState(true);
  const [openMega, setOpenMega] = useState<MegaKey | null>(null);
  const [hoveredIdx, setHoveredIdx] = useState<number>(0);
  const [isHoveringList, setIsHoveringList] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [lang, setLang] = useState<'fr' | 'en'>(() => {
    try {
      return window.localStorage.getItem('ophtalmic-lang') === 'en' ? 'en' : 'fr';
    } catch {
      return 'fr';
    }
  });

  const handleSelectLang = (next: 'fr' | 'en') => {
    setLang(next);
    document.documentElement.lang = next;
    try {
      window.localStorage.setItem('ophtalmic-lang', next);
    } catch {
      // ignore storage errors
    }
  };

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

  const activeMenu = openMega ? MEGA_MENUS[openMega] : null;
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
        ]
          .filter(Boolean)
          .join(' ')}
        onMouseLeave={() => openMenuTab(null)}
      >
        <div className="header-inner">
          <a
            href="#hero"
            className="brand-logo-link"
            aria-label="Ophtalmic Compagnie — Retour en haut de page"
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

          <nav className="primary-nav" aria-label="Navigation principale">
            <button
              type="button"
              className={`nav-item-btn ${openMega === 'metiers' ? 'is-active' : ''}`}
              aria-expanded={openMega === 'metiers'}
              aria-controls="mega-menu-panel"
              onMouseEnter={() => openMenuTab('metiers')}
              onClick={() => openMenuTab(openMega === 'metiers' ? null : 'metiers')}
            >
              Nos métiers
            </button>

            <button
              type="button"
              className={`nav-item-btn ${openMega === 'produits' ? 'is-active' : ''}`}
              aria-expanded={openMega === 'produits'}
              aria-controls="mega-menu-panel"
              onMouseEnter={() => openMenuTab('produits')}
              onClick={() => openMenuTab(openMega === 'produits' ? null : 'produits')}
            >
              Nos produits
            </button>

            <button
              type="button"
              className={`nav-item-btn ${openMega === 'innovation' ? 'is-active' : ''}`}
              aria-expanded={openMega === 'innovation'}
              aria-controls="mega-menu-panel"
              onMouseEnter={() => openMenuTab('innovation')}
              onClick={() => openMenuTab(openMega === 'innovation' ? null : 'innovation')}
            >
              Innovation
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
              Actualités
            </a>

            <button
              type="button"
              className={`nav-item-btn ${openMega === 'groupe' ? 'is-active' : ''}`}
              aria-expanded={openMega === 'groupe'}
              aria-controls="mega-menu-panel"
              onMouseEnter={() => openMenuTab('groupe')}
              onClick={() => openMenuTab(openMega === 'groupe' ? null : 'groupe')}
            >
              La Compagnie
            </button>
          </nav>

          <div className="header-right-actions" onMouseEnter={() => openMenuTab(null)}>
            <div className="lang-switch" role="group" aria-label="Changer de langue">
              <button
                type="button"
                className={`lang-switch-btn ${lang === 'fr' ? 'is-active' : ''}`}
                aria-pressed={lang === 'fr'}
                onClick={() => handleSelectLang('fr')}
              >
                FR
              </button>
              <span className="lang-switch-sep" aria-hidden="true">/</span>
              <button
                type="button"
                className={`lang-switch-btn ${lang === 'en' ? 'is-active' : ''}`}
                aria-pressed={lang === 'en'}
                onClick={() => handleSelectLang('en')}
              >
                EN
              </button>
            </div>
          </div>

          <button
            type="button"
            className={`mobile-menu-toggle ${mobileOpen ? 'is-open' : ''}`}
            aria-label={mobileOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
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
                        <span className="mega-link-arrow" aria-hidden="true">
                          {item.action === 'ophtalbox' || item.href.startsWith('#') ? '→' : '↗'}
                        </span>
                      </>
                    );

                    return (
                      <li key={item.label}>
                        {item.action === 'ophtalbox' ||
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
        <nav aria-label="Navigation mobile">
          <ul className="mobile-nav-list">
            <li>
              <button
                type="button"
                className="mobile-nav-link"
                style={{ width: '100%' }}
                onClick={() => handleInternalClick('#metiers')}
              >
                <span>Nos métiers</span>
                <span aria-hidden="true">→</span>
              </button>
            </li>
            <li>
              <button
                type="button"
                className="mobile-nav-link"
                style={{ width: '100%' }}
                onClick={() => handleInternalClick('#produits')}
              >
                <span>Nos produits</span>
                <span aria-hidden="true">→</span>
              </button>
            </li>
            <li>
              <button
                type="button"
                className="mobile-nav-link"
                style={{ width: '100%' }}
                onClick={() => handleInternalClick('#innovation')}
              >
                <span>Innovation</span>
                <span aria-hidden="true">→</span>
              </button>
            </li>
            <li>
              <a
                href="/actualites"
                className="mobile-nav-link"
                onClick={(e) => {
                  e.preventDefault();
                  handleInternalClick('/actualites');
                }}
              >
                <span>Actualités</span>
                <span aria-hidden="true">→</span>
              </a>
            </li>
            <li>
              <a
                href={siteUrl('/L-entreprise/Historique/')}
                target="_blank"
                rel="noopener noreferrer"
                className="mobile-nav-link"
                onClick={() => setMobileOpen(false)}
              >
                <span>La Compagnie</span>
                <span aria-hidden="true">↗</span>
              </a>
            </li>
          </ul>
        </nav>

        <div className="mobile-lang-row" role="group" aria-label="Changer de langue">
          <button
            type="button"
            className={`lang-switch-btn ${lang === 'fr' ? 'is-active' : ''}`}
            aria-pressed={lang === 'fr'}
            onClick={() => handleSelectLang('fr')}
          >
            FR
          </button>
          <span className="lang-switch-sep" aria-hidden="true">/</span>
          <button
            type="button"
            className={`lang-switch-btn ${lang === 'en' ? 'is-active' : ''}`}
            aria-pressed={lang === 'en'}
            onClick={() => handleSelectLang('en')}
          >
            EN
          </button>
        </div>

        <div>
          <p className="eyebrow eyebrow--light" style={{ marginBottom: '1.25rem' }}>
            <span className="eyebrow-rule" />
            Accès directs professionnels
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
            <a
              href="https://www.ophtalmic-espace.fr"
              target="_blank"
              rel="noopener noreferrer"
              className="cta-luxury cta-luxury--dark"
              style={{ padding: '0.8rem 1.3rem' }}
            >
              <span>E-SPACE</span>
              <span aria-hidden="true">↗</span>
            </a>
            <a
              href="https://www.ophtalweb.fr"
              target="_blank"
              rel="noopener noreferrer"
              className="cta-luxury cta-luxury--dark"
              style={{ padding: '0.8rem 1.3rem' }}
            >
              <span>OPHTALWEB</span>
              <span aria-hidden="true">↗</span>
            </a>
            <a
              href="https://epharma.ophtalmic.fr"
              target="_blank"
              rel="noopener noreferrer"
              className="cta-luxury cta-luxury--dark"
              style={{ padding: '0.8rem 1.3rem' }}
            >
              <span>E-PHARMA</span>
              <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
