import { useMemo, useRef, useState } from 'react';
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

interface LightboxState {
  swatch: ColorSwatch;
  collectionLabel: string;
  groupTitle: string;
  note?: string;
}

export function ColorationsShowcaseSection({
  onOpenVerre,
}: ColorationsShowcaseSectionProps) {
  const { t } = useLocale();
  const [activeCollection, setActiveCollection] =
    useState<ColorCollectionId>('classiques');
  const [activeSubGroup, setActiveSubGroup] = useState<string>('all');
  const [activeFlashIdx, setActiveFlashIdx] = useState<number>(0);
  const [activePlanoGrisIdx, setActivePlanoGrisIdx] = useState<number>(5); // Palm Spring
  const [activePlanoBlueIdx, setActivePlanoBlueIdx] = useState<number>(0);
  const [comparePos, setComparePos] = useState<number>(52);
  const [isDraggingCompare, setIsDraggingCompare] = useState<boolean>(false);
  const [lightbox, setLightbox] = useState<LightboxState | null>(null);
  const compareRef = useRef<HTMLDivElement | null>(null);

  const activeMeta = useMemo(
    () =>
      COLOR_COLLECTIONS_META.find((c) => c.id === activeCollection) ??
      COLOR_COLLECTIONS_META[0],
    [activeCollection]
  );

  const handleSelectCollection = (id: ColorCollectionId) => {
    setActiveCollection(id);
    setActiveSubGroup('all');
  };

  const updateCompareFromClientX = (clientX: number) => {
    const el = compareRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const pct = Math.max(4, Math.min(96, ((clientX - rect.left) / rect.width) * 100));
    setComparePos(pct);
  };

  const isSwatchCollection =
    activeCollection === 'classiques' ||
    activeCollection === 'degrades' ||
    activeCollection === 'bi-degrades' ||
    activeCollection === 'cocktails' ||
    activeCollection === 'styles';

  const currentGroups = isSwatchCollection
    ? COLORATIONS_GROUPS[activeCollection]
    : [];

  const filteredGroups =
    activeSubGroup === 'all'
      ? currentGroups
      : currentGroups.filter((g) => g.titleFr === activeSubGroup);

  const activeFlash = FLASH_MIROIR_ITEMS[activeFlashIdx] ?? FLASH_MIROIR_ITEMS[0];
  const activePlanoGris =
    PLANO_SUNSHINE_GRIS[activePlanoGrisIdx] ?? PLANO_SUNSHINE_GRIS[0];
  const activePlanoBlue =
    PLANO_SUNSHINE_BLEU_ROSE[activePlanoBlueIdx] ?? PLANO_SUNSHINE_BLEU_ROSE[0];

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

  return (
    <section
      className="colors-studio-section"
      data-header-theme="dark"
      aria-label={t(
        'Studio Ophtalmic Colors — Gamme solaire et colorations',
        'Ophtalmic Colors Studio — Sun & Tint Collection'
      )}
    >
      {/* ── DARK ARCHITECTURAL HEADER & 7-COLLECTION INDEX ──────────────── */}
      <div className="colors-studio-header">
        <div className="shell">
          <div className="colors-studio-head-grid">
            <div>
              <p className="eyebrow">
                <span className="eyebrow-rule" />
                {t(
                  'Ophtalmic Colors · Gamme Solaire & Colorations',
                  'Ophtalmic Colors · Sun & Tint Collection'
                )}
              </p>
              <h2 className="cartier-serif-editorial colors-studio-title">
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

            <div className="colors-studio-intro">
              <p>
                {t(
                  'Un regard, mille possibilités. Explorez l’intégralité du nuancier officiel Ophtalmic Colors : teintes unies classiques, dégradés subtils, bi-dégradés, cocktails lumineux, styles créatifs, miroirs Flash et verres photochromiques.',
                  'One gaze, a thousand possibilities. Explore the complete official Ophtalmic Colors palette: classic solid tints, refined gradients, bi-gradients, radiant cocktails, creative styles, Flash mirrors, and photochromic lenses.'
                )}
              </p>
              <div className="colors-studio-stats">
                <div>
                  <strong>180+</strong>
                  <span>{t('Teintes & nuances', 'Tints & nuances')}</span>
                </div>
                <div>
                  <strong>7</strong>
                  <span>{t('Collections officielles', 'Official collections')}</span>
                </div>
                <div>
                  <strong>100 %</strong>
                  <span>{t('Protection UVA / UVB', 'UVA / UVB protection')}</span>
                </div>
              </div>
            </div>
          </div>

          {/* 7-COLLECTION ARCHITECTURAL TAB BAR */}
          <div
            className="colors-tabs-bar"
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
                  className={`colors-tab-btn ${isActive ? 'is-active' : ''}`}
                  onClick={() => handleSelectCollection(col.id)}
                >
                  <span className="colors-tab-index">{col.index}</span>
                  <span className="colors-tab-label">
                    {t(col.labelFr, col.labelEn)}
                  </span>
                  <span className="colors-tab-count">{col.count}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* ── ACTIVE COLLECTION STAGE (CRISP IVORY / WHITE GALLERY) ───────── */}
      <div className="colors-studio-stage" data-header-theme="light">
        <div className="shell">
          {/* Active Collection Header */}
          <div className="colors-collection-banner">
            <div>
              <p className="eyebrow eyebrow--light">
                <span className="eyebrow-rule" />
                {activeMeta.index} · {t(activeMeta.taglineFr, activeMeta.taglineEn)}
              </p>
              <h3 className="colors-collection-title">
                {t(activeMeta.labelFr, activeMeta.labelEn)}
              </h3>
            </div>
            <p className="colors-collection-desc">
              {t(activeMeta.descriptionFr, activeMeta.descriptionEn)}
            </p>
          </div>

          {/* ── COLLECTIONS 01–05: SWATCH GALLERIES ─────────────────────── */}
          {isSwatchCollection && (
            <>
              {currentGroups.length > 1 && (
                <div className="colors-subfilter-bar">
                  <button
                    type="button"
                    className={`colors-subfilter-pill ${
                      activeSubGroup === 'all' ? 'is-active' : ''
                    }`}
                    onClick={() => setActiveSubGroup('all')}
                  >
                    {t('Toutes les catégories', 'All categories')} ({activeMeta.count})
                  </button>
                  {currentGroups.map((grp) => (
                    <button
                      key={grp.titleFr}
                      type="button"
                      className={`colors-subfilter-pill ${
                        activeSubGroup === grp.titleFr ? 'is-active' : ''
                      }`}
                      onClick={() => setActiveSubGroup(grp.titleFr)}
                    >
                      {translateGroupTitle(grp.titleFr)} ({grp.swatches.length})
                    </button>
                  ))}
                </div>
              )}

              <div className="colors-groups-stack">
                {filteredGroups.map((group) => (
                  <div key={group.titleFr} className="colors-group-block">
                    <div className="colors-group-head">
                      <h4 className="colors-group-title">
                        {translateGroupTitle(group.titleFr)}
                      </h4>
                      <span className="colors-group-count">
                        {group.swatches.length}{' '}
                        {t(
                          group.swatches.length > 1 ? 'teintes' : 'teinte',
                          group.swatches.length > 1 ? 'tints' : 'tint'
                        )}
                      </span>
                    </div>

                    {group.noteFr && (
                      <div className="colors-group-alert" role="note">
                        <span className="colors-group-alert-dot" aria-hidden="true" />
                        <p>
                          {t(
                            group.noteFr,
                            'Available exclusively in 1.50 index. Category 4 tints are not suitable for driving.'
                          )}
                        </p>
                      </div>
                    )}

                    <div className="colors-swatch-grid">
                      {group.swatches.map((swatch) => (
                        <button
                          key={`${group.titleFr}-${swatch.name}`}
                          type="button"
                          className="colors-swatch-card"
                          onClick={() =>
                            setLightbox({
                              swatch,
                              collectionLabel: t(
                                activeMeta.labelFr,
                                activeMeta.labelEn
                              ),
                              groupTitle: translateGroupTitle(group.titleFr),
                              note: group.noteFr
                                ? t(
                                    group.noteFr,
                                    'Available exclusively in 1.50 index. Category 4 tints are not suitable for driving.'
                                  )
                                : undefined,
                            })
                          }
                        >
                          <div className="colors-swatch-media">
                            <img
                              src={swatch.image}
                              alt={swatch.name}
                              loading="lazy"
                              decoding="async"
                            />
                          </div>
                          <span className="colors-swatch-name">{swatch.name}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}

          {/* ── COLLECTION 06: LES FLASHS (INTERACTIVE FRAME + XTRACTIVE) ─ */}
          {activeCollection === 'flashs' && (
            <div className="colors-flash-stack">
              {/* Interactive Flash Miroir Frame Studio */}
              <div className="colors-interactive-studio">
                <div className="colors-studio-preview-col">
                  <div className="colors-preview-stage">
                    <span className="colors-preview-badge">
                      {t('Flash Miroir', 'Flash Mirror')} · {activeFlash.name}
                    </span>
                    <img
                      key={activeFlash.frameImage}
                      src={activeFlash.frameImage}
                      alt={`Flash Miroir ${activeFlash.name}`}
                      className="colors-preview-frame-img"
                    />
                    {activeFlash.recommendedBase && (
                      <div className="colors-preview-caption">
                        <span>
                          {t('Base conseillée', 'Recommended base')} :{' '}
                          <strong>{activeFlash.recommendedBase}</strong>
                        </span>
                        <span>
                          {t('Face arrière : Antireflet Verso / Verso UV', 'Backside: Verso / Verso UV AR')}
                        </span>
                      </div>
                    )}
                  </div>
                </div>

                <div className="colors-studio-picker-col">
                  <p className="eyebrow eyebrow--light">
                    <span className="eyebrow-rule" />
                    {t('Essayage Flash Miroir · 12 teintes', 'Flash Mirror Studio · 12 shades')}
                  </p>
                  <h4 className="colors-picker-heading">
                    {t(
                      'Sélectionnez un effet miroir.',
                      'Select a mirror finish.'
                    )}
                  </h4>
                  <p className="colors-picker-copy">
                    {t(
                      'Association possible avec toutes les colorations. Il est conseillé d’associer une coloration Gris 3 à tous les Flashs, sauf pour les Flash Gold, Pink et Bronze pour lesquels le Brun 3 est plus adapté. Traitement Antireflet Verso face arrière systématique (disponible en Verso UV).',
                      'Compatible with all Ophtalmic tints. A Grey 3 base is recommended for all Flash mirrors except Flash Gold, Pink, and Bronze, which pair best with Brown 3. Standard backside Verso anti-reflective coating (also available in Verso UV).'
                    )}
                  </p>

                  <div className="colors-picker-grid">
                    {FLASH_MIROIR_ITEMS.map((item, idx) => (
                      <button
                        key={item.name}
                        type="button"
                        className={`colors-picker-swatch ${
                          idx === activeFlashIdx ? 'is-active' : ''
                        }`}
                        onClick={() => setActiveFlashIdx(idx)}
                      >
                        <img
                          src={item.swatchImage}
                          alt={`Flash ${item.name}`}
                          loading="lazy"
                        />
                        <span>{item.name}</span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Transitions XTRActive Flash Editorial Card */}
              <div className="colors-xtractive-card">
                <div className="colors-xtractive-copy">
                  <p className="eyebrow">
                    <span className="eyebrow-rule" />
                    {t('12 teintes tendances · Intérieur & Extérieur', '12 trending hues · Indoors & Outdoors')}
                  </p>
                  <h4 className="cartier-serif-editorial colors-xtractive-title">
                    {t(
                      <>
                        Les verres <em>XTRActive® Flash.</em>
                      </>,
                      <>
                        <em>XTRActive® Flash</em> lenses.
                      </>
                    )}
                  </h4>
                  <p>
                    {t(
                      'Sophistiquez votre look avec nos verres XTRActive® Flash. Que vous soyez en intérieur ou en extérieur, combinez le supplément Flash minéral avec les verres Transitions® XTRActive®. Ces verres deviennent totalement miroités sous l’effet des UV et redeviennent clairs avec un subtil effet Flash en intérieur.',
                      'Elevate your signature style with XTRActive® Flash. Indoors or outdoors, combine the mineral Flash mirror finish with Transitions® XTRActive® lenses: fully mirrored under UV light outdoors, returning to clear with a subtle Flash sheen indoors.'
                    )}
                  </p>
                  <p className="colors-xtractive-note">
                    {t(
                      'Disponible sur tous les verres Ophtalmic de fabrication (Transitions® XTRActive® Gris et Brun + supplément Flash Verso).',
                      'Available on all manufactured Ophtalmic lenses (Transitions® XTRActive® Grey & Brown + Flash Verso supplement).'
                    )}
                  </p>
                </div>

                <div className="colors-xtractive-grid">
                  {FLASH_MIROIR_ITEMS.map((item) => (
                    <button
                      key={`xtractive-${item.name}`}
                      type="button"
                      className="colors-xtractive-chip"
                      onClick={() =>
                        setLightbox({
                          swatch: {
                            name: `XTRActive Flash ${item.name}`,
                            image: item.swatchImage,
                          },
                          collectionLabel: 'XTRActive® Flash',
                          groupTitle: t('12 teintes tendances', '12 trending shades'),
                        })
                      }
                    >
                      <img src={item.swatchImage} alt={item.name} loading="lazy" />
                      <span>{item.name}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* ── COLLECTION 07: PLANO SUNSHINE & TRANSITIONS GEN S ──────── */}
          {activeCollection === 'photochromiques' && (
            <div className="colors-photo-stack">
              {/* 1. Plano Sunshine · Photochromique Gris */}
              <div className="colors-interactive-studio">
                <div className="colors-studio-preview-col">
                  <div className="colors-preview-stage">
                    <span className="colors-preview-badge">
                      Plano Sunshine · {activePlanoGris.name}
                    </span>
                    <img
                      key={activePlanoGris.frameImage}
                      src={activePlanoGris.frameImage}
                      alt={`Plano Sunshine ${activePlanoGris.name}`}
                      className="colors-preview-frame-img"
                    />
                    <div className="colors-preview-caption">
                      <span>
                        {t('Photochromique Gris', 'Photochromic Grey')}
                      </span>
                      <span>
                        {t('Teinte dégradée lumineuse · Indice 1.60', 'Luminous gradient tint · 1.60 Index')}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="colors-studio-picker-col">
                  <p className="eyebrow eyebrow--light">
                    <span className="eyebrow-rule" />
                    {t('Plano Sunshine · Photochromique Gris', 'Plano Sunshine · Photochromic Grey')}
                  </p>
                  <h4 className="colors-picker-heading">
                    {t('8 teintes solaires évolutives.', '8 adaptive sun tints.')}
                  </h4>
                  <p className="colors-picker-copy">
                    {t(
                      'Gamme de verres photochromiques teintés. Un look tendance et détendu, des couleurs dégradées et lumineuses qui s’intensifient automatiquement sous l’exposition aux UV.',
                      'A collection of tinted gradient photochromic lenses offering a relaxed, luminous aesthetic that deepens automatically under UV exposure.'
                    )}
                  </p>

                  <div className="colors-picker-grid colors-picker-grid--4">
                    {PLANO_SUNSHINE_GRIS.map((item, idx) => (
                      <button
                        key={item.name}
                        type="button"
                        className={`colors-picker-swatch ${
                          idx === activePlanoGrisIdx ? 'is-active' : ''
                        }`}
                        onClick={() => setActivePlanoGrisIdx(idx)}
                      >
                        <img src={item.swatchImage} alt={item.name} loading="lazy" />
                        <span>{item.name}</span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* 2. Interactive Intérieur / Extérieur Before-After Comparator */}
              <div className="colors-compare-card">
                <div className="colors-compare-head">
                  <div>
                    <p className="eyebrow">
                      <span className="eyebrow-rule" />
                      {t('Démonstration interactive · Palm Spring', 'Interactive demonstration · Palm Spring')}
                    </p>
                    <h4 className="cartier-serif-editorial colors-compare-title">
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
                  <span className="colors-compare-hint">
                    ← {t('Faites glisser pour comparer', 'Drag to compare')} →
                  </span>
                </div>

                <div
                  ref={compareRef}
                  className="colors-compare-stage"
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
                  {/* Right / Base layer: Outdoor UV-activated */}
                  <img
                    src={PLANO_SUNSHINE_COMPARE.outdoorImage}
                    alt={t('Plano Sunshine activé en extérieur', 'Plano Sunshine active outdoors')}
                    className="colors-compare-img"
                    draggable={false}
                  />
                  {/* Left / Clipped layer: Indoor clear */}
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

                  {/* Labels */}
                  <span className="colors-compare-pill colors-compare-pill--left">
                    {t('Intérieur', 'Indoors')}
                  </span>
                  <span className="colors-compare-pill colors-compare-pill--right">
                    {t('Extérieur · UV', 'Outdoors · UV')}
                  </span>

                  {/* Divider handle */}
                  <div
                    className="colors-compare-divider"
                    style={{ left: `${comparePos}%` }}
                    aria-hidden="true"
                  >
                    <span className="colors-compare-knob">⇄</span>
                  </div>
                </div>
              </div>

              {/* 3. Plano Sunshine · Photochromique Bleu & Rose */}
              <div className="colors-interactive-studio">
                <div className="colors-studio-preview-col">
                  <div className="colors-preview-stage">
                    <span className="colors-preview-badge">
                      Plano Sunshine · {activePlanoBlue.name}
                    </span>
                    <img
                      key={activePlanoBlue.frameImage}
                      src={activePlanoBlue.frameImage}
                      alt={`Plano Sunshine ${activePlanoBlue.name}`}
                      className="colors-preview-frame-img"
                    />
                    <div className="colors-preview-caption">
                      <span>
                        {t('Photochromique Bleu & Rose', 'Photochromic Blue & Rose')}
                      </span>
                      <span>
                        {t('Verre stock · Anti-reflet', 'Stock lens · Anti-reflective')}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="colors-studio-picker-col">
                  <p className="eyebrow eyebrow--light">
                    <span className="eyebrow-rule" />
                    {t(
                      'Plano Sunshine · Photochromique Bleu & Rose',
                      'Plano Sunshine · Photochromic Blue & Rose'
                    )}
                  </p>
                  <h4 className="colors-picker-heading">
                    {t('4 signatures pastel lumineuses.', '4 luminous pastel signatures.')}
                  </h4>

                  <div className="colors-picker-grid colors-picker-grid--4">
                    {PLANO_SUNSHINE_BLEU_ROSE.map((item, idx) => (
                      <button
                        key={item.name}
                        type="button"
                        className={`colors-picker-swatch ${
                          idx === activePlanoBlueIdx ? 'is-active' : ''
                        }`}
                        onClick={() => setActivePlanoBlueIdx(idx)}
                      >
                        <img src={item.swatchImage} alt={item.name} loading="lazy" />
                        <span>{item.name}</span>
                      </button>
                    ))}
                  </div>

                  {/* Plano Sunshine Technical Specs */}
                  <div className="colors-specs-grid">
                    {PLANO_SUNSHINE_SPECS.map((spec) => (
                      <div key={spec.labelFr} className="colors-spec-cell">
                        <span>{t(spec.labelFr, spec.labelEn)}</span>
                        <strong>{t(spec.valueFr, spec.valueEn)}</strong>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* 4. Transitions® GEN S™ Palette */}
              <div className="colors-gens-card">
                <div className="colors-gens-banner">
                  <img
                    src={TRANSITIONS_GENS_COLORS.heroImage}
                    alt="Transitions® GEN S™"
                    loading="lazy"
                  />
                </div>
                <div className="colors-gens-body">
                  <div className="colors-gens-head">
                    <div>
                      <p className="eyebrow eyebrow--light">
                        <span className="eyebrow-rule" />
                        {t('Verres dynamiques nouvelle génération', 'Next-generation dynamic lenses')}
                      </p>
                      <h4 className="colors-picker-heading">
                        Transitions® GEN S™ — {t('8 teintes exclusives', '8 exclusive shades')}
                      </h4>
                    </div>
                    {onOpenVerre && (
                      <button
                        type="button"
                        className="link-editorial"
                        onClick={() => onOpenVerre('transitions-gen-s')}
                      >
                        <span>{t('Découvrir Transitions® GEN S™', 'Explore Transitions® GEN S™')}</span>
                        <span className="arrow-icon" aria-hidden="true">→</span>
                      </button>
                    )}
                  </div>

                  <div className="colors-gens-grid">
                    {TRANSITIONS_GENS_COLORS.swatches.map((sw) => (
                      <button
                        key={sw.nameFr}
                        type="button"
                        className="colors-gens-swatch"
                        onClick={() =>
                          setLightbox({
                            swatch: {
                              name: `Transitions® GEN S™ ${t(sw.nameFr, sw.nameEn)}`,
                              image: sw.image,
                            },
                            collectionLabel: 'Transitions® GEN S™',
                            groupTitle: t('Photochromiques', 'Photochromic'),
                          })
                        }
                      >
                        <img
                          src={sw.image}
                          alt={t(sw.nameFr, sw.nameEn)}
                          loading="lazy"
                        />
                        <span>{t(sw.nameFr, sw.nameEn)}</span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* ── STUDIO LENS LOUPE LIGHTBOX ──────────────────────────────────── */}
      {lightbox && (
        <div
          className="colors-lightbox-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={lightbox.swatch.name}
          onClick={() => setLightbox(null)}
        >
          <div
            className="colors-lightbox-panel"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="colors-lightbox-close"
              aria-label={t('Fermer', 'Close')}
              onClick={() => setLightbox(null)}
            >
              ✕
            </button>
            <div className="colors-lightbox-media">
              <img src={lightbox.swatch.image} alt={lightbox.swatch.name} />
            </div>
            <div className="colors-lightbox-info">
              <p className="eyebrow eyebrow--light">
                <span className="eyebrow-rule" />
                {lightbox.collectionLabel} · {lightbox.groupTitle}
              </p>
              <h4 className="colors-lightbox-title">{lightbox.swatch.name}</h4>
              <p className="colors-lightbox-copy">
                {t(
                  'Coloration réalisée selon les standards optiques Ophtalmic Compagnie, conforme à la norme européenne NF EN ISO 8980-3 avec protection 100 % UVA / UVB.',
                  'Precision tint crafted to Ophtalmic Compagnie optical standards, compliant with European norm NF EN ISO 8980-3 with 100% UVA / UVB protection.'
                )}
              </p>
              {lightbox.note && (
                <p className="colors-lightbox-alert">{lightbox.note}</p>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
