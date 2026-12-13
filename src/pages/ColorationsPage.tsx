import { useEffect, useMemo, useRef, useState } from 'react';
import {
  COLOR_COLLECTIONS_META,
  COLORATIONS_GROUPS,
  FLASH_MIROIR_ITEMS,
  PLANO_SUNSHINE_BLEU_ROSE,
  PLANO_SUNSHINE_COMPARE,
  PLANO_SUNSHINE_GRIS,
  PLANO_SUNSHINE_SPECS,
  TRANSITIONS_GENS_COLORS,
  type ColorSwatch,
} from '../data/colorations';
import { useLocale } from '../i18n/LocaleContext';

interface ColorationsPageProps {
  onNavigateBack: () => void;
  onOpenVerre: (id: string) => void;
}

type SwatchCollectionId =
  | 'classiques'
  | 'degrades'
  | 'bi-degrades'
  | 'cocktails'
  | 'styles';

type EyewearStudioMode = 'flash' | 'plano-gris' | 'plano-bleu-rose';

interface FlatShowItem {
  swatch: ColorSwatch;
  groupTitleFr: string;
  noteFr?: string;
}

function ViewportVideo({
  src,
  className,
}: {
  src: string;
  className?: string;
}) {
  const videoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    video.pause();
    video.currentTime = 0;

    if (typeof IntersectionObserver === 'undefined') {
      video.play().catch(() => {});
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry) return;
        if (entry.isIntersecting) {
          video.play().catch(() => {});
        } else {
          video.pause();
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(video);
    return () => {
      observer.disconnect();
      video.pause();
    };
  }, [src]);

  return (
    <video
      ref={videoRef}
      src={src}
      className={className}
      muted
      loop
      playsInline
      preload="auto"
    />
  );
}

function getCategoryTransmission(groupTitleFr: string): {
  labelFr: string;
  labelEn: string;
  percent: number;
  range: string;
} {
  const lower = groupTitleFr.toLowerCase();
  if (lower.includes('catégorie 0')) {
    return {
      labelFr: 'Confort & esthétique',
      labelEn: 'Comfort & aesthetic',
      percent: 90,
      range: '80 – 100 %',
    };
  }
  if (lower.includes('catégorie 1') || lower.includes('cocktails')) {
    return {
      labelFr: 'Luminosité douce',
      labelEn: 'Soft daylight',
      percent: 62,
      range: '43 – 80 %',
    };
  }
  if (lower.includes('catégorie 2-3') || lower.includes('bi-dégradé')) {
    return {
      labelFr: 'Ensoleillement moyen à fort',
      labelEn: 'Medium to bright sun',
      percent: 26,
      range: '8 – 43 %',
    };
  }
  if (lower.includes('catégorie 2')) {
    return {
      labelFr: 'Ensoleillement modéré',
      labelEn: 'Moderate sunlight',
      percent: 32,
      range: '18 – 43 %',
    };
  }
  if (lower.includes('catégorie 4')) {
    return {
      labelFr: 'Haute montagne & mer extrême',
      labelEn: 'Extreme sun & glacier',
      percent: 6,
      range: '3 – 8 %',
    };
  }
  if (lower.includes('catégorie 3')) {
    return {
      labelFr: 'Forte luminosité solaire',
      labelEn: 'Strong sunlight',
      percent: 14,
      range: '8 – 18 %',
    };
  }
  return {
    labelFr: 'Filtration solaire sur mesure',
    labelEn: 'Bespoke sun filtration',
    percent: 30,
    range: 'NF EN ISO 8980-3',
  };
}

const ISO_CATEGORIES = [
  {
    cat: '0',
    transmission: '80 – 100 %',
    darkness: 0.12,
    useFr: 'Intérieur, écrans & signature esthétique',
    useEn: 'Indoors, screens & aesthetic signature',
  },
  {
    cat: '1',
    transmission: '43 – 80 %',
    darkness: 0.32,
    useFr: 'Luminosité douce & temps couvert',
    useEn: 'Soft daylight & overcast skies',
  },
  {
    cat: '2',
    transmission: '18 – 43 %',
    darkness: 0.56,
    useFr: 'Ensoleillement urbain modéré',
    useEn: 'Moderate urban sunlight',
  },
  {
    cat: '3',
    transmission: '8 – 18 %',
    darkness: 0.8,
    useFr: 'Forte luminosité solaire — standard quotidien',
    useEn: 'Strong sunlight — everyday sun standard',
  },
  {
    cat: '4',
    transmission: '3 – 8 %',
    darkness: 0.94,
    useFr: 'Mer & haute montagne (interdit conduite · ind. 1.50)',
    useEn: 'Sea & high glacier (not for driving · 1.50 index)',
  },
];

