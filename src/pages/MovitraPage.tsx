import { useEffect, useMemo, useRef, useState } from 'react';
import {
  MOVITRA_COLLECTIONS,
  MOVITRA_FRAMES,
  type MovitraCollectionMeta,
  type MovitraFrame,
  type MovitraType,
} from '../data/movitra';
import { useLocale } from '../i18n/LocaleContext';
import { MovitraMotusScroll } from '../components/MovitraMotusScroll';

interface MovitraCollectionRailProps {
  index: string;
  collection: MovitraCollectionMeta;
  frames: MovitraFrame[];
  locale: 'fr' | 'en';
  onSelectFrame: (frame: MovitraFrame) => void;
}

function MovitraCollectionRail({
  index,
  collection,
  frames,
  locale,
  onSelectFrame,
}: MovitraCollectionRailProps) {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(frames.length > 4);
  const [progress, setProgress] = useState(0);

  const syncScrollState = () => {
    const el = trackRef.current;
    if (!el) return;
    const maxScroll = Math.max(0, el.scrollWidth - el.clientWidth);
    setCanPrev(el.scrollLeft > 8);
    setCanNext(el.scrollLeft < maxScroll - 8);
    setProgress(maxScroll > 0 ? Math.min(1, el.scrollLeft / maxScroll) : 1);
  };

  useEffect(() => {
    syncScrollState();
    window.addEventListener('resize', syncScrollState);
    return () => window.removeEventListener('resize', syncScrollState);
  }, [frames.length]);

  const slideBy = (dir: -1 | 1) => {
    const el = trackRef.current;
    if (!el) return;
    const step = Math.max(280, Math.round(el.clientWidth * 0.78));
    el.scrollBy({ left: dir * step, behavior: 'smooth' });
  };

  const title = locale === 'fr' ? collection.labelFr : collection.labelEn;
  const tagline = locale === 'fr' ? collection.taglineFr : collection.taglineEn;

  return (
    <div id={`mvt-col-${collection.id}`} className="mvt-rail-block">
      <div className="mvt-rail-head">
        <div className="mvt-rail-title-wrap">
          <div className="mvt-rail-kicker">
            <span className="mvt-rail-index">{index}</span>
            <span className="mvt-rail-count">
              {frames.length}{' '}
              {locale === 'fr'
                ? `monture${frames.length > 1 ? 's' : ''}`
                : `frame${frames.length > 1 ? 's' : ''}`}
            </span>
          </div>
          <h3 className="cartier-serif-editorial mvt-rail-title">{title}</h3>
          <p className="mvt-rail-tagline">{tagline}</p>
        </div>

        <div className="mvt-rail-controls">
          <button
            type="button"
            className="mvt-rail-arrow"
            disabled={!canPrev}
            aria-label={locale === 'fr' ? 'Précédent' : 'Previous'}
            onClick={() => slideBy(-1)}
          >
            ←
          </button>
          <button
            type="button"
            className="mvt-rail-arrow"
            disabled={!canNext}
            aria-label={locale === 'fr' ? 'Suivant' : 'Next'}
            onClick={() => slideBy(1)}
          >
            →
          </button>
        </div>
      </div>

      <div
        ref={trackRef}
        className="mvt-rail-track"
        onScroll={syncScrollState}
      >
        {frames.map((frame) => (
          <article
            key={frame.slug}
            className="mvt-slide-card"
            onClick={() => onSelectFrame(frame)}
          >
            <div className="mvt-slide-media">
              <img
                src={frame.image}
                alt={`${frame.name} — ${frame.color}`}
                loading="lazy"
                decoding="async"
                draggable={false}
              />
            </div>
            <div className="mvt-slide-meta">
              <h4 className="mvt-slide-name">{frame.name}</h4>
              <p className="mvt-slide-color">{frame.color}</p>
            </div>
          </article>
        ))}
      </div>

      <div className="mvt-rail-progress" aria-hidden="true">
        <span style={{ width: `${Math.max(12, Math.round(progress * 100))}%` }} />
      </div>
    </div>
  );
}

