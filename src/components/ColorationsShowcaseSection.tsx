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
  type ColorCollectionId,
  type ColorSwatch,
} from '../data/colorations';
import { useLocale } from '../i18n/LocaleContext';

interface ColorationsShowcaseSectionProps {
  onOpenVerre?: (id: string) => void;
}

interface FlatShowItem {
  swatch: ColorSwatch;
  groupTitleFr: string;
  noteFr?: string;
}

function getCategoryTransmission(groupTitleFr: string): {
  labelFr: string;
  labelEn: string;
  percent: number;
  range: string;
} {
  const lower = groupTitleFr.toLowerCase();
  if (lower.includes('catégorie 0')) {
    return { labelFr: 'Confort & esthétique', labelEn: 'Comfort & aesthetic', percent: 90, range: '80 – 100 %' };
  }
  if (lower.includes('catégorie 1') || lower.includes('cocktails')) {
    return { labelFr: 'Luminosité douce', labelEn: 'Soft daylight', percent: 62, range: '43 – 80 %' };
  }
  if (lower.includes('catégorie 2-3') || lower.includes('bi-dégradé')) {
    return { labelFr: 'Ensoleillement moyen à fort', labelEn: 'Medium to bright sun', percent: 26, range: '8 – 43 %' };
  }
  if (lower.includes('catégorie 2')) {
    return { labelFr: 'Ensoleillement modéré', labelEn: 'Moderate sunlight', percent: 32, range: '18 – 43 %' };
  }
  if (lower.includes('catégorie 4')) {
    return { labelFr: 'Haute montagne & mer extrême', labelEn: 'Extreme sun & glacier', percent: 6, range: '3 – 8 %' };
  }
  if (lower.includes('catégorie 3')) {
    return { labelFr: 'Forte luminosité solaire', labelEn: 'Strong sunlight', percent: 14, range: '8 – 18 %' };
  }
  return { labelFr: 'Filtration solaire sur mesure', labelEn: 'Bespoke sun filtration', percent: 30, range: 'NF EN ISO 8980-3' };
}