export function ColorationsPage({
  onNavigateBack,
  onOpenVerre,
}: ColorationsPageProps) {
  const { t } = useLocale();
  const [activeCollection, setActiveCollection] =
    useState<SwatchCollectionId>('classiques');
  const [activeSubGroup, setActiveSubGroup] = useState<string>('all');
  const [spotIndex, setSpotIndex] = useState<number>(21); // Brun 3 / rich signature default
  const [isLensShowPlaying, setIsLensShowPlaying] = useState<boolean>(true);
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  // Eyewear Studio state (Flash Miroir + Plano Sunshine)
  const [studioMode, setStudioMode] = useState<EyewearStudioMode>('flash');
  const [activeStudioIdx, setActiveStudioIdx] = useState<number>(0);
  const [isStudioPlaying, setIsStudioPlaying] = useState<boolean>(true);

  // UV Comparator state
  const [comparePos, setComparePos] = useState<number>(52);
  const [isDraggingCompare, setIsDraggingCompare] = useState<boolean>(false);
  const [sliderProgress, setSliderProgress] = useState<number>(0);
  const [canSlideLeft, setCanSlideLeft] = useState<boolean>(false);
  const [canSlideRight, setCanSlideRight] = useState<boolean>(true);

  const theaterRef = useRef<HTMLElement | null>(null);
  const studioRef = useRef<HTMLElement | null>(null);
  const compareRef = useRef<HTMLDivElement | null>(null);
  const sliderRef = useRef<HTMLDivElement | null>(null);

  const swatchCollections = useMemo(
    () =>
      COLOR_COLLECTIONS_META.filter(
        (c) => c.id !== 'flashs' && c.id !== 'photochromiques'
      ),
    []
  );

  const activeMeta = useMemo(
    () =>
      swatchCollections.find((c) => c.id === activeCollection) ??
      swatchCollections[0],
    [activeCollection, swatchCollections]
  );

  const currentGroups = useMemo(
    () => COLORATIONS_GROUPS[activeCollection],
    [activeCollection]
  );

  const filteredGroups = useMemo(
    () =>
      activeSubGroup === 'all'
        ? currentGroups
        : currentGroups.filter((g) => g.titleFr === activeSubGroup),
    [currentGroups, activeSubGroup]
  );

  const flatShowItems = useMemo<FlatShowItem[]>(() => {
    const list: FlatShowItem[] = [];
    for (const grp of filteredGroups) {
      for (const sw of grp.swatches) {
        list.push({
          swatch: sw,
          groupTitleFr: grp.titleFr,
          noteFr: grp.noteFr,
        });
      }
    }
    return list;
  }, [filteredGroups]);

  const activeStudioItems = useMemo(() => {
    if (studioMode === 'flash') return FLASH_MIROIR_ITEMS;
    if (studioMode === 'plano-gris') return PLANO_SUNSHINE_GRIS;
    return PLANO_SUNSHINE_BLEU_ROSE;
  }, [studioMode]);

  useEffect(() => {
    setSpotIndex((prev) => (prev < flatShowItems.length ? prev : 0));
  }, [flatShowItems.length]);

  const syncSliderScrollState = () => {
    const el = sliderRef.current;
    if (!el) return;
    const maxScroll = Math.max(0, el.scrollWidth - el.clientWidth);
    setCanSlideLeft(el.scrollLeft > 8);
    setCanSlideRight(maxScroll > 8 && el.scrollLeft < maxScroll - 8);
    setSliderProgress(maxScroll > 0 ? Math.min(1, el.scrollLeft / maxScroll) : 1);
  };

  useEffect(() => {
    if (sliderRef.current) {
      sliderRef.current.scrollTo({ left: 0, behavior: 'smooth' });
      window.setTimeout(syncSliderScrollState, 120);
    }
  }, [activeCollection, activeSubGroup]);

  useEffect(() => {
    syncSliderScrollState();
    window.addEventListener('resize', syncSliderScrollState);
    return () => window.removeEventListener('resize', syncSliderScrollState);
  }, [flatShowItems.length]);

  const scrollSliderBy = (dir: -1 | 1) => {
    const el = sliderRef.current;
    if (!el) return;
    const step = Math.max(300, Math.round(el.clientWidth * 0.78));
    el.scrollBy({ left: dir * step, behavior: 'smooth' });
  };

  useEffect(() => {
    setActiveStudioIdx(studioMode === 'plano-gris' ? 5 : 0);
  }, [studioMode]);

  // Auto-show for Monumental Lens Theater
  useEffect(() => {
    if (!isLensShowPlaying || flatShowItems.length <= 1) return;
    const id = window.setInterval(() => {
      setSpotIndex((prev) => (prev + 1) % flatShowItems.length);
    }, 2800);
    return () => window.clearInterval(id);
  }, [isLensShowPlaying, flatShowItems.length]);

  // Auto-show for Flash Miroir / Plano Sunshine Studio
  useEffect(() => {
    if (!isStudioPlaying || activeStudioItems.length <= 1) return;
    const id = window.setInterval(() => {
      setActiveStudioIdx((prev) => (prev + 1) % activeStudioItems.length);
    }, 2800);
    return () => window.clearInterval(id);
  }, [isStudioPlaying, activeStudioItems.length]);

  // Keyboard navigation for Full-Screen Chromatic Loupe Lightbox
  useEffect(() => {
    if (lightboxIdx === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxIdx(null);
      } else if (e.key === 'ArrowRight' && flatShowItems.length > 1) {
        setLightboxIdx((prev) =>
          prev === null ? null : (prev + 1) % flatShowItems.length
        );
      } else if (e.key === 'ArrowLeft' && flatShowItems.length > 1) {
        setLightboxIdx((prev) =>
          prev === null
            ? null
            : (prev - 1 + flatShowItems.length) % flatShowItems.length
        );
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxIdx, flatShowItems.length]);

  const lightboxItem =
    lightboxIdx !== null ? flatShowItems[lightboxIdx] ?? null : null;
  const lightboxTransmission = lightboxItem
    ? getCategoryTransmission(lightboxItem.groupTitleFr)
    : null;

  const activeSpot = flatShowItems[spotIndex] ?? flatShowItems[0];
  const activeStudioItem =
    activeStudioItems[activeStudioIdx] ?? activeStudioItems[0];
  const transmission = activeSpot
    ? getCategoryTransmission(activeSpot.groupTitleFr)
    : null;

  const translateGroupTitle = (titleFr: string) => {
    const map: Record<string, string> = {
      'Catégorie 0': 'Category 0',
      'Catégorie 1': 'Category 1',
      'Catégorie 2': 'Category 2',
      'Catégorie 2-1': 'Category 2-1',
      'Catégorie 2-3': 'Category 2-3',
      'Catégorie 3': 'Category 3',
      'Catégorie 3-2-1': 'Category 3-2-1',
      'Catégorie 4': 'Category 4',
      'Cocktails Dégradés': 'Gradient Cocktails',
      'Cocktails Bicolores': 'Dual-Tone Cocktails',
      Style: 'Solid Styles',
      Dégradés: 'Gradient Styles',
    };
    return t(titleFr, map[titleFr] ?? titleFr);
  };

  const updateCompareFromClientX = (clientX: number) => {
    const el = compareRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const pct = Math.max(4, Math.min(96, ((clientX - rect.left) / rect.width) * 100));
    setComparePos(pct);
  };

  return (
    <main className="colx-page">
      {/* ══════════════════════════════════════════════════════════════════
          ACT 1 — SUNLIT VIBRANT CHROMATIC HERO (BRIGHT IVORY STUDIO)
         ══════════════════════════════════════════════════════════════════ */}
      <section className="colx-hero colx-hero--light" data-header-theme="light">
        <img
          src="/images/colorations/hero-chromatic-light.jpg"
          alt={t(
            'Atelier chromatique Ophtalmic Vision — verres teintés aux couleurs vibrantes',
            'Ophtalmic Vision chromatic atelier — vibrant bespoke tinted lenses'
          )}
          className="colx-hero-bg"
        />
        <div className="colx-hero-scrim colx-hero-scrim--light" aria-hidden="true" />

        <div className="shell colx-hero-inner">
          <button
            type="button"
            className="colx-back-link"
            onClick={onNavigateBack}
          >
            <span aria-hidden="true">←</span>
            <span>{t('Verres & Montures', 'Lenses & Frames')}</span>
          </button>

          <div className="colx-hero-copy">
            <p className="eyebrow eyebrow--light">
              <span className="eyebrow-rule" />
              {t(
                'Ophtalmic Vision · Atelier Chromatique',
                'Ophtalmic Vision · Chromatic Atelier'
              )}
            </p>
            <h1 className="cartier-serif-editorial colx-hero-title">
              {t(
                <>
                  L’Art de la <em>Couleur.</em>
                </>,
                <>
                  The Art of <em>Color.</em>
                </>
              )}
            </h1>
            <p className="colx-hero-sub">
              {t(
                'Plus de 180 nuances façonnées sur mesure — de la transparence délicate aux dégradés solaires, miroirs Flash et verres photochromiques nouvelle génération.',
                'Over 180 bespoke nuances — from delicate indoor tints to sun gradients, Flash mirrors, and next-generation photochromic lenses.'
              )}
            </p>

            <div className="colx-hero-actions">
              <button
                type="button"
                className="colx-hero-btn colx-hero-btn--solid"
                onClick={() =>
                  theaterRef.current?.scrollIntoView({ behavior: 'smooth' })
                }
              >
                <span>{t('Explorer les 180+ teintes', 'Explore 180+ tints')}</span>
                <span aria-hidden="true">↓</span>
              </button>
              <button
                type="button"
                className="colx-hero-btn colx-hero-btn--ghost"
                onClick={() =>
                  studioRef.current?.scrollIntoView({ behavior: 'smooth' })
                }
              >
                <span>{t('Flash Miroir & Photochromiques', 'Flash Mirror & Photochromic')}</span>
              </button>
            </div>
          </div>

          <div className="colx-hero-footer">
            <div className="colx-hero-stat">
              <strong>180+</strong>
              <span>{t('Teintes & dégradés', 'Tints & gradients')}</span>
            </div>
            <div className="colx-hero-stat">
              <strong>12</strong>
              <span>{t('Miroirs Flash', 'Flash mirrors')}</span>
            </div>
            <div className="colx-hero-stat">
              <strong>100 %</strong>
              <span>{t('Protection UVA / UVB', 'UVA / UVB protection')}</span>
            </div>
            <div className="colx-hero-stat">
              <strong>ISO 8980-3</strong>
              <span>{t('Catégories 0 à 4', 'Categories 0 to 4')}</span>
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════════════
          ACT 2 — LE THÉÂTRE MONUMENTAL DES VERRES (HUGE 460px LENS)
         ══════════════════════════════════════════════════════════════════ */}
      <section
        ref={theaterRef}
        className="colx-theater"
        data-header-theme="light"
        style={{
          ['--colx-accent' as string]: activeSpot?.swatch.hex ?? activeMeta.accentHex,
        }}
      >
        <div className="colx-theater-aura" aria-hidden="true" />

        <div className="shell colx-theater-shell">
          {/* Vibrant Collection Selector — ALL 7 COLLECTIONS */}
          <div className="colx-nav-row" role="tablist">
            {COLOR_COLLECTIONS_META.map((col) => {
              const isSwatch = col.id !== 'flashs' && col.id !== 'photochromiques';
              const isActive = isSwatch && col.id === activeCollection;
              return (
                <button
                  key={col.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  className={`colx-nav-tab ${isActive ? 'is-active' : ''}`}
                  style={{ ['--tab-accent' as string]: col.accentHex }}
                  onClick={() => {
                    if (col.id === 'flashs') {
                      setStudioMode('flash');
                      studioRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                    } else if (col.id === 'photochromiques') {
                      setStudioMode('plano-gris');
                      studioRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                    } else {
                      setActiveCollection(col.id as SwatchCollectionId);
                      setActiveSubGroup('all');
                      setSpotIndex(0);
                    }
                  }}
                >
                  <img
                    src={col.previewImage}
                    alt=""
                    aria-hidden="true"
                    className="colx-nav-orb"
                    loading="lazy"
                  />
                  <span className="colx-nav-meta">
                    <span className="colx-nav-name">
                      {t(col.labelFr, col.labelEn)}
                    </span>
                    <span className="colx-nav-count">
                      {col.count} {t('teintes', 'tints')}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>

          {/* Sub-Categories Strip right inside the Theater */}
          <div className="colx-theater-cats" aria-label={t('Catégories de teintes', 'Tint categories')}>
            {currentGroups.length > 1 && (
              <button
                type="button"
                className={`colx-theater-cat-pill ${activeSubGroup === 'all' ? 'is-active' : ''}`}
                onClick={() => {
                  setActiveSubGroup('all');
                  setSpotIndex(0);
                }}
              >
                {t('Toutes les catégories', 'All categories')} ({activeMeta.count})
              </button>
            )}
            {currentGroups.map((grp) => (
              <button
                key={grp.titleFr}
                type="button"
                className={`colx-theater-cat-pill ${
                  activeSubGroup === grp.titleFr || currentGroups.length === 1
                    ? 'is-active'
                    : ''
                }`}
                onClick={() => {
                  setActiveSubGroup(grp.titleFr);
                  setSpotIndex(0);
                }}
              >
                {translateGroupTitle(grp.titleFr)} ({grp.swatches.length})
              </button>
            ))}
          </div>

          {/* Monumental Stage: Giant 460px Lens + Optical Dossier */}
          {activeSpot && (
            <div className="colx-stage-grid">
              <div className="colx-lens-monument">
                <div className="colx-lens-halo" aria-hidden="true" />
                <img
                  key={activeSpot.swatch.image}
                  src={activeSpot.swatch.image}
                  alt={activeSpot.swatch.name}
                  className="colx-lens-giant"
                />
              </div>

              <div className="colx-lens-dossier">
                <div className="colx-dossier-top">
                  <span className="colx-dossier-pill">
                    {activeMeta.index} · {t(activeMeta.labelFr, activeMeta.labelEn)}
                  </span>
                  <span className="colx-dossier-cat">
                    {translateGroupTitle(activeSpot.groupTitleFr)}
                  </span>
                </div>

                <h2
                  key={activeSpot.swatch.name}
                  className="cartier-serif-editorial colx-dossier-title"
                >
                  <em>{activeSpot.swatch.name}</em>
                </h2>

                <p className="colx-dossier-copy">
                  {t(activeMeta.descriptionFr, activeMeta.descriptionEn)}
                </p>

                {transmission && (
                  <div className="colx-iso-meter">
                    <div className="colx-iso-meter-head">
                      <span>{t('Transmission lumineuse', 'Light transmission')}</span>
                      <strong>{transmission.range}</strong>
                    </div>
                    <div className="colx-iso-meter-track">
                      <div
                        className="colx-iso-meter-bar"
                        style={{ width: `${transmission.percent}%` }}
                      />
                    </div>
                    <p className="colx-iso-meter-note">
                      {t(transmission.labelFr, transmission.labelEn)} · 100 % UV Care
                    </p>
                  </div>
                )}

                {activeSpot.noteFr && (
                  <p className="colx-dossier-warning">
                    {t(
                      activeSpot.noteFr,
                      'Available exclusively in 1.50 index. Category 4 tints are not suitable for driving.'
                    )}
                  </p>
                )}

                <div className="colx-stage-controls">
                  <button
                    type="button"
                    className={`colx-play-toggle ${isLensShowPlaying ? 'is-playing' : ''}`}
                    onClick={() => setIsLensShowPlaying((p) => !p)}
                  >
                    <span className="colx-dot" aria-hidden="true" />
                    <span>
                      {isLensShowPlaying
                        ? t('Show en cours · Pause', 'Show playing · Pause')
                        : t('Lancer le Show', 'Play Show')}
                    </span>
                  </button>

                  <div className="colx-step-controls">
                    <button
                      type="button"
                      aria-label={t('Teinte précédente', 'Previous tint')}
                      onClick={() => {
                        setIsLensShowPlaying(false);
                        setSpotIndex(
                          (p) => (p - 1 + flatShowItems.length) % flatShowItems.length
                        );
                      }}
                    >
                      ‹
                    </button>
                    <span>
                      {String(spotIndex + 1).padStart(2, '0')} /{' '}
                      {String(flatShowItems.length).padStart(2, '0')}
                    </span>
                    <button
                      type="button"
                      aria-label={t('Teinte suivante', 'Next tint')}
                      onClick={() => {
                        setIsLensShowPlaying(false);
                        setSpotIndex((p) => (p + 1) % flatShowItems.length);
                      }}
                    >
                      ›
                    </button>
                  </div>
                </div>

                {isLensShowPlaying && (
                  <div
                    key={`bar-${activeCollection}-${spotIndex}`}
                    className="colx-progress-line"
                    aria-hidden="true"
                  />
                )}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════════════
          ACT 2B — HORIZONTAL GRAND-FORMAT LENS SLIDER (NO VERTICAL SCROLL)
         ══════════════════════════════════════════════════════════════════ */}
      <section className="colx-gallery" data-header-theme="light">
        <div className="shell">
          <div className="colx-gallery-top">
            <div>
              <p className="eyebrow eyebrow--light">
                <span className="eyebrow-rule" />
                {t('Nuancier intégral', 'Complete palette')} ·{' '}
                {t(activeMeta.labelFr, activeMeta.labelEn)} ({flatShowItems.length})
              </p>
              <h3 className="cartier-serif-editorial colx-gallery-heading">
                {t(
                  <>
                    Chaque nuance, <em>en grand format.</em>
                  </>,
                  <>
                    Every nuance, <em>in grand format.</em>
                  </>
                )}
              </h3>
            </div>

            <div className="colx-slider-bar-right">
              {currentGroups.length > 1 && (
                <div className="colx-filter-pills">
                  <button
                    type="button"
                    className={activeSubGroup === 'all' ? 'is-active' : ''}
                    onClick={() => setActiveSubGroup('all')}
                  >
                    {t('Tout', 'All')} ({activeMeta.count})
                  </button>
                  {currentGroups.map((grp) => (
                    <button
                      key={grp.titleFr}
                      type="button"
                      className={activeSubGroup === grp.titleFr ? 'is-active' : ''}
                      onClick={() => setActiveSubGroup(grp.titleFr)}
                    >
                      {translateGroupTitle(grp.titleFr)}
                    </button>
                  ))}
                </div>
              )}

              <div className="colx-slider-arrows">
                <button
                  type="button"
                  aria-label={t('Défiler vers la gauche', 'Slide left')}
                  onClick={() => scrollSliderBy(-1)}
                >
                  ←
                </button>
                <button
                  type="button"
                  aria-label={t('Défiler vers la droite', 'Slide right')}
                  onClick={() => scrollSliderBy(1)}
                >
                  →
                </button>
              </div>
            </div>
          </div>

          {filteredGroups.some((g) => g.noteFr) && (
            <p className="colx-group-warning">
              {t(
                'Disponibles uniquement en indice 1.50, les teintes de catégorie 4 sont interdites pour la conduite.',
                'Available exclusively in 1.50 index. Category 4 tints are not suitable for driving.'
              )}
            </p>
          )}

          <div className="colx-carousel-shell">
            <button
              type="button"
              className={`colx-carousel-nav colx-carousel-nav--prev ${
                canSlideLeft ? 'is-visible' : ''
              }`}
              aria-label={t('Défiler vers la gauche', 'Slide left')}
              onClick={() => scrollSliderBy(-1)}
            >
              ‹
            </button>

            <div
              ref={sliderRef}
              className="colx-lens-slider"
              onScroll={syncSliderScrollState}
              aria-label={t('Carrousel des teintes', 'Tint carousel')}
            >
              {flatShowItems.map((item, idx) => {
                const isSelected = idx === spotIndex;
                return (
                  <button
                    key={`${item.groupTitleFr}-${item.swatch.name}-${idx}`}
                    type="button"
                    className={`colx-slide-lens ${isSelected ? 'is-selected' : ''}`}
                    onClick={() => {
                      setIsLensShowPlaying(false);
                      setSpotIndex(idx);
                      setLightboxIdx(idx);
                    }}
                  >
                    <div className="colx-slide-lens-top">
                      <span className="colx-slide-lens-cat">
                        {translateGroupTitle(item.groupTitleFr)}
                      </span>
                      <span className="colx-slide-lens-idx">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                    </div>
                    <div className="colx-slide-lens-media">
                      <img
                        src={item.swatch.image}
                        alt={item.swatch.name}
                        loading="lazy"
                        decoding="async"
                      />
                    </div>
                    <div className="colx-slide-lens-foot">
                      <span className="colx-big-lens-name">{item.swatch.name}</span>
                      <span className="colx-big-lens-cue">
                        {t('Voir en grand', 'Inspect')} +
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              className={`colx-carousel-nav colx-carousel-nav--next ${
                canSlideRight ? 'is-visible' : ''
              }`}
              aria-label={t('Défiler vers la droite', 'Slide right')}
              onClick={() => scrollSliderBy(1)}
            >
              ›
            </button>
          </div>

          <div className="colx-carousel-footer">
            <div className="colx-carousel-rail" aria-hidden="true">
              <div
                className="colx-carousel-rail-fill"
                style={{
                  width: `${Math.max(14, Math.round(sliderProgress * 100))}%`,
                }}
              />
            </div>
            <span className="colx-carousel-hint">
              {flatShowItems.length}{' '}
              {t(
                flatShowItems.length > 1 ? 'teintes disponibles' : 'teinte disponible',
                flatShowItems.length > 1 ? 'tints available' : 'tint available'
              )}{' '}
              · {t('Cliquez sur un verre pour l’inspecter', 'Click any lens to inspect')}
            </span>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════════════
          ACT 3 — BESPOKE EDITORIAL CAMPAIGN DIPTYCH & ISO 8980-3 SCALE
         ══════════════════════════════════════════════════════════════════ */}
      <section className="colx-campaign" data-header-theme="dark">
        <div className="shell">
          <div className="colx-campaign-head">
            <p className="eyebrow">
              <span className="eyebrow-rule" />
              {t('Savoir-faire solaire & norme européenne', 'Sun craftsmanship & European standard')}
            </p>
            <h2 className="cartier-serif-editorial colx-campaign-title">
              {t(
                <>
                  Dompter la lumière. <em>Sublimer chaque regard.</em>
                </>,
                <>
                  Sculpting light. <em>Elevating every gaze.</em>
                </>
              )}
            </h2>
          </div>

          <div className="colx-diptych">
            <figure className="colx-diptych-card">
              <img
                src="/images/colorations/campaign-gradient-portrait.jpg"
                alt={t(
                  'Verres dégradés sur mesure Ophtalmic Vision',
                  'Bespoke gradient lenses by Ophtalmic Vision'
                )}
                loading="lazy"
              />
              <figcaption>
                <span>{t('Dégradés & Cocktails', 'Gradients & Cocktails')}</span>
                <p>
                  {t(
                    'Transitions lumineuses de la catégorie 3 en partie haute à la clarté absolue en partie basse.',
                    'Luminous transitions from category 3 at the top to pure clarity below.'
                  )}
                </p>
              </figcaption>
            </figure>

            <figure className="colx-diptych-card">
              <img
                src="/images/colorations/campaign-flash-mirror.jpg"
                alt={t(
                  'Traitement Flash Miroir Ophtalmic Vision',
                  'Ophtalmic Vision Flash Mirror coating'
                )}
                loading="lazy"
              />
              <figcaption>
                <span>{t('Miroirs Haute Réflexion', 'High-Reflection Mirrors')}</span>
                <p>
                  {t(
                    'Traitement Flash minéral associé à l’antireflet Verso face arrière pour une netteté sans éblouissement.',
                    'Mineral Flash mirror paired with backside Verso anti-reflective coating for glare-free precision.'
                  )}
                </p>
              </figcaption>
            </figure>
          </div>

          {/* 5-Column ISO 8980-3 Sun Category Architectural Scale */}
          <div className="colx-iso-scale">
            {ISO_CATEGORIES.map((item) => (
              <div key={item.cat} className="colx-iso-col">
                <div className="colx-iso-disc-wrap">
                  <span
                    className="colx-iso-disc"
                    style={{
                      background: `radial-gradient(circle at 35% 30%, rgba(214,193,147,${Math.max(
                        0.15,
                        1 - item.darkness
                      )}), rgba(12,12,16,${item.darkness}))`,
                    }}
                  />
                </div>
                <span className="colx-iso-num">
                  {t('Catégorie', 'Category')} {item.cat}
                </span>
                <strong className="colx-iso-range">{item.transmission}</strong>
                <p>{t(item.useFr, item.useEn)}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════════════
          ACT 4 — FLASH MIROIR & PLANO SUNSHINE LIVE EYEWEAR STUDIO
                  (FULL-BLEED WARM LIMESTONE · ZERO SHADOWS · LARGE ORBS)
         ══════════════════════════════════════════════════════════════════ */}
      <section
        ref={studioRef}
        className="colx-studio-band"
        data-header-theme="light"
      >
        <div className="shell">
          <div className="colx-studio-top">
            <div>
              <p className="colx-studio-eyebrow">
                {studioMode === 'flash'
                  ? t('Flash Miroir · 12 effets miroités', 'Flash Mirror · 12 mirror finishes')
                  : studioMode === 'plano-gris'
                    ? t('Plano Sunshine · Photochromique Gris', 'Plano Sunshine · Photochromic Grey')
                    : t('Plano Sunshine · Photochromique Bleu & Rose', 'Plano Sunshine · Photochromic Blue & Rose')}
              </p>
              <h2 className="cartier-serif-editorial colx-studio-title">
                {studioMode === 'flash' ? (
                  <>
                    Flash <em>Miroir</em>
                  </>
                ) : (
                  <>
                    Plano <em>Sunshine</em>
                  </>
                )}
              </h2>
            </div>

            <div className="colx-studio-controls">
              <div className="colx-studio-tabs">
                <button
                  type="button"
                  className={studioMode === 'flash' ? 'is-active' : ''}
                  onClick={() => setStudioMode('flash')}
                >
                  {t('Flash Miroir (12)', 'Flash Mirror (12)')}
                </button>
                <button
                  type="button"
                  className={studioMode === 'plano-gris' ? 'is-active' : ''}
                  onClick={() => setStudioMode('plano-gris')}
                >
                  {t('Plano Gris (8)', 'Plano Grey (8)')}
                </button>
                <button
                  type="button"
                  className={studioMode === 'plano-bleu-rose' ? 'is-active' : ''}
                  onClick={() => setStudioMode('plano-bleu-rose')}
                >
                  {t('Plano Bleu & Rose (4)', 'Plano Blue & Rose (4)')}
                </button>
              </div>

              <button
                type="button"
                className={`colx-studio-play ${isStudioPlaying ? 'is-playing' : ''}`}
                onClick={() => setIsStudioPlaying((p) => !p)}
              >
                <span className="colx-dot" aria-hidden="true" />
                <span>
                  {isStudioPlaying ? t('Pause', 'Pause') : t('Show', 'Show')}
                </span>
              </button>
            </div>
          </div>

          {/* Enormous Centered Sunglasses Frame — ZERO SHADOWS */}
          <div className="colx-frame-stage">
            <img
              key={activeStudioItem.frameImage}
              src={activeStudioItem.frameImage}
              alt={activeStudioItem.name}
              className="colx-frame-hero"
            />
          </div>

          {/* Active shade readout */}
          <div className="colx-active-readout">
            <strong>{activeStudioItem.name}</strong>
            {studioMode === 'flash' && activeStudioItem.recommendedBase && (
              <span>
                · {t('Base conseillée', 'Recommended base')} :{' '}
                {activeStudioItem.recommendedBase}
              </span>
            )}
          </div>

          {/* Single Balanced Horizontal Row of Large Orbs — ZERO SHADOWS */}
          <div
            className={`colx-orbs-row ${
              studioMode === 'flash' ? 'colx-orbs-row--12' : ''
            }`}
          >
            {activeStudioItems.map((item, idx) => (
              <button
                key={item.name}
                type="button"
                className={`colx-orb-btn ${
                  idx === activeStudioIdx ? 'is-active' : ''
                }`}
                style={{ ['--orb-accent' as string]: item.hex }}
                onMouseEnter={() => {
                  setIsStudioPlaying(false);
                  setActiveStudioIdx(idx);
                }}
                onClick={() => {
                  setIsStudioPlaying(false);
                  setActiveStudioIdx(idx);
                }}
              >
                <span className="colx-orb-ring">
                  <img src={item.swatchImage} alt={item.name} loading="lazy" />
                </span>
                <span className="colx-orb-label">{item.name}</span>
              </button>
            ))}
          </div>

          <p className="colx-studio-note">
            {studioMode === 'flash'
              ? t(
                  'Association possible avec toutes les colorations. Il est conseillé d’associer une coloration Gris 3 à tous les Flashs sauf pour les Flash Gold, Pink et Bronze, pour lesquels le Brun 3 est plus adapté. Traitement Antireflet Verso face arrière systématique (disponible en Verso UV).',
                  'Compatible with all Ophtalmic tints. A Grey 3 base is recommended for all Flash mirrors except Flash Gold, Pink, and Bronze, for which Brown 3 is better suited. Standard backside Verso anti-reflective coating (also available in Verso UV).'
                )
              : t(
                  'Plano Sunshine — gamme de verres photochromiques teintés dégradés : verre stock Plano +0.00, indice 1.60, traitement anti-reflet, diamètre 75 mm, base 4.',
                  'Plano Sunshine — tinted gradient photochromic stock lenses: Plano +0.00 power, 1.60 index, anti-reflective coating, 75 mm diameter, base 4.'
                )}
          </p>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════════════
          ACT 4B — XTRACTIVE FLASH FILM + PLANO SUNSHINE UV COMPARATOR
         ══════════════════════════════════════════════════════════════════ */}
      <section className="colx-tech-band" data-header-theme="dark">
        <div className="shell">
          {/* XTRActive Flash Film Split */}
          <div className="colx-tech-split">
            <div>
              <p className="eyebrow">
                <span className="eyebrow-rule" />
                {t('Transitions® XTRActive® Flash · 12 teintes', 'Transitions® XTRActive® Flash · 12 hues')}
              </p>
              <h3 className="cartier-serif-editorial colx-tech-title">
                {t(
                  <>
                    Miroité au soleil. <em>Subtil en intérieur.</em>
                  </>,
                  <>
                    Mirrored in sunlight. <em>Subtle indoors.</em>
                  </>
                )}
              </h3>
              <p className="colx-dossier-copy">
                {t(
                  'Combinez le supplément Flash minéral avec les verres Transitions® XTRActive® : totalement miroités sous l’effet des UV en extérieur, ils redeviennent clairs avec un délicat reflet Flash en intérieur. Disponible sur tous les verres Ophtalmic de fabrication (Gris & Brun + Flash Verso).',
                  'Combine mineral Flash mirror with Transitions® XTRActive® lenses: fully mirrored under UV outdoors, returning clear with a subtle Flash sheen indoors. Available on all manufactured Ophtalmic lenses (Grey & Brown + Flash Verso).'
                )}
              </p>
            </div>

            <div className="colx-tech-video-frame">
              <ViewportVideo
                src="/videos/colorations/xtractive-flash.mp4"
                className="colx-tech-video"
              />
            </div>
          </div>

          {/* Plano Sunshine UV Comparator */}
          <div className="colx-uv-block">
            <div className="colx-uv-head">
              <div>
                <p className="eyebrow">
                  <span className="eyebrow-rule" />
                  {t('Plano Sunshine · Palm Spring', 'Plano Sunshine · Palm Spring')}
                </p>
                <h3 className="cartier-serif-editorial colx-tech-title">
                  {t(
                    <>
                      Intérieur <em>/ Extérieur.</em>
                    </>,
                    <>
                      Indoors <em>/ Outdoors.</em>
                    </>
                  )}
                </h3>
              </div>
              <span className="colx-uv-cue">
                ← {t('Faites glisser pour activer les UV', 'Drag to activate UV')} →
              </span>
            </div>

            <div
              ref={compareRef}
              className="colx-uv-stage"
              onPointerDown={(e) => {
                setIsDraggingCompare(true);
                e.currentTarget.setPointerCapture(e.pointerId);
                updateCompareFromClientX(e.clientX);
              }}
              onPointerMove={(e) => {
                if (isDraggingCompare) updateCompareFromClientX(e.clientX);
              }}
              onPointerUp={() => setIsDraggingCompare(false)}
              onPointerCancel={() => setIsDraggingCompare(false)}
            >
              <img
                src={PLANO_SUNSHINE_COMPARE.outdoorImage}
                alt={t('Activé en extérieur', 'Active outdoors')}
                className="colx-uv-img"
                draggable={false}
              />
              <div
                className="colx-uv-clip"
                style={{ clipPath: `inset(0 ${100 - comparePos}% 0 0)` }}
              >
                <img
                  src={PLANO_SUNSHINE_COMPARE.indoorImage}
                  alt={t('En intérieur', 'Indoors')}
                  className="colx-uv-img"
                  draggable={false}
                />
              </div>
              <span className="colx-uv-tag colx-uv-tag--left">
                {t('Intérieur', 'Indoors')}
              </span>
              <span className="colx-uv-tag colx-uv-tag--right">
                {t('Extérieur · UV', 'Outdoors · UV')}
              </span>
              <div
                className="colx-uv-divider"
                style={{ left: `${comparePos}%` }}
                aria-hidden="true"
              >
                <span className="colx-uv-knob">⇄</span>
              </div>
            </div>

            <div className="colx-uv-specs">
              {PLANO_SUNSHINE_SPECS.map((spec) => (
                <div key={spec.labelFr} className="colx-uv-spec">
                  <span>{t(spec.labelFr, spec.labelEn)}</span>
                  <strong>{t(spec.valueFr, spec.valueEn)}</strong>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════════════
          ACT 5 — TRANSITIONS® GEN S™ FINALE & OPTICIAN CTA
         ══════════════════════════════════════════════════════════════════ */}
      <section className="colx-finale" data-header-theme="light">
        <div className="shell">
          <div className="colx-finale-head">
            <div>
              <p className="eyebrow eyebrow--light">
                <span className="eyebrow-rule" />
                {t('Verres dynamiques nouvelle génération', 'Next-generation dynamic lenses')}
              </p>
              <h2 className="cartier-serif-editorial colx-finale-title">
                Transitions® <em>GEN S™</em>
              </h2>
            </div>

            <div className="colx-finale-links">
              <a
                href="https://ophtalmic-colors.fr/"
                target="_blank"
                rel="noopener noreferrer"
                className="link-editorial"
              >
                <span>
                  {t(
                    'Pour plus d’infos, voir ophtalmic-colors.fr',
                    'For more details, visit ophtalmic-colors.fr'
                  )}
                </span>
                <span className="arrow-icon" aria-hidden="true">↗</span>
              </a>
              <button
                type="button"
                className="link-editorial"
                onClick={() => onOpenVerre('transitions-gen-s')}
              >
                <span>{t('Découvrir Transitions® GEN S™', 'Explore Transitions® GEN S™')}</span>
                <span className="arrow-icon" aria-hidden="true">→</span>
              </button>
              <a
                href="https://www.ophtalmic-espace.fr/EspaceClient/"
                target="_blank"
                rel="noopener noreferrer"
                className="link-editorial"
              >
                <span>{t('Commander sur E-SPACE', 'Order on E-SPACE')}</span>
                <span className="arrow-icon" aria-hidden="true">↗</span>
              </a>
            </div>
          </div>

          <div className="colx-gens-row">
            {TRANSITIONS_GENS_COLORS.swatches.map((sw) => (
              <div key={sw.nameFr} className="colx-gens-item">
                <img
                  src={sw.image}
                  alt={t(sw.nameFr, sw.nameEn)}
                  loading="lazy"
                />
                <span>{t(sw.nameFr, sw.nameEn)}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════════════
          FULL-SCREEN CHROMATIC LOUPE LIGHTBOX (OPENS IN-PLACE ON CLICK)
         ══════════════════════════════════════════════════════════════════ */}
      {lightboxItem && lightboxIdx !== null && (
        <div
          className="colx-loupe-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={lightboxItem.swatch.name}
          style={{ ['--loupe-accent' as string]: lightboxItem.swatch.hex }}
          onClick={() => setLightboxIdx(null)}
        >
          <div className="colx-loupe-aura" aria-hidden="true" />
          <div
            className="colx-loupe-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="colx-loupe-close"
              aria-label={t('Fermer', 'Close')}
              onClick={() => setLightboxIdx(null)}
            >
              ✕
            </button>

            <div className="colx-loupe-stage">
              <img
                key={lightboxItem.swatch.image}
                src={lightboxItem.swatch.image}
                alt={lightboxItem.swatch.name}
                className="colx-loupe-img"
              />
            </div>

            <div className="colx-loupe-info">
              <div className="colx-dossier-top">
                <span className="colx-dossier-pill">
                  {activeMeta.index} · {t(activeMeta.labelFr, activeMeta.labelEn)}
                </span>
                <span className="colx-dossier-cat">
                  {translateGroupTitle(lightboxItem.groupTitleFr)}
                </span>
              </div>

              <h3 className="cartier-serif-editorial colx-loupe-title">
                <em>{lightboxItem.swatch.name}</em>
              </h3>

              <p className="colx-dossier-copy">
                {t(activeMeta.descriptionFr, activeMeta.descriptionEn)}
              </p>

              {lightboxTransmission && (
                <div className="colx-iso-meter">
                  <div className="colx-iso-meter-head">
                    <span>{t('Transmission lumineuse', 'Light transmission')}</span>
                    <strong>{lightboxTransmission.range}</strong>
                  </div>
                  <div className="colx-iso-meter-track">
                    <div
                      className="colx-iso-meter-bar"
                      style={{ width: `${lightboxTransmission.percent}%` }}
                    />
                  </div>
                  <p className="colx-iso-meter-note">
                    {t(lightboxTransmission.labelFr, lightboxTransmission.labelEn)} · NF EN ISO 8980-3 · 100 % UV Care
                  </p>
                </div>
              )}

              {lightboxItem.noteFr && (
                <p className="colx-dossier-warning">
                  {t(
                    lightboxItem.noteFr,
                    'Available exclusively in 1.50 index. Category 4 tints are not suitable for driving.'
                  )}
                </p>
              )}

              <div className="colx-loupe-nav">
                <button
                  type="button"
                  onClick={() =>
                    setLightboxIdx(
                      (lightboxIdx - 1 + flatShowItems.length) % flatShowItems.length
                    )
                  }
                >
                  ← {t('Précédent', 'Previous')}
                </button>
                <span className="colx-loupe-count">
                  {String(lightboxIdx + 1).padStart(2, '0')} /{' '}
                  {String(flatShowItems.length).padStart(2, '0')}
                </span>
                <button
                  type="button"
                  onClick={() =>
                    setLightboxIdx((lightboxIdx + 1) % flatShowItems.length)
                  }
                >
                  {t('Suivant', 'Next')} →
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