interface MovitraPageProps {
  onNavigateTo: (selector: string) => void;
}

export function MovitraPage({ onNavigateTo }: MovitraPageProps) {
  const { locale, t } = useLocale();

  const [typeFilter, setTypeFilter] = useState<'all' | MovitraType>('all');
  const [collectionFilter, setCollectionFilter] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFrame, setActiveFrame] = useState<MovitraFrame | null>(null);

  const collectionMap = useMemo(() => {
    const map = new Map<string, (typeof MOVITRA_COLLECTIONS)[number]>();
    for (const c of MOVITRA_COLLECTIONS) map.set(c.id, c);
    return map;
  }, []);

  const filteredFrames = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return MOVITRA_FRAMES.filter((f) => {
      if (collectionFilter !== 'all' && f.sectionId !== collectionFilter) return false;
      if (typeFilter !== 'all' && f.type !== typeFilter) return false;
      if (q) {
        const hay = `${f.name} ${f.color} ${f.collection}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [collectionFilter, typeFilter, searchQuery]);

  // Group filtered frames by their official collection for horizontal carousels
  const visibleCollections = useMemo(() => {
    return MOVITRA_COLLECTIONS.map((col, idx) => ({
      index: String(idx + 1).padStart(2, '0'),
      collection: col,
      frames: filteredFrames.filter((f) => f.sectionId === col.id),
    })).filter((entry) => entry.frames.length > 0);
  }, [filteredFrames]);

  // Sibling colorways of the currently inspected model
  const siblingVariants = useMemo(() => {
    if (!activeFrame) return [];
    return MOVITRA_FRAMES.filter(
      (f) => f.name === activeFrame.name && f.sectionId === activeFrame.sectionId
    );
  }, [activeFrame]);

  // Keyboard nav inside Frame Loupe
  useEffect(() => {
    if (!activeFrame) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveFrame(null);
      } else if (e.key === 'ArrowRight') {
        const idx = filteredFrames.findIndex((f) => f.slug === activeFrame.slug);
        if (idx >= 0) {
          setActiveFrame(filteredFrames[(idx + 1) % filteredFrames.length]);
        }
      } else if (e.key === 'ArrowLeft') {
        const idx = filteredFrames.findIndex((f) => f.slug === activeFrame.slug);
        if (idx >= 0) {
          setActiveFrame(
            filteredFrames[(idx - 1 + filteredFrames.length) % filteredFrames.length]
          );
        }
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [activeFrame, filteredFrames]);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const resetFilters = () => {
    setTypeFilter('all');
    setCollectionFilter('all');
    setSearchQuery('');
  };

  const opticalCount = useMemo(
    () => MOVITRA_FRAMES.filter((f) => f.type === 'optical').length,
    []
  );
  const sunCount = useMemo(
    () => MOVITRA_FRAMES.filter((f) => f.type === 'sun').length,
    []
  );
  const capsuleCount = useMemo(
    () => MOVITRA_FRAMES.filter((f) => f.type === 'capsule').length,
    []
  );

  const uniqueModelCount = useMemo(
    () => new Set(MOVITRA_FRAMES.map((f) => f.name)).size,
    []
  );

  return (
    <div className="mvt-page">
      {/* ── ACT 1: FULL-BLEED FW26-27 CINEMATIC HERO ─────────────────────── */}
      <section
        className="section-dark mvt-hero"
        data-header-theme="dark"
        aria-labelledby="mvt-hero-heading"
      >
        <div className="mvt-hero-media" aria-hidden="true">
          <video
            src="/videos/movitra/hero-fw26.mp4"
            poster="/images/movitra/hero-fw26-poster.jpg"
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
          />
          <div className="mvt-hero-scrim" />
        </div>

        <div className="shell mvt-hero-inner">
          <button
            type="button"
            className="mvt-back-btn"
            onClick={() => onNavigateTo('/montures')}
          >
            <span aria-hidden="true">←</span>
            <span>{t('Retour aux Montures', 'Back to Frames')}</span>
          </button>

          <div className="mvt-hero-content">
            <p className="eyebrow">
              <span className="eyebrow-rule" />
              {t(
                'Ophtalmic Compagnie · Distributeur exclusif France',
                'Ophtalmic Compagnie · Exclusive Distributor in France'
              )}
            </p>

            <h1 id="mvt-hero-heading" className="mvt-wordmark">
              MOVITRA
            </h1>
            <p className="mvt-hero-origin">
              {t('MILANO · PRECISION IN MOTION · MADE IN ITALY', 'MILANO · PRECISION IN MOTION · MADE IN ITALY')}
            </p>

            <p className="mvt-hero-lead">
              {t(
                'Là où l’ingénierie brevetée rencontre le style milanais. Ophtalmic Compagnie est le distributeur exclusif des montures Movitra — reconnues dans le monde entier pour leur mécanisme rotatif breveté MOTUS qui protège les verres d’un simple geste.',
                'Where patented engineering meets Milanese style. Ophtalmic Compagnie is the exclusive distributor of Movitra eyewear — renowned worldwide for its patented MOTUS rotating mechanism that protects lenses in a single fluid motion.'
              )}
            </p>

            <div className="mvt-hero-actions">
              <button
                type="button"
                className="cta-luxury"
                onClick={() => scrollToSection('movitra-catalog')}
              >
                <span>
                  {t(
                    `Explorer tout le catalogue (${MOVITRA_FRAMES.length})`,
                    `Explore the full catalog (${MOVITRA_FRAMES.length})`
                  )}
                </span>
                <span className="cta-arrow" aria-hidden="true">↓</span>
              </button>

              <button
                type="button"
                className="news-action-ghost"
                onClick={() => scrollToSection('movitra-motus')}
              >
                <span>{t('Le système breveté MOTUS', 'The patented MOTUS system')}</span>
                <span aria-hidden="true">→</span>
              </button>

              <a
                href="https://movitra.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="news-action-ghost"
              >
                <span>movitra.com</span>
                <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>

          <div className="mvt-hero-metrics">
            <div>
              <strong>{MOVITRA_FRAMES.length}</strong>
              <span>{t('Références au catalogue', 'Catalog references')}</span>
            </div>
            <div>
              <strong>{uniqueModelCount}</strong>
              <span>{t('Modèles iconiques', 'Iconic models')}</span>
            </div>
            <div>
              <strong>MOTUS®</strong>
              <span>{t('Mécanisme rotatif breveté', 'Patented rotation system')}</span>
            </div>
            <div>
              <strong>100%</strong>
              <span>{t('Savoir-faire Italie & Japon', 'Italian & Japanese craft')}</span>
            </div>
          </div>
        </div>
      </section>

      {/* ── ACT 2: SCROLL-DRIVEN PATENTED MOTUS ROTATION (125 FRAMES) ────── */}
      <MovitraMotusScroll />

      {/* ── ACT 2B: MOTUS ENGINEERING & VIDEO STORY (IVORY) ──────────────── */}
      <section
        data-header-theme="light"
        className="section-ivory mvt-motus-section"
        aria-labelledby="mvt-motus-heading"
      >
        <div className="shell mvt-motus-grid">
          <div className="mvt-motus-copy">
            <p className="eyebrow eyebrow--light">
              <span className="eyebrow-rule" />
              {t('01 · Innovation Brevetée', '01 · Patented Innovation')}
            </p>
            <h2 id="mvt-motus-heading" className="cartier-serif-editorial mvt-section-title">
              {t(
                <>
                  Système MOTUS : <em>la précision en mouvement.</em>
                </>,
                <>
                  MOTUS System: <em>precision in motion.</em>
                </>
              )}
            </h2>
            <p className="mvt-body-lead">
              {t(
                'Né à Milan en 2016, Movitra a réinventé l’objet lunette autour d’un mécanisme rotatif unique au monde, protégé par brevet international : la face pivote sur elle-même afin que les branches viennent refermer et protéger intégralement les deux côtés des verres contre les rayures et les chocs.',
                'Born in Milan in 2016, Movitra reinvented eyewear around an internationally patented rotation mechanism: the front frame twists smoothly so both temples fold over both sides of the lenses, shielding them from scratches and accidental impacts.'
              )}
            </p>

            <div className="mvt-pillars">
              <div className="mvt-pillar">
                <span>01</span>
                <div>
                  <h3>{t('Protection intégrale', 'Integrated protection')}</h3>
                  <p>
                    {t(
                      'Un seul geste de rotation verrouille les branches de part et d’autre des verres.',
                      'A single twisting gesture locks the temples across both sides of the lenses.'
                    )}
                  </p>
                </div>
              </div>
              <div className="mvt-pillar">
                <span>02</span>
                <div>
                  <h3>{t('Artisanat italien Mazzucchelli & Titane', 'Italian Mazzucchelli Craft & Titanium')}</h3>
                  <p>
                    {t(
                      'Acétate italien haute densité, acier chirurgical et titane usiné au micron.',
                      'High-density Italian acetate, surgical steel, and precision-machined titanium.'
                    )}
                  </p>
                </div>
              </div>
              <div className="mvt-pillar">
                <span>03</span>
                <div>
                  <h3>{t('Verres solaires ZEISS', 'ZEISS Sun Lenses')}</h3>
                  <p>
                    {t(
                      'Les éditions solaires intègrent des verres ZEISS pour une clarté optique sans compromis.',
                      'Sun editions feature ZEISS lenses for uncompromising optical clarity.'
                    )}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="mvt-motus-media">
            <div className="mvt-video-frame">
              <video
                src="/videos/movitra/motus-rotation.mp4"
                poster="/images/movitra/motus-01.jpg"
                autoPlay
                muted
                loop
                playsInline
                preload="metadata"
              />
            </div>
            <div className="mvt-motus-stills">
              <img
                src="/images/movitra/motus-02.jpg"
                alt={t('Détail du mécanisme rotatif Movitra MOTUS', 'Movitra MOTUS rotating hinge detail')}
                loading="lazy"
              />
              <img
                src="/images/movitra/motus-03.jpg"
                alt={t('Architecture de la monture Movitra en rotation', 'Movitra frame architecture in rotation')}
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ── ACT 3: THE NOMAD CAPSULE — MADE IN JAPAN (DARK) ──────────────── */}
      <section
        id="movitra-nomad"
        data-header-theme="dark"
        className="section-dark mvt-nomad-section"
        aria-labelledby="mvt-nomad-heading"
      >
        <div className="shell">
          <div className="mvt-nomad-grid">
            <div className="mvt-nomad-video">
              <video
                src="/videos/movitra/nomad-capsule.mp4"
                poster="/images/movitra/nomad-hero.jpg"
                autoPlay
                muted
                loop
                playsInline
                preload="metadata"
              />
            </div>

            <div className="mvt-nomad-copy">
              <p className="eyebrow">
                <span className="eyebrow-rule" />
                {t('02 · Capsule Collector · Made in Japan', '02 · Collector Capsule · Made in Japan')}
              </p>
              <h2 id="mvt-nomad-heading" className="cartier-serif-editorial mvt-section-title mvt-section-title--light">
                {t(
                  <>
                    The Nomad : <em>le mouvement crée l’émotion.</em>
                  </>,
                  <>
                    The Nomad: <em>movement creates emotion.</em>
                  </>
                )}
              </h2>
              <p className="mvt-nomad-desc">
                {t(
                  'Façonnée individuellement à la main au Japon, la capsule The Nomad pousse l’exigence sculpturale de Movitra à son sommet : géométries pures, finitions collector et équilibre absolu.',
                  'Handcrafted individually in Japan, The Nomad capsule elevates Movitra’s sculptural philosophy to its pinnacle: pure geometry, collector finishes, and absolute balance.'
                )}
              </p>

              <button
                type="button"
                className="cta-luxury"
                onClick={() => {
                  setCollectionFilter('capsule');
                  setTypeFilter('all');
                  setSearchQuery('');
                  scrollToSection('movitra-catalog');
                }}
              >
                <span>{t(`Voir les ${capsuleCount} pièces The Nomad`, `View the ${capsuleCount} Nomad pieces`)}</span>
                <span className="cta-arrow" aria-hidden="true">↓</span>
              </button>
            </div>
          </div>

          <div className="mvt-nomad-triptych">
            <img src="/images/movitra/nomad-gallery-01.jpg" alt="Movitra The Nomad 01" loading="lazy" />
            <img src="/images/movitra/nomad-gallery-02.jpg" alt="Movitra The Nomad 02" loading="lazy" />
            <img src="/images/movitra/nomad-gallery-03.jpg" alt="Movitra The Nomad 03" loading="lazy" />
          </div>
        </div>
      </section>

      {/* ── ACT 4: COMPLETE INTERACTIVE CATALOG (ALL 310 FRAMES) ─────────── */}
      <section
        id="movitra-catalog"
        data-header-theme="light"
        className="section-white mvt-catalog-section"
        aria-labelledby="mvt-catalog-heading"
      >
        <div className="shell">
          <div className="mvt-catalog-head">
            <div>
              <p className="eyebrow eyebrow--light">
                <span className="eyebrow-rule" />
                {t('03 · Catalogue Complet Officiel', '03 · Official Complete Catalog')}
              </p>
              <h2 id="mvt-catalog-heading" className="cartier-serif-editorial mvt-section-title">
                {t(
                  <>
                    Toutes les montures <em>Movitra.</em>
                  </>,
                  <>
                    Every Movitra <em>frame.</em>
                  </>
                )}
              </h2>
            </div>

            <div className="mvt-search-wrap">
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={t(
                  'Rechercher un modèle ou coloris (ex. Triplex, Nexus, Inceptus, Black…)',
                  'Search model or colorway (e.g. Triplex, Nexus, Inceptus, Black…)'
                )}
                aria-label={t('Rechercher dans le catalogue Movitra', 'Search Movitra catalog')}
              />
            </div>
          </div>

          {/* Minimalist Filter & Collection Bar */}
          <div className="mvt-filters-bar">
            <div className="mvt-filter-group" role="tablist" aria-label={t('Type de monture', 'Frame type')}>
              {(
                [
                  { id: 'all', label: t(`Tout (${MOVITRA_FRAMES.length})`, `All (${MOVITRA_FRAMES.length})`) },
                  { id: 'optical', label: t(`Optique (${opticalCount})`, `Optical (${opticalCount})`) },
                  { id: 'sun', label: t(`Solaire (${sunCount})`, `Sun (${sunCount})`) },
                  { id: 'capsule', label: t(`Capsule Nomad (${capsuleCount})`, `Nomad Capsule (${capsuleCount})`) },
                ] as const
              ).map((item) => (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={typeFilter === item.id && collectionFilter === 'all'}
                  className={`mvt-pill ${
                    typeFilter === item.id && collectionFilter === 'all' ? 'is-active' : ''
                  }`}
                  onClick={() => {
                    setCollectionFilter('all');
                    setTypeFilter(item.id);
                  }}
                >
                  {item.label}
                </button>
              ))}
            </div>

            {(typeFilter !== 'all' ||
              collectionFilter !== 'all' ||
              searchQuery.trim() !== '') && (
              <button type="button" className="mvt-reset-btn" onClick={resetFilters}>
                {t('Réinitialiser', 'Reset')}
              </button>
            )}
          </div>

          {/* 9 Official Collections Quick-Filter Strip */}
          <div className="mvt-collections-strip">
            <button
              type="button"
              className={`mvt-col-chip ${collectionFilter === 'all' ? 'is-active' : ''}`}
              onClick={() => setCollectionFilter('all')}
            >
              {t('Toutes les gammes', 'All ranges')}
            </button>
            {MOVITRA_COLLECTIONS.map((col) => {
              const count = MOVITRA_FRAMES.filter((f) => f.sectionId === col.id).length;
              return (
                <button
                  key={col.id}
                  type="button"
                  className={`mvt-col-chip ${collectionFilter === col.id ? 'is-active' : ''}`}
                  onClick={() => {
                    setTypeFilter('all');
                    setCollectionFilter(col.id);
                  }}
                >
                  <span>{locale === 'fr' ? col.labelFr : col.labelEn}</span>
                  <em>{count}</em>
                </button>
              );
            })}
          </div>

          {/* Horizontal Editorial Carousels per Collection */}
          {visibleCollections.length === 0 ? (
            <div className="mvt-empty">
              <p>
                {t(
                  'Aucune monture ne correspond à cette recherche.',
                  'No frames match this search.'
                )}
              </p>
              <button type="button" className="mvt-pill is-active" onClick={resetFilters}>
                {t('Afficher les 310 montures', 'Show all 310 frames')}
              </button>
            </div>
          ) : (
            <div className="mvt-rails-stack">
              {visibleCollections.map((entry) => (
                <MovitraCollectionRail
                  key={entry.collection.id}
                  index={entry.index}
                  collection={entry.collection}
                  frames={entry.frames}
                  locale={locale}
                  onSelectFrame={setActiveFrame}
                />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* ── ACT 5: EXCLUSIVE DISTRIBUTOR CLOSING BAND ────────────────────── */}
      <section
        data-header-theme="dark"
        className="section-dark mvt-cta-band"
        aria-label={t('Distribution exclusive Ophtalmic Compagnie', 'Ophtalmic Compagnie exclusive distribution')}
      >
        <div className="mvt-cta-bg" aria-hidden="true">
          <img src="/images/movitra/campaign-cta.jpg" alt="" loading="lazy" />
          <div className="mvt-cta-scrim" />
        </div>

        <div className="shell mvt-cta-inner">
          <p className="eyebrow">
            <span className="eyebrow-rule" />
            {t('Distribution Exclusive · Opticiens Partenaires', 'Exclusive Distribution · Partner Opticians')}
          </p>
          <h2 className="cartier-serif-editorial mvt-cta-title">
            {t(
              <>
                Intégrez l’univers <em>Movitra</em> dans votre magasin.
              </>,
              <>
                Bring the <em>Movitra</em> universe into your boutique.
              </>
            )}
          </h2>
          <p className="mvt-cta-desc">
            {t(
              'En tant que distributeur exclusif des montures Movitra, Ophtalmic Compagnie accompagne les opticiens avec un stock dédié, un accompagnement commercial sur-mesure et une commande simplifiée sur E-SPACE.',
              'As the exclusive distributor of Movitra eyewear, Ophtalmic Compagnie supports opticians with dedicated stock, tailored commercial guidance, and streamlined ordering on E-SPACE.'
            )}
          </p>
          <div className="mvt-hero-actions">
            <a
              href="https://www.ophtalmic-espace.fr/EspaceClient/"
              target="_blank"
              rel="noopener noreferrer"
              className="cta-luxury"
            >
              <span>{t('Accéder à Ophtalmic Eyewear', 'Access Ophtalmic Eyewear')}</span>
              <span className="cta-arrow" aria-hidden="true">↗</span>
            </a>
            <button
              type="button"
              className="news-action-ghost"
              onClick={() => onNavigateTo('/contact')}
            >
              <span>{t('Contacter un délégué commercial', 'Contact our sales team')}</span>
              <span aria-hidden="true">→</span>
            </button>
            <a
              href="https://movitra.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="news-action-ghost"
            >
              <span>{t('Visiter movitra.com', 'Visit movitra.com')}</span>
              <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>
      </section>

      {/* ── FULL-SCREEN MOVITRA FRAME LOUPE MODAL ────────────────────────── */}
      {activeFrame && (
        <div
          className="mvt-loupe-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={`${activeFrame.name} ${activeFrame.color}`}
          onClick={() => setActiveFrame(null)}
        >
          <div className="mvt-loupe-card" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="mvt-loupe-close"
              aria-label={t('Fermer', 'Close')}
              onClick={() => setActiveFrame(null)}
            >
              ✕
            </button>

            <div className="mvt-loupe-visual">
              <img
                key={activeFrame.slug}
                src={activeFrame.image}
                alt={`${activeFrame.name} — ${activeFrame.color}`}
              />
            </div>

            <div className="mvt-loupe-info">
              <p className="eyebrow eyebrow--light">
                <span className="eyebrow-rule" />
                MOVITRA · {activeFrame.collection}
              </p>

              <h3 className="cartier-serif-editorial mvt-loupe-title">
                {activeFrame.name}
              </h3>
              <p className="mvt-loupe-color">{activeFrame.color}</p>

              <p className="mvt-loupe-desc">
                {locale === 'fr'
                  ? collectionMap.get(activeFrame.sectionId)?.taglineFr
                  : collectionMap.get(activeFrame.sectionId)?.taglineEn}
              </p>

              <div className="mvt-loupe-specs">
                <div>
                  <span>{t('Mécanisme', 'Mechanism')}</span>
                  <strong>MOTUS® {t('Rotatif breveté', 'Patented Rotation')}</strong>
                </div>
                <div>
                  <span>{t('Origine', 'Origin')}</span>
                  <strong>
                    {activeFrame.type === 'capsule'
                      ? t('Façonné au Japon', 'Handcrafted in Japan')
                      : t('Made in Italy · Milan', 'Made in Italy · Milan')}
                  </strong>
                </div>
                <div>
                  <span>{t('Distribution France', 'Distribution in France')}</span>
                  <strong>{t('Exclusivité Ophtalmic Compagnie', 'Exclusive to Ophtalmic Compagnie')}</strong>
                </div>
                <div>
                  <span>{t('Catégorie', 'Category')}</span>
                  <strong>{activeFrame.collection}</strong>
                </div>
              </div>

              {siblingVariants.length > 1 && (
                <div className="mvt-loupe-variants">
                  <span className="mvt-loupe-variants-label">
                    {t(
                      `Autres coloris ${activeFrame.name} (${siblingVariants.length})`,
                      `Other ${activeFrame.name} colorways (${siblingVariants.length})`
                    )}
                  </span>
                  <div className="mvt-loupe-thumbs">
                    {siblingVariants.map((v) => (
                      <button
                        key={v.slug}
                        type="button"
                        className={`mvt-loupe-thumb ${
                          v.slug === activeFrame.slug ? 'is-active' : ''
                        }`}
                        title={v.color}
                        onClick={() => setActiveFrame(v)}
                      >
                        <img src={v.image} alt={v.color} />
                      </button>
                    ))}
                  </div>
                </div>
              )}

              <div className="mvt-loupe-actions">
                <a
                  href="https://www.ophtalmic-espace.fr/EspaceClient/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="cta-luxury cta-luxury--dark"
                >
                  <span>{t('Commander sur E-SPACE', 'Order on E-SPACE')}</span>
                  <span className="cta-arrow" aria-hidden="true">↗</span>
                </a>
                <a
                  href={activeFrame.movitraUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="lens-tile-link"
                >
                  <span>{t('Fiche movitra.com', 'movitra.com sheet')}</span>
                  <span aria-hidden="true">↗</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