export function ColorationsShowcaseSection({
  onOpenVerre,
}: ColorationsShowcaseSectionProps) {
  const { t } = useLocale();
  const [activeCollection, setActiveCollection] =
    useState<ColorCollectionId>('classiques');
  const [activeSubGroup, setActiveSubGroup] = useState<string>('all');
  const [spotIndex, setSpotIndex] = useState<number>(0);
  const [isShowPlaying, setIsShowPlaying] = useState<boolean>(true);
  const [activeFlashIdx, setActiveFlashIdx] = useState<number>(0);
  const [planoMode, setPlanoMode] = useState<'gris' | 'bleu-rose'>('gris');
  const [activePlanoIdx, setActivePlanoIdx] = useState<number>(5);
  const [comparePos, setComparePos] = useState<number>(52);
  const [isDraggingCompare, setIsDraggingCompare] = useState<boolean>(false);
  const [tilt, setTilt] = useState<{ rx: number; ry: number }>({ rx: 0, ry: 0 });
  const compareRef = useRef<HTMLDivElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);

  const activeMeta = useMemo(
    () =>
      COLOR_COLLECTIONS_META.find((c) => c.id === activeCollection) ??
      COLOR_COLLECTIONS_META[0],
    [activeCollection]
  );

  const isSwatchCollection =
    activeCollection === 'classiques' ||
    activeCollection === 'degrades' ||
    activeCollection === 'bi-degrades' ||
    activeCollection === 'cocktails' ||
    activeCollection === 'styles';

  const currentGroups = useMemo(
    () => (isSwatchCollection ? COLORATIONS_GROUPS[activeCollection] : []),
    [activeCollection, isSwatchCollection]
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

  const planoItems =
    planoMode === 'gris' ? PLANO_SUNSHINE_GRIS : PLANO_SUNSHINE_BLEU_ROSE;

  // Clamp indices when switching collections or filters
  useEffect(() => {
    setSpotIndex(0);
  }, [activeCollection, activeSubGroup]);

  useEffect(() => {
    setActivePlanoIdx(planoMode === 'gris' ? 5 : 0);
  }, [planoMode]);

  // Auto-playing Chromatic Show timer
  useEffect(() => {
    if (!isShowPlaying) return;
    const id = window.setInterval(() => {
      if (isSwatchCollection && flatShowItems.length > 1) {
        setSpotIndex((prev) => (prev + 1) % flatShowItems.length);
      } else if (activeCollection === 'flashs') {
        setActiveFlashIdx((prev) => (prev + 1) % FLASH_MIROIR_ITEMS.length);
      } else if (activeCollection === 'photochromiques') {
        setActivePlanoIdx((prev) => (prev + 1) % planoItems.length);
      }
    }, 2800);
    return () => window.clearInterval(id);
  }, [
    isShowPlaying,
    isSwatchCollection,
    flatShowItems.length,
    activeCollection,
    planoItems.length,
  ]);

  const handleSelectCollection = (id: ColorCollectionId) => {
    setActiveCollection(id);
    setActiveSubGroup('all');
    setSpotIndex(0);
  };

  const updateCompareFromClientX = (clientX: number) => {
    const el = compareRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const pct = Math.max(4, Math.min(96, ((clientX - rect.left) / rect.width) * 100));
    setComparePos(pct);
  };

  const activeSpot = flatShowItems[spotIndex] ?? flatShowItems[0];
  const activeFlash = FLASH_MIROIR_ITEMS[activeFlashIdx] ?? FLASH_MIROIR_ITEMS[0];
  const activePlano = planoItems[activePlanoIdx] ?? planoItems[0];

  const liveAccentHex = isSwatchCollection
    ? activeSpot?.swatch.hex ?? activeMeta.accentHex
    : activeCollection === 'flashs'
      ? activeFlash.hex
      : activePlano.hex;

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

  const transmission = activeSpot
    ? getCategoryTransmission(activeSpot.groupTitleFr)
    : null;

  const scrollToTheater = () => {
    stageRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      className="colors-show-section"
      data-header-theme="dark"
      style={{ ['--show-accent' as string]: liveAccentHex }}
      aria-label={t(
        'Le Show Chromatique Ophtalmic Colors',
        'Ophtalmic Colors Chromatic Show'
      )}
    >
      {/* Dynamic Atmospheric Chromatic Aura */}
      <div className="colors-show-aura" aria-hidden="true" />
      <div className="colors-show-aura colors-show-aura--secondary" aria-hidden="true" />

      <div className="shell colors-show-shell">
        {/* ── EDITORIAL OPENING ────────────────────────────────────────── */}
        <div className="colors-show-header">
          <div className="colors-show-head-left">
            <p className="eyebrow">
              <span className="eyebrow-rule" />
              {t(
                'Ophtalmic Colors · Le Show Chromatique',
                'Ophtalmic Colors · The Chromatic Show'
              )}
            </p>
            <h2 className="cartier-serif-editorial colors-show-title">
              {t(
                <>
                  Colorez <em>votre regard.</em>
                </>,
                <>
                  Color <em>your vision.</em>
                </>
              )}
            </h2>
          </div>

          <div className="colors-show-head-right">
            <p className="colors-show-lead">
              {t(
                'Un regard, mille possibilités. Plus de 180 teintes officielles mises en lumière — des grands classiques aux effets miroités Flash et photochromiques.',
                'One gaze, a thousand possibilities. Over 180 official tints staged in light — from timeless classics to Flash mirrors and photochromic lenses.'
              )}
            </p>
            <div className="colors-show-metrics">
              <div>
                <strong>180+</strong>
                <span>{t('Teintes', 'Tints')}</span>
              </div>
              <div>
                <strong>7</strong>
                <span>{t('Collections', 'Collections')}</span>
              </div>
              <div>
                <strong>100 %</strong>
                <span>{t('UVA / UVB', 'UVA / UVB')}</span>
              </div>
            </div>
          </div>
        </div>

        {/* ── FLOATING DARK-GLASS COLLECTION DOCK ──────────────────────── */}
        <div
          className="colors-dock"
          role="tablist"
          aria-label={t('Collections de colorations', 'Tint collections')}
        >
          {COLOR_COLLECTIONS_META.map((col) => {
            const isActive = col.id === activeCollection;
            return (
              <button
                key={col.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                className={`colors-dock-pill ${isActive ? 'is-active' : ''}`}
                style={{ ['--pill-accent' as string]: col.accentHex }}
                onClick={() => handleSelectCollection(col.id)}
              >
                <span className="colors-dock-orb" aria-hidden="true">
                  <img src={col.previewImage} alt="" loading="lazy" />
                </span>
                <span className="colors-dock-text">
                  <span className="colors-dock-index">
                    {col.index} · {col.count}
                  </span>
                  <span className="colors-dock-label">
                    {t(col.labelFr, col.labelEn)}
                  </span>
                </span>
              </button>
            );
          })}
        </div>

        {/* ── SPOTLIGHT THEATER STAGE ─────────────────────────────────── */}
        <div ref={stageRef} className="colors-theater">
          {/* Top Theater Controls Bar */}
          <div className="colors-theater-topbar">
            <div className="colors-theater-meta">
              <span className="colors-theater-badge">
                {activeMeta.index} · {t(activeMeta.labelFr, activeMeta.labelEn)}
              </span>
              <span className="colors-theater-tagline">
                {t(activeMeta.taglineFr, activeMeta.taglineEn)}
              </span>
            </div>

            <div className="colors-theater-controls">
              <button
                type="button"
                className={`colors-play-btn ${isShowPlaying ? 'is-playing' : ''}`}
                onClick={() => setIsShowPlaying((p) => !p)}
              >
                <span className="colors-play-dot" aria-hidden="true" />
                <span>
                  {isShowPlaying
                    ? t('Show en cours · Pause', 'Show playing · Pause')
                    : t('Lancer le Show', 'Play Show')}
                </span>
              </button>

              <div className="colors-nav-arrows">
                <button
                  type="button"
                  aria-label={t('Teinte précédente', 'Previous tint')}
                  onClick={() => {
                    setIsShowPlaying(false);
                    if (isSwatchCollection && flatShowItems.length > 0) {
                      setSpotIndex(
                        (prev) =>
                          (prev - 1 + flatShowItems.length) % flatShowItems.length
                      );
                    } else if (activeCollection === 'flashs') {
                      setActiveFlashIdx(
                        (prev) =>
                          (prev - 1 + FLASH_MIROIR_ITEMS.length) %
                          FLASH_MIROIR_ITEMS.length
                      );
                    } else if (activeCollection === 'photochromiques') {
                      setActivePlanoIdx(
                        (prev) => (prev - 1 + planoItems.length) % planoItems.length
                      );
                    }
                  }}
                >
                  ‹
                </button>
                <span className="colors-counter">
                  {String(
                    (isSwatchCollection
                      ? spotIndex
                      : activeCollection === 'flashs'
                        ? activeFlashIdx
                        : activePlanoIdx) + 1
                  ).padStart(2, '0')}{' '}
                  /{' '}
                  {String(
                    isSwatchCollection
                      ? flatShowItems.length
                      : activeCollection === 'flashs'
                        ? FLASH_MIROIR_ITEMS.length
                        : planoItems.length
                  ).padStart(2, '0')}
                </span>
                <button
                  type="button"
                  aria-label={t('Teinte suivante', 'Next tint')}
                  onClick={() => {
                    setIsShowPlaying(false);
                    if (isSwatchCollection && flatShowItems.length > 0) {
                      setSpotIndex((prev) => (prev + 1) % flatShowItems.length);
                    } else if (activeCollection === 'flashs') {
                      setActiveFlashIdx(
                        (prev) => (prev + 1) % FLASH_MIROIR_ITEMS.length
                      );
                    } else if (activeCollection === 'photochromiques') {
                      setActivePlanoIdx((prev) => (prev + 1) % planoItems.length);
                    }
                  }}
                >
                  ›
                </button>
              </div>
            </div>
          </div>

          {/* ── SPOTLIGHT FOR COLLECTIONS 01–05 (FLOATING OPTICAL JEWEL) ─ */}
          {isSwatchCollection && activeSpot && (
            <div className="colors-spotlight-grid">
              <div
                className="colors-pedestal"
                onMouseMove={(e) => {
                  const rect = e.currentTarget.getBoundingClientRect();
                  const x = (e.clientX - rect.left) / rect.width - 0.5;
                  const y = (e.clientY - rect.top) / rect.height - 0.5;
                  setTilt({ rx: -y * 14, ry: x * 14 });
                }}
                onMouseLeave={() => setTilt({ rx: 0, ry: 0 })}
              >
                <div className="colors-pedestal-ring" aria-hidden="true" />
                <div className="colors-pedestal-ring colors-pedestal-ring--outer" aria-hidden="true" />
                <div
                  className="colors-pedestal-lens-wrap"
                  style={{
                    transform: `perspective(900px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
                  }}
                >
                  <img
                    key={activeSpot.swatch.image}
                    src={activeSpot.swatch.image}
                    alt={activeSpot.swatch.name}
                    className="colors-pedestal-lens"
                  />
                  <span className="colors-pedestal-sheen" aria-hidden="true" />
                </div>
                <div className="colors-pedestal-floor" aria-hidden="true" />
              </div>

              <div className="colors-dossier">
                <span className="colors-dossier-cat">
                  {translateGroupTitle(activeSpot.groupTitleFr)}
                </span>
                <h3
                  key={activeSpot.swatch.name}
                  className="cartier-serif-editorial colors-dossier-name"
                >
                  <em>{activeSpot.swatch.name}</em>
                </h3>
                <p className="colors-dossier-desc">
                  {t(activeMeta.descriptionFr, activeMeta.descriptionEn)}
                </p>

                {transmission && (
                  <div className="colors-transmission-box">
                    <div className="colors-transmission-head">
                      <span>{t('Transmission lumineuse', 'Light transmission')}</span>
                      <strong>{transmission.range}</strong>
                    </div>
                    <div className="colors-transmission-track">
                      <div
                        className="colors-transmission-fill"
                        style={{ width: `${transmission.percent}%` }}
                      />
                    </div>
                    <p className="colors-transmission-caption">
                      {t(transmission.labelFr, transmission.labelEn)} · NF EN ISO 8980-3 · 100 % UV Care
                    </p>
                  </div>
                )}

                {activeSpot.noteFr && (
                  <div className="colors-dossier-alert" role="note">
                    {t(
                      activeSpot.noteFr,
                      'Available exclusively in 1.50 index. Category 4 tints are not suitable for driving.'
                    )}
                  </div>
                )}

                {/* Progress hairline for active show */}
                {isShowPlaying && (
                  <div
                    key={`prog-${activeCollection}-${spotIndex}`}
                    className="colors-show-progress"
                    aria-hidden="true"
                  />
                )}
              </div>
            </div>
          )}

          {/* ── SPOTLIGHT FOR COLLECTION 06: FLASH MIROIR FRAME RUNWAY ── */}
          {activeCollection === 'flashs' && (
            <div className="colors-spotlight-grid colors-spotlight-grid--frame">
              <div className="colors-pedestal colors-pedestal--frame">
                <div className="colors-pedestal-ring" aria-hidden="true" />
                <img
                  key={activeFlash.frameImage}
                  src={activeFlash.frameImage}
                  alt={`Flash Miroir ${activeFlash.name}`}
                  className="colors-pedestal-frame"
                />
                <div className="colors-pedestal-floor" aria-hidden="true" />
              </div>

              <div className="colors-dossier">
                <span className="colors-dossier-cat">
                  {t('Flash Miroir · 12 effets miroités', 'Flash Mirror · 12 mirror finishes')}
                </span>
                <h3
                  key={activeFlash.name}
                  className="cartier-serif-editorial colors-dossier-name"
                >
                  Flash <em>{activeFlash.name}</em>
                </h3>
                <p className="colors-dossier-desc">
                  {t(
                    'Association possible avec toutes les colorations. Il est conseillé d’associer une coloration Gris 3 à tous les Flashs, sauf pour les Flash Gold, Pink et Bronze pour lesquels le Brun 3 est plus adapté. Traitement Antireflet Verso face arrière systématique (disponible en Verso UV).',
                    'Compatible with all Ophtalmic tints. A Grey 3 base is recommended for all Flash mirrors except Flash Gold, Pink, and Bronze, which pair best with Brown 3. Standard backside Verso anti-reflective coating (also available in Verso UV).'
                  )}
                </p>

                <div className="colors-flash-meta-row">
                  <div className="colors-flash-meta-chip">
                    <span>{t('Base conseillée', 'Recommended base')}</span>
                    <strong>{activeFlash.recommendedBase ?? 'Gris 3'}</strong>
                  </div>
                  <div className="colors-flash-meta-chip">
                    <span>{t('Face arrière', 'Backside')}</span>
                    <strong>Antireflet Verso / UV</strong>
                  </div>
                </div>

                {/* Live 12 Flash Mirror Discs */}
                <div className="colors-mini-runway">
                  {FLASH_MIROIR_ITEMS.map((item, idx) => (
                    <button
                      key={item.name}
                      type="button"
                      className={`colors-mini-orb ${
                        idx === activeFlashIdx ? 'is-active' : ''
                      }`}
                      style={{ ['--orb-accent' as string]: item.hex }}
                      onClick={() => {
                        setIsShowPlaying(false);
                        setActiveFlashIdx(idx);
                      }}
                    >
                      <img src={item.swatchImage} alt={item.name} loading="lazy" />
                      <span>{item.name}</span>
                    </button>
                  ))}
                </div>

                {isShowPlaying && (
                  <div
                    key={`prog-flash-${activeFlashIdx}`}
                    className="colors-show-progress"
                    aria-hidden="true"
                  />
                )}
              </div>
            </div>
          )}

          {/* ── SPOTLIGHT FOR COLLECTION 07: PLANO SUNSHINE RUNWAY ───── */}
          {activeCollection === 'photochromiques' && (
            <div className="colors-spotlight-grid colors-spotlight-grid--frame">
              <div className="colors-pedestal colors-pedestal--frame">
                <div className="colors-pedestal-ring" aria-hidden="true" />
                <img
                  key={activePlano.frameImage}
                  src={activePlano.frameImage}
                  alt={`Plano Sunshine ${activePlano.name}`}
                  className="colors-pedestal-frame"
                />
                <div className="colors-pedestal-floor" aria-hidden="true" />
              </div>

              <div className="colors-dossier">
                <div className="colors-plano-switch">
                  <button
                    type="button"
                    className={planoMode === 'gris' ? 'is-active' : ''}
                    onClick={() => setPlanoMode('gris')}
                  >
                    {t('Photochromique Gris (8)', 'Photochromic Grey (8)')}
                  </button>
                  <button
                    type="button"
                    className={planoMode === 'bleu-rose' ? 'is-active' : ''}
                    onClick={() => setPlanoMode('bleu-rose')}
                  >
                    {t('Photochromique Bleu & Rose (4)', 'Photochromic Blue & Rose (4)')}
                  </button>
                </div>

                <h3
                  key={activePlano.name}
                  className="cartier-serif-editorial colors-dossier-name"
                >
                  Plano Sunshine <em>{activePlano.name}</em>
                </h3>
                <p className="colors-dossier-desc">
                  {t(
                    'Gamme de verres photochromiques teintés dégradés. Un look tendance et lumineux qui s’intensifie automatiquement au soleil tout en restant confortable en intérieur.',
                    'Tinted gradient photochromic lenses offering a refined, luminous look that automatically deepens in sunlight while staying effortless indoors.'
                  )}
                </p>

                <div className="colors-mini-runway colors-mini-runway--4">
                  {planoItems.map((item, idx) => (
                    <button
                      key={item.name}
                      type="button"
                      className={`colors-mini-orb ${
                        idx === activePlanoIdx ? 'is-active' : ''
                      }`}
                      style={{ ['--orb-accent' as string]: item.hex }}
                      onClick={() => {
                        setIsShowPlaying(false);
                        setActivePlanoIdx(idx);
                      }}
                    >
                      <img src={item.swatchImage} alt={item.name} loading="lazy" />
                      <span>{item.name}</span>
                    </button>
                  ))}
                </div>

                {isShowPlaying && (
                  <div
                    key={`prog-plano-${planoMode}-${activePlanoIdx}`}
                    className="colors-show-progress"
                    aria-hidden="true"
                  />
                )}
              </div>
            </div>
          )}
        </div>

        {/* ── ILLUMINATED GALLERY BELOW THE THEATER (COLLECTIONS 01–05) ─ */}
        {isSwatchCollection && (
          <div className="colors-runway-gallery">
            {currentGroups.length > 1 && (
              <div className="colors-filter-bar">
                <button
                  type="button"
                  className={`colors-filter-chip ${
                    activeSubGroup === 'all' ? 'is-active' : ''
                  }`}
                  onClick={() => setActiveSubGroup('all')}
                >
                  {t('Tout voir', 'View all')} · {activeMeta.count}
                </button>
                {currentGroups.map((grp) => (
                  <button
                    key={grp.titleFr}
                    type="button"
                    className={`colors-filter-chip ${
                      activeSubGroup === grp.titleFr ? 'is-active' : ''
                    }`}
                    onClick={() => setActiveSubGroup(grp.titleFr)}
                  >
                    {translateGroupTitle(grp.titleFr)} · {grp.swatches.length}
                  </button>
                ))}
              </div>
            )}

            <div className="colors-runway-groups">
              {filteredGroups.map((group) => (
                <div key={group.titleFr} className="colors-runway-group">
                  <div className="colors-runway-group-head">
                    <h4>{translateGroupTitle(group.titleFr)}</h4>
                    <span>
                      {group.swatches.length}{' '}
                      {t(
                        group.swatches.length > 1 ? 'teintes' : 'teinte',
                        group.swatches.length > 1 ? 'tints' : 'tint'
                      )}
                    </span>
                  </div>

                  {group.noteFr && (
                    <div className="colors-dossier-alert" style={{ marginBottom: '1.25rem' }}>
                      {t(
                        group.noteFr,
                        'Available exclusively in 1.50 index. Category 4 tints are not suitable for driving.'
                      )}
                    </div>
                  )}

                  <div className="colors-disc-grid">
                    {group.swatches.map((swatch) => {
                      const flatIdx = flatShowItems.findIndex(
                        (f) =>
                          f.swatch.name === swatch.name &&
                          f.groupTitleFr === group.titleFr
                      );
                      const isSelected = flatIdx === spotIndex;
                      return (
                        <button
                          key={`${group.titleFr}-${swatch.name}`}
                          type="button"
                          className={`colors-disc-card ${
                            isSelected ? 'is-selected' : ''
                          }`}
                          style={{ ['--disc-accent' as string]: swatch.hex }}
                          onMouseEnter={() => {
                            if (flatIdx >= 0) setSpotIndex(flatIdx);
                          }}
                          onClick={() => {
                            if (flatIdx >= 0) {
                              setIsShowPlaying(false);
                              setSpotIndex(flatIdx);
                              scrollToTheater();
                            }
                          }}
                        >
                          <span className="colors-disc-glow" aria-hidden="true" />
                          <div className="colors-disc-img-wrap">
                            <img
                              src={swatch.image}
                              alt={swatch.name}
                              loading="lazy"
                              decoding="async"
                            />
                          </div>
                          <span className="colors-disc-name">{swatch.name}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ── EXTRA SHOWCASE FOR FLASHS: TRANSITIONS XTRACTIVE FLASH ──── */}
        {activeCollection === 'flashs' && (
          <div className="colors-xtractive-panel">
            <div>
              <p className="eyebrow">
                <span className="eyebrow-rule" />
                {t('12 teintes tendances · Intérieur & Extérieur', '12 trending hues · Indoors & Outdoors')}
              </p>
              <h4 className="cartier-serif-editorial colors-xtractive-heading">
                {t(
                  <>
                    Les verres <em>XTRActive® Flash.</em>
                  </>,
                  <>
                    <em>XTRActive® Flash</em> lenses.
                  </>
                )}
              </h4>
              <p className="colors-dossier-desc">
                {t(
                  'Sophistiquez votre look avec nos verres XTRActive® Flash. Combinez le supplément Flash minéral avec les verres Transitions® XTRActive® : totalement miroités sous l’effet des UV en extérieur, ils redeviennent clairs avec un subtil effet Flash en intérieur.',
                  'Combine the mineral Flash mirror finish with Transitions® XTRActive® lenses: fully mirrored under UV outdoors, returning to clear with a subtle Flash sheen indoors.'
                )}
              </p>
              <p className="colors-xtractive-subnote">
                {t(
                  'Disponible sur tous les verres Ophtalmic de fabrication (Transitions® XTRActive® Gris et Brun + supplément Flash Verso).',
                  'Available on all manufactured Ophtalmic lenses (Transitions® XTRActive® Grey & Brown + Flash Verso supplement).'
                )}
              </p>
            </div>

            <div className="colors-xtractive-orbs">
              {FLASH_MIROIR_ITEMS.map((item, idx) => (
                <button
                  key={`xtr-${item.name}`}
                  type="button"
                  className={`colors-disc-card ${
                    idx === activeFlashIdx ? 'is-selected' : ''
                  }`}
                  style={{ ['--disc-accent' as string]: item.hex }}
                  onClick={() => {
                    setIsShowPlaying(false);
                    setActiveFlashIdx(idx);
                    scrollToTheater();
                  }}
                >
                  <span className="colors-disc-glow" aria-hidden="true" />
                  <div className="colors-disc-img-wrap">
                    <img src={item.swatchImage} alt={item.name} loading="lazy" />
                  </div>
                  <span className="colors-disc-name">{item.name}</span>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* ── EXTRA SHOWCASE FOR PHOTOCHROMIQUES: COMPARATOR + SPECS + GEN S ─ */}
        {activeCollection === 'photochromiques' && (
          <div className="colors-photo-extras">
            {/* Interactive Intérieur / Extérieur UV Slider */}
            <div className="colors-compare-panel">
              <div className="colors-compare-top">
                <div>
                  <p className="eyebrow">
                    <span className="eyebrow-rule" />
                    {t('Démonstration interactive · Palm Spring', 'Interactive demonstration · Palm Spring')}
                  </p>
                  <h4 className="cartier-serif-editorial colors-xtractive-heading">
                    {t(
                      <>
                        Intérieur <em>/ Extérieur.</em>
                      </>,
                      <>
                        Indoors <em>/ Outdoors.</em>
                      </>
                    )}
                  </h4>
                </div>
                <span className="colors-compare-cue">
                  ← {t('Faites glisser pour activer les UV', 'Drag to activate UV')} →
                </span>
              </div>

              <div
                ref={compareRef}
                className="colors-compare-canvas"
                onPointerDown={(e) => {
                  setIsDraggingCompare(true);
                  e.currentTarget.setPointerCapture(e.pointerId);
                  updateCompareFromClientX(e.clientX);
                }}
                onPointerMove={(e) => {
                  if (isDraggingCompare) {
                    updateCompareFromClientX(e.clientX);
                  }
                }}
                onPointerUp={() => setIsDraggingCompare(false)}
                onPointerCancel={() => setIsDraggingCompare(false)}
              >
                <img
                  src={PLANO_SUNSHINE_COMPARE.outdoorImage}
                  alt={t('Plano Sunshine activé en extérieur', 'Plano Sunshine outdoors')}
                  className="colors-compare-img"
                  draggable={false}
                />
                <div
                  className="colors-compare-clip"
                  style={{ clipPath: `inset(0 ${100 - comparePos}% 0 0)` }}
                >
                  <img
                    src={PLANO_SUNSHINE_COMPARE.indoorImage}
                    alt={t('Plano Sunshine en intérieur', 'Plano Sunshine indoors')}
                    className="colors-compare-img"
                    draggable={false}
                  />
                </div>
                <span className="colors-compare-pill colors-compare-pill--left">
                  {t('Intérieur', 'Indoors')}
                </span>
                <span className="colors-compare-pill colors-compare-pill--right">
                  {t('Extérieur · UV', 'Outdoors · UV')}
                </span>
                <div
                  className="colors-compare-divider"
                  style={{ left: `${comparePos}%` }}
                  aria-hidden="true"
                >
                  <span className="colors-compare-knob">⇄</span>
                </div>
              </div>

              {/* 6 Technical Specs */}
              <div className="colors-photo-specs">
                {PLANO_SUNSHINE_SPECS.map((spec) => (
                  <div key={spec.labelFr} className="colors-photo-spec">
                    <span>{t(spec.labelFr, spec.labelEn)}</span>
                    <strong>{t(spec.valueFr, spec.valueEn)}</strong>
                  </div>
                ))}
              </div>
            </div>

            {/* Transitions® GEN S™ Luminous Showcase */}
            <div className="colors-gens-panel">
              <div className="colors-gens-visual">
                <img
                  src={TRANSITIONS_GENS_COLORS.heroImage}
                  alt="Transitions® GEN S™"
                  loading="lazy"
                />
              </div>
              <div className="colors-gens-content">
                <div className="colors-gens-top">
                  <div>
                    <p className="eyebrow">
                      <span className="eyebrow-rule" />
                      {t('Verres dynamiques nouvelle génération', 'Next-generation dynamic lenses')}
                    </p>
                    <h4 className="cartier-serif-editorial colors-xtractive-heading">
                      Transitions® <em>GEN S™</em>
                    </h4>
                  </div>
                  {onOpenVerre && (
                    <button
                      type="button"
                      className="btn-editorial-outline"
                      onClick={() => onOpenVerre('transitions-gen-s')}
                    >
                      <span>{t('Découvrir la fiche complète', 'Explore full page')}</span>
                      <span aria-hidden="true">→</span>
                    </button>
                  )}
                </div>

                <div className="colors-gens-orbs">
                  {TRANSITIONS_GENS_COLORS.swatches.map((sw) => (
                    <div key={sw.nameFr} className="colors-gens-orb">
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
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
