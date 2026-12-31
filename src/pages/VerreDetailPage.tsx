import { useEffect, useMemo, useRef } from 'react';
import {
  getVerreById,
  getVerresData,
  type VerreFamily,
  type VerreProduct,
} from '../data/verres';
import { getVerreDetail } from '../data/verresDetails';
import { OpticalLensSimulator } from '../components/OpticalLensSimulator';
import { MindShowcaseSection } from '../components/MindShowcaseSection';
import { OsvEnergieShowcaseSection } from '../components/OsvEnergieShowcaseSection';
import { CozylensShowcaseSection } from '../components/CozylensShowcaseSection';
import { BlufenceShowcaseSection } from '../components/BlufenceShowcaseSection';
import { ColorseeShowcaseSection } from '../components/ColorseeShowcaseSection';
import { BfitShowcaseSection } from '../components/BfitShowcaseSection';
import { AchromeShowcaseSection } from '../components/AchromeShowcaseSection';
import { Eyes3ShowcaseSection } from '../components/Eyes3ShowcaseSection';
import { KineticShowcaseSection } from '../components/KineticShowcaseSection';
import { MindScrollHero } from '../components/MindScrollHero';
import { MyoRelaxShowcaseSection } from '../components/MyoRelaxShowcaseSection';
import { ColorationsShowcaseSection } from '../components/ColorationsShowcaseSection';
import { useLocale } from '../i18n/LocaleContext';

function ViewportFilmVideo({ src }: { src: string }) {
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
      { threshold: 0.35 }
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
      muted
      loop
      playsInline
      preload="auto"
    />
  );
}

const VERRE_FILMS: Record<
  string,
  {
    src: string;
    ariaFr: string;
    ariaEn: string;
    eyebrowFr: string;
    eyebrowEn: string;
    titleFr: string;
    titleEmFr: string;
    titleEn: string;
    titleEmEn: string;
    wide?: boolean;
    placement?: 'top' | 'bottom';
  }
> = {
  seaclear: {
    src: '/videos/seaclear.mp4',
    ariaFr: 'Film de présentation Ophtalmic Seaclear',
    ariaEn: 'Ophtalmic Seaclear showcase film',
    eyebrowFr: 'Traitement Seaclear · En mouvement',
    eyebrowEn: 'Seaclear Coating · In motion',
    titleFr: 'Une transparence absolue, ',
    titleEmFr: 'sans compromis.',
    titleEn: 'Absolute transparency, ',
    titleEmEn: 'without compromise.',
  },
  'blufence-uv': {
    src: '/videos/blufence-uv.mp4',
    ariaFr: 'Film de présentation Blufence UV',
    ariaEn: 'Blufence UV showcase film',
    eyebrowFr: 'Technologie Blufence UV · En mouvement',
    eyebrowEn: 'Blufence UV Technology · In motion',
    titleFr: 'La lumière bleue maîtrisée, ',
    titleEmFr: 'le regard apaisé.',
    titleEn: 'Blue light mastered, ',
    titleEmEn: 'vision at ease.',
  },
  insight: {
    src: '/videos/insight.mp4',
    ariaFr: 'Film de présentation Ophtalmic Insight',
    ariaEn: 'Ophtalmic Insight showcase film',
    eyebrowFr: 'Intellect Insight Technologie · En mouvement',
    eyebrowEn: 'Intellect Insight Technology · In motion',
    titleFr: 'Pensé pour un regard ',
    titleEmFr: 'connecté et fluide.',
    titleEn: 'Crafted for a ',
    titleEmEn: 'connected, fluid gaze.',
  },
  'ophtalmic-spacio': {
    src: '/videos/spacio.mp4',
    ariaFr: 'Film de présentation Ophtalmic Spacio',
    ariaEn: 'Ophtalmic Spacio showcase film',
    eyebrowFr: 'Ophtalmic Spacio · Progressif d’intérieur',
    eyebrowEn: 'Ophtalmic Spacio · Indoor progressive',
    titleFr: 'Confort visuel et postural ',
    titleEmFr: 'au quotidien.',
    titleEn: 'Visual and postural comfort ',
    titleEmEn: 'every day.',
  },
  mind: {
    src: '/videos/mind.mp4?v=2',
    ariaFr: 'Film de présentation Ophtalmic MIND®',
    ariaEn: 'Ophtalmic MIND® showcase film',
    eyebrowFr: 'Ophtalmic MIND® · Conception Multi-Design®',
    eyebrowEn: 'Ophtalmic MIND® · Multi-Design® Architecture',
    titleFr: 'Sublimez votre vision ',
    titleEmFr: 'à chaque instant.',
    titleEn: 'Elevate your vision ',
    titleEmEn: 'at every moment.',
    placement: 'bottom',
  },
  epsy: {
    src: '/videos/epsy.mp4',
    ariaFr: 'Film de présentation Ophtalmic Epsy',
    ariaEn: 'Ophtalmic Epsy showcase film',
    eyebrowFr: 'Ophtalmic Epsy · Progressif digital',
    eyebrowEn: 'Ophtalmic Epsy · Digital progressive',
    titleFr: 'La performance progressive ',
    titleEmFr: 'accessible à tous.',
    titleEn: 'Progressive performance ',
    titleEmEn: 'for everyone.',
  },
  maxview: {
    src: '/videos/maxview.mp4',
    ariaFr: 'Film de présentation Ophtalmic Maxview',
    ariaEn: 'Ophtalmic Maxview showcase film',
    eyebrowFr: 'Ophtalmic Maxview · Design binoculaire harmonisé',
    eyebrowEn: 'Ophtalmic Maxview · Harmonized binocular design',
    titleFr: 'Une vision progressive ',
    titleEmFr: 'fluide et harmonisée.',
    titleEn: 'Fluid, harmonized ',
    titleEmEn: 'progressive vision.',
  },
};

const CATALOG_LENS_MATCHERS: Array<{ pattern: RegExp; id: string }> = [
  { pattern: /\bdynami\b/i, id: 'dynami-osm' },
  { pattern: /\bmind\b/i, id: 'mind' },
  { pattern: /\bb-?fit\b/i, id: 'b-fit' },
  { pattern: /\beyes\s*3\b/i, id: 'eyes-3' },
  { pattern: /\bkinetic\b/i, id: 'kinetic-hr-plus' },
  { pattern: /\bspacio\b/i, id: 'ophtalmic-spacio' },
  { pattern: /\bpremid\b/i, id: 'premid' },
  { pattern: /\bepsy\b/i, id: 'epsy' },
  { pattern: /\bmaxview\b/i, id: 'maxview' },
  { pattern: /\binsight\b/i, id: 'insight' },
  { pattern: /\bosv\s+d[eé]finition\b/i, id: 'osv-definition' },
  { pattern: /\bosv\s+[eé]nergie\b/i, id: 'osv-energie-20' },
  { pattern: /\btransitions\b/i, id: 'transitions-gen-s' },
  { pattern: /\bpolarplus\b/i, id: 'polarplus' },
  { pattern: /\bdrivewear\b/i, id: 'drivewear' },
  { pattern: /\btrilogy\b/i, id: 'trilogy' },
  { pattern: /\bcozylens\b/i, id: 'cozylens' },
  { pattern: /\bmyorelax\b/i, id: 'ophtalmic-myorelax' },
];

function matchCatalogLensId(label: string, currentId: string): string | null {
  // Only auto-link concise lens names, not long multi-product sentences
  if (label.length > 68) return null;
  for (const { pattern, id } of CATALOG_LENS_MATCHERS) {
    if (pattern.test(label) && id !== currentId) {
      return id;
    }
  }
  return null;
}

type NarrativeBlock =
  | { type: 'paragraph'; text: string; isLead?: boolean }
  | { type: 'spec'; label: string; text: string }
  | { type: 'footnote'; text: string }
  | { type: 'list'; title?: string; items: string[] };

function isShortListItem(line: string): boolean {
  const trimmed = line.trim();
  if (!trimmed || trimmed.startsWith('*') || trimmed.endsWith(':')) return false;
  // Multi-sentence prose is not a list item
  const sentenceBreaks = (trimmed.match(/[.!?]\s+[A-ZÉÈÊÀÎÔÛ]/g) ?? []).length;
  if (sentenceBreaks > 0) return false;
  return trimmed.length <= 108;
}

function parseNarrativeBlocks(paragraphs: string[]): NarrativeBlock[] {
  const blocks: NarrativeBlock[] = [];
  let i = 0;

  while (i < paragraphs.length) {
    const raw = paragraphs[i].trim();
    if (!raw) {
      i += 1;
      continue;
    }

    if (raw.startsWith('*')) {
      blocks.push({ type: 'footnote', text: raw });
      i += 1;
      continue;
    }

    // Heading ending with ":" followed by 2+ short list items
    if (raw.endsWith(':')) {
      const items: string[] = [];
      let j = i + 1;
      while (j < paragraphs.length && isShortListItem(paragraphs[j])) {
        items.push(paragraphs[j].trim());
        j += 1;
      }
      if (items.length >= 2) {
        blocks.push({
          type: 'list',
          title: raw.replace(/:$/, '').trim(),
          items,
        });
        i = j;
        continue;
      }
    }

    // Consecutive standalone short bullet items (3+ in a row after lead)
    if (i > 0 && isShortListItem(raw) && !raw.endsWith('.')) {
      const items: string[] = [];
      let j = i;
      while (
        j < paragraphs.length &&
        isShortListItem(paragraphs[j]) &&
        !paragraphs[j].trim().endsWith('.')
      ) {
        items.push(paragraphs[j].trim());
        j += 1;
      }
      if (items.length >= 3) {
        blocks.push({ type: 'list', items });
        i = j;
        continue;
      }
    }

    // "Label : description" specification line
    const specMatch = raw.match(/^([^:]{2,30})\s*:\s+(.+)$/);
    if (i > 0 && specMatch) {
      blocks.push({
        type: 'spec',
        label: specMatch[1].trim(),
        text: specMatch[2].trim(),
      });
      i += 1;
      continue;
    }

    blocks.push({ type: 'paragraph', text: raw, isLead: i === 0 });
    i += 1;
  }

  return blocks;
}

interface VerreDetailPageProps {
  product: VerreProduct;
  family: VerreFamily;
  onNavigateBack: () => void;
  onOpenVerre: (id: string) => void;
  onOpenOphtalbox: () => void;
}

function getBenefitIcon(text: string, idx: number) {
  const s = text.toLowerCase();
  const props = {
    viewBox: '0 0 24 24',
    width: 30,
    height: 30,
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.25,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    'aria-hidden': true as const,
  };

  if (/écran|screen|bureau|desk|workstation|connect/i.test(s)) {
    return (
      <svg {...props}>
        <rect x="3" y="4" width="18" height="12" rx="1.5" />
        <path d="M8 20h8M12 16v4" />
      </svg>
    );
  }
  if (/posture|tête|cervical|ergonom|mouvement|motion|tangage|swim/i.test(s)) {
    return (
      <svg {...props}>
        <circle cx="12" cy="6" r="2.5" />
        <path d="M12 11v9M7 14h10M8.5 20h7" />
      </svg>
    );
  }
  if (/freeform|haute résolution|high-resolution|micron|surfaç|surfacing|point par point|précis/i.test(s)) {
    return (
      <svg {...props}>
        <circle cx="12" cy="12" r="7.5" />
        <circle cx="12" cy="12" r="2.2" />
        <path d="M12 2v3M12 19v3M2 12h3M19 12h3" />
      </svg>
    );
  }
  if (/3 designs|buro|médio|intério|design|profil|gamme|monture|frame/i.test(s)) {
    return (
      <svg {...props}>
        <path d="M12 3L3 7.5 12 12l9-4.5L12 3z" />
        <path d="M3 12l9 4.5 9-4.5" />
        <path d="M3 16.5L12 21l9-4.5" />
      </svg>
    );
  }
  if (/matériau|material|photochrom|solaire|sun|uv|bleue|blue|lumière|light/i.test(s)) {
    return (
      <svg {...props}>
        <circle cx="12" cy="12" r="4.2" />
        <path d="M12 2.5v2.2M12 19.3v2.2M4.9 4.9l1.6 1.6M17.5 17.5l1.6 1.6M2.5 12h2.2M19.3 12h2.2M4.9 19.1l1.6-1.6M17.5 6.5l1.6-1.6" />
      </svg>
    );
  }
  if (/champ|field|vision|regard|net|clear|contraste|acuit/i.test(s)) {
    return (
      <svg {...props}>
        <path d="M2.5 12s3.8-6 9.5-6 9.5 6 9.5 6-3.8 6-9.5 6-9.5-6-9.5-6z" />
        <circle cx="12" cy="12" r="2.75" />
      </svg>
    );
  }
  if (/protection|antireflet|anti-reflective|filtre|filter|rayure|scratch/i.test(s)) {
    return (
      <svg {...props}>
        <path d="M12 3l7 3v5.5c0 4.6-3 8.1-7 9.5-4-1.4-7-4.9-7-9.5V6l7-3z" />
        <path d="M9 12l2 2 4-4" />
      </svg>
    );
  }

  // Fallback cycle for general strengths / adaptation
  if (idx % 2 === 0) {
    return (
      <svg {...props}>
        <path d="M12 3l2.2 6.8L21 12l-6.8 2.2L12 21l-2.2-6.8L3 12l6.8-2.2L12 3z" />
      </svg>
    );
  }
  return (
    <svg {...props}>
      <circle cx="12" cy="12" r="8" />
      <path d="M9 12l2 2 4-4" />
    </svg>
  );
}

export function VerreDetailPage({
  product,
  family,
  onNavigateBack,
  onOpenVerre,
  onOpenOphtalbox: _onOpenOphtalbox,
}: VerreDetailPageProps) {
  const { locale, t } = useLocale();

  const { families, categoryLabels } = useMemo(
    () => getVerresData(locale),
    [locale]
  );

  const localizedMatch = useMemo(
    () => getVerreById(product.id, locale),
    [product.id, locale]
  );

  const currentProduct = localizedMatch?.product ?? product;
  const currentFamily = localizedMatch?.family ?? family;

  const detail = useMemo(
    () => getVerreDetail(product.id, locale),
    [product.id, locale]
  );

  const paragraphs = detail?.paragraphs ?? [];
  const advantages = detail?.advantages ?? [];
  const guarantees = detail?.guarantees ?? [];
  const compatibilities = detail?.compatibilities;
  const narrativeBlocks = useMemo(() => parseNarrativeBlocks(paragraphs), [paragraphs]);

  const siblings = currentFamily.products
    .filter((p) => p.id !== currentProduct.id)
    .slice(0, 6);
  const related =
    siblings.length > 0
      ? siblings
      : families
          .flatMap((f) => f.products)
          .filter((p) => p.id !== currentProduct.id)
          .slice(0, 3);

  return (
    <article className="verre-detail-page" aria-labelledby="verre-detail-title">
      {/* ── SCROLL-DRIVEN CINEMA HERO FOR OPHTALMIC MIND® OR STANDARD HERO ── */}
      {currentProduct.id === 'mind' ? (
        <MindScrollHero onNavigateBack={onNavigateBack} />
      ) : (
      <header className="section-dark verre-hero" data-header-theme="dark">
        <div className="verre-hero-backdrop" aria-hidden="true">
          <img
            src={currentFamily.image}
            alt=""
            style={
              currentFamily.imagePosition
                ? { objectPosition: currentFamily.imagePosition }
                : undefined
            }
          />
          <div className="verre-hero-scrim" />
          <div className="verre-hero-prism" />
        </div>

        <div className="shell verre-hero-inner">
          <div className="lens-detail-topbar">
            <button
              type="button"
              className="article-back-btn"
              onClick={onNavigateBack}
            >
              <span aria-hidden="true">←</span>
              <span>{t('Tous les verres et montures', 'All lenses & frames')}</span>
            </button>

            <span className="lens-detail-fam-label">
              {currentFamily.index} · {currentFamily.name}
            </span>
          </div>

          <div className="verre-hero-grid">
            <div className="verre-hero-copy">
              <div className="lens-detail-badges">
                <span className="lens-tile-renewal">
                  {categoryLabels[currentProduct.category]}
                </span>
                <span className="lens-tile-material">{currentFamily.materialBadge}</span>
              </div>

              <h1 id="verre-detail-title" className="verre-hero-title">
                {currentProduct.category !== 'Montures' &&
                !/^ophtalmic\b/i.test(currentProduct.name)
                  ? `Ophtalmic ${currentProduct.name}`
                  : currentProduct.name}
              </h1>

              {(detail?.subtitle || currentProduct.subtitle) && (
                <p className="verre-hero-subtitle">
                  {detail?.subtitle || currentProduct.subtitle}
                </p>
              )}

              {paragraphs[0] && (
                <p className="verre-hero-lead">{paragraphs[0]}</p>
              )}

              <div className="lens-detail-actions">
                {currentProduct.id === 'la-ptite-collection' ? (
                  <a
                    href="https://www.laptitecollection.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="cta-luxury"
                  >
                    <span>{t('Découvrir laptitecollection.com', 'Explore laptitecollection.com')}</span>
                    <span className="cta-arrow" aria-hidden="true">↗</span>
                  </a>
                ) : (
                  <a
                    href="https://www.ophtalmic-espace.fr/EspaceClient/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="cta-luxury"
                  >
                    <span>{t('Commander sur E-SPACE', 'Order on E-SPACE')}</span>
                    <span className="cta-arrow" aria-hidden="true">↗</span>
                  </a>
                )}
              </div>
            </div>

            {/* Gallery Pedestal Vitrine */}
            <div className="verre-hero-vitrine">
              <div className="verre-vitrine-frame">
                <div className="verre-vitrine-stage">
                  <img
                    src={currentProduct.image}
                    alt={currentProduct.name}
                    loading="eager"
                    decoding="async"
                  />
                </div>
                <div className="verre-vitrine-caption">
                  <span>Ophtalmic Vision</span>
                  <span>{categoryLabels[currentProduct.category]}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>
      )}

      {/* ── ARCHITECTURAL KEY SPECS RIBBON ────────────────────────────────── */}
      <section
        className="section-ivory verre-ribbon"
        data-header-theme="light"
        aria-label={t('Repères techniques', 'Technical highlights')}
      >
        <div className="shell verre-ribbon-grid">
          <div className="verre-ribbon-item">
            <span className="verre-ribbon-label">{t('01 · Univers', '01 · Universe')}</span>
            <span className="verre-ribbon-val">{currentFamily.name}</span>
          </div>
          <div className="verre-ribbon-item">
            <span className="verre-ribbon-label">{t('02 · Signature', '02 · Signature')}</span>
            <span className="verre-ribbon-val">{currentFamily.materialBadge}</span>
          </div>
          <div className="verre-ribbon-item">
            <span className="verre-ribbon-label">{t('03 · Qualité', '03 · Quality')}</span>
            <span className="verre-ribbon-val">
              {t('Contrôle métrologique unitaire', 'Individual metrological inspection')}
            </span>
          </div>
        </div>
      </section>

      {/* ── BESPOKE CINEMA FILM BAND (TOP PLACEMENT: BLUFENCE UV, INSIGHT) ─ */}
      {VERRE_FILMS[currentProduct.id] && VERRE_FILMS[currentProduct.id].placement !== 'bottom' && (() => {
        const film = VERRE_FILMS[currentProduct.id];
        return (
          <section
            className={`section-dark verre-film-section ${film.wide ? 'verre-film-section--wide' : ''}`}
            data-header-theme="dark"
            aria-label={t(film.ariaFr, film.ariaEn)}
          >
            <div className="shell verre-film-shell">
              <div className="verre-film-head">
                <p className="eyebrow">
                  <span className="eyebrow-rule" />
                  {t(film.eyebrowFr, film.eyebrowEn)}
                </p>
                <h2 className="cartier-serif-editorial verre-film-title">
                  {t(film.titleFr, film.titleEn)}
                  <em>{t(film.titleEmFr, film.titleEmEn)}</em>
                </h2>
              </div>

              {!film.wide && (
                <div className="verre-film-frame">
                  <ViewportFilmVideo src={film.src} />
                </div>
              )}
            </div>

            {film.wide && (
              <div className="verre-film-wide-stage">
                <ViewportFilmVideo src={film.src} />
              </div>
            )}
          </section>
        );
      })()}

      {/* ── INTERACTIVE OPTICAL BEFORE / AFTER SIMULATOR ─────────────────── */}
      <OpticalLensSimulator productId={currentProduct.id} />

      {/* ── BESPOKE MULTI-DESIGN® ARCHITECTURE SHOWCASE (OPHTALMIC MIND) ──── */}
      {currentProduct.id === 'mind' && (
        <MindShowcaseSection onOpenVerre={onOpenVerre} />
      )}

      {/* ── BESPOKE PROACTIVE ANTI-FATIGUE SHOWCASE (OSV ENERGIE 2.0) ─────── */}
      {currentProduct.id === 'osv-energie-20' && (
        <OsvEnergieShowcaseSection onOpenVerre={onOpenVerre} />
      )}

      {/* ── BESPOKE UV & HEV IN-MASS PROTECTION SHOWCASE (COZYLENS) ───────── */}
      {currentProduct.id === 'cozylens' && (
        <CozylensShowcaseSection onOpenVerre={onOpenVerre} />
      )}

      {/* ── BESPOKE BLUE-LIGHT AR SHOWCASE (BLUFENCE UV) ──────────────────── */}
      {currentProduct.id === 'blufence-uv' && (
        <BlufenceShowcaseSection onOpenVerre={onOpenVerre} />
      )}

      {/* ── BESPOKE COLOR-BLINDNESS SHOWCASE (COLORSEE) ───────────────────── */}
      {currentProduct.id === 'colorsee' && (
        <ColorseeShowcaseSection />
      )}

      {/* ── BESPOKE PROGRESSIVE SHOWCASE (OPHTALMIC B-FIT) ────────────────── */}
      {currentProduct.id === 'b-fit' && (
        <BfitShowcaseSection onOpenVerre={onOpenVerre} />
      )}

      {/* ── BESPOKE ACHROMATIC AR SHOWCASE (ACHROME) ──────────────────────── */}
      {currentProduct.id === 'achrome' && (
        <AchromeShowcaseSection />
      )}

      {/* ── BESPOKE BINOCULAR 3D PROGRESSIVE SHOWCASE (EYES 3) ────────────── */}
      {currentProduct.id === 'eyes-3' && (
        <Eyes3ShowcaseSection onOpenVerre={onOpenVerre} />
      )}

      {/* ── BESPOKE DYNAMIC FREEFORM PROGRESSIVE SHOWCASE (KINETIC HR+) ───── */}
      {currentProduct.id === 'kinetic-hr-plus' && (
        <KineticShowcaseSection />
      )}

      {/* ── BESPOKE + PAHD DESIGN CLINICAL SHOWCASE (OPHTALMIC MYORELAX) ──── */}
      {currentProduct.id === 'ophtalmic-myorelax' && (
        <MyoRelaxShowcaseSection />
      )}

      {/* ── OPHTALMIC COLORS COMPLETE INTERACTIVE STUDIO (COLORATIONS) ──── */}
      {currentProduct.id === 'colorations' && (
        <ColorationsShowcaseSection onOpenVerre={onOpenVerre} />
      )}

      {/* ── EDITORIAL PRESENTATION & NUMBERED PLUS PRODUIT CARDS ─────────── */}
      {currentProduct.id !== 'colorations' &&
        currentProduct.id !== 'b-fit' &&
        currentProduct.id !== 'achrome' &&
        currentProduct.id !== 'eyes-3' &&
        currentProduct.id !== 'kinetic-hr-plus' && (
      <section className="section-white verre-body-section" data-header-theme="light">
        <div className="shell verre-body-grid">
          {/* Left Sticky Editorial Narrative */}
          <div className="verre-narrative-col">
            <div className="verre-narrative-sticky">
              <p className="eyebrow eyebrow--light" style={{ marginBottom: '1.25rem' }}>
                <span className="eyebrow-rule" />
                {t('Présentation officielle', 'Official presentation')}
              </p>
              <h2 className="verre-body-heading">
                {t(
                  <>
                    La haute précision <em>au service du regard.</em>
                  </>,
                  <>
                    High precision <em>in service of vision.</em>
                  </>
                )}
              </h2>

              <div className="verre-narrative-paragraphs">
                {narrativeBlocks.map((block, idx) => {
                  if (block.type === 'footnote') {
                    return (
                      <p key={idx} className="verre-para-footnote">
                        {block.text}
                      </p>
                    );
                  }
                  if (block.type === 'spec') {
                    const specImg =
                      /\bburo\b/i.test(block.label)
                        ? '/images/verres/spacio-buro.jpg'
                        : /\bm[eé]dio\b/i.test(block.label)
                          ? '/images/verres/spacio-medio.jpg'
                          : /\bint[eé]rio\b/i.test(block.label)
                            ? '/images/verres/spacio-interio.jpg'
                            : null;
                    return (
                      <div
                        key={idx}
                        className={`verre-para-spec ${specImg ? 'verre-para-spec--illustrated' : ''}`}
                      >
                        {specImg && (
                          <div className="verre-para-spec-thumb">
                            <img src={specImg} alt={block.label} loading="lazy" decoding="async" />
                          </div>
                        )}
                        <div className="verre-para-spec-body">
                          <span className="verre-para-spec-label">{block.label}</span>
                          <span className="verre-para-spec-text">{block.text}</span>
                        </div>
                      </div>
                    );
                  }
                  if (block.type === 'list') {
                    return (
                      <div key={idx} className="verre-compat-block">
                        <div className="verre-compat-head">
                          <span className="verre-compat-title">
                            {block.title ?? t('Points clés & compatibilités', 'Key specs & compatibilities')}
                          </span>
                          <span className="verre-compat-count">
                            {String(block.items.length).padStart(2, '0')}
                          </span>
                        </div>
                        <ul className="verre-compat-grid">
                          {block.items.map((item, itemIdx) => {
                            const matchedId = matchCatalogLensId(item, currentProduct.id);
                            return (
                              <li key={itemIdx}>
                                {matchedId ? (
                                  <button
                                    type="button"
                                    className="verre-compat-item verre-compat-item--link"
                                    onClick={() => onOpenVerre(matchedId)}
                                  >
                                    <span>{item}</span>
                                    <span className="verre-compat-arrow" aria-hidden="true">→</span>
                                  </button>
                                ) : (
                                  <span className="verre-compat-item">
                                    <span className="verre-compat-dot" aria-hidden="true" />
                                    <span>{item}</span>
                                  </span>
                                )}
                              </li>
                            );
                          })}
                        </ul>
                      </div>
                    );
                  }
                  return (
                    <p key={idx} className={block.isLead ? 'verre-para-lead' : undefined}>
                      {block.text}
                    </p>
                  );
                })}
              </div>

              {compatibilities && compatibilities.items.length > 0 && (
                <div className="verre-compat-block verre-compat-block--standalone">
                  <div className="verre-compat-head">
                    <span className="verre-compat-title">
                      {compatibilities.title ?? t('Disponible sur les verres suivants', 'Available on the following lenses')}
                    </span>
                    <span className="verre-compat-count">
                      {String(compatibilities.items.length).padStart(2, '0')}{' '}
                      {t('gammes', 'ranges')}
                    </span>
                  </div>
                  <ul className="verre-compat-grid">
                    {compatibilities.items.map((item, itemIdx) => {
                      const matchedId = matchCatalogLensId(item, currentProduct.id);
                      return (
                        <li key={itemIdx}>
                          {matchedId ? (
                            <button
                              type="button"
                              className="verre-compat-item verre-compat-item--link"
                              onClick={() => onOpenVerre(matchedId)}
                            >
                              <span>{item}</span>
                              <span className="verre-compat-arrow" aria-hidden="true">→</span>
                            </button>
                          ) : (
                            <span className="verre-compat-item">
                              <span className="verre-compat-dot" aria-hidden="true" />
                              <span>{item}</span>
                            </span>
                          )}
                        </li>
                      );
                    })}
                  </ul>
                </div>
              )}
            </div>
          </div>

          {/* Right Column: Plus Produit Architectural Cards */}
          <div className="verre-benefits-col">
            <div className="verre-benefits-head">
              <p className="eyebrow eyebrow--light">
                <span className="eyebrow-rule" />
                {t('Plus produit & bénéfices clés', 'Key product benefits')}
              </p>
              {advantages.length > 0 && (
                <span className="verre-benefits-count">
                  {String(advantages.length).padStart(2, '0')}{' '}
                  {t('atouts majeurs', 'key strengths')}
                </span>
              )}
            </div>

            {advantages.length > 0 ? (
              <div className="verre-benefits-grid">
                {advantages.map((adv, idx) => (
                  <div key={idx} className="verre-benefit-card">
                    <span className="verre-benefit-icon">
                      {getBenefitIcon(adv, idx)}
                    </span>
                    <p className="verre-benefit-text">{adv}</p>
                  </div>
                ))}
              </div>
            ) : (
              <div className="verre-benefits-grid">
                <div className="verre-benefit-card">
                  <span className="verre-benefit-num">01</span>
                  <p className="verre-benefit-text">{currentFamily.description}</p>
                </div>
                <div className="verre-benefit-card">
                  <span className="verre-benefit-num">02</span>
                  <p className="verre-benefit-text">
                    {t(
                      'Disponible sur commande pour les opticiens partenaires via le portail E-SPACE.',
                      'Available to order for partner opticians via the E-SPACE portal.'
                    )}
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>
      )}

      {/* ── DARK GUARANTEES & SERVICES BAND ───────────────────────────────── */}
      {guarantees.length > 0 && (
        <section className="section-dark verre-guarantees-section" data-header-theme="dark">
          <div className="shell">
            <div className="verre-guarantees-head">
              <div>
                <p className="eyebrow" style={{ marginBottom: '1rem' }}>
                  <span className="eyebrow-rule" />
                  {t('Engagements Ophtalmic Vision', 'Ophtalmic Vision commitments')}
                </p>
                <h2 className="verre-guarantees-title">
                  {t(
                    <>
                      Nos garanties &amp; <em>services.</em>
                    </>,
                    <>
                      Our guarantees &amp; <em>services.</em>
                    </>
                  )}
                </h2>
              </div>

              <a
                href="https://www.ophtalmic-espace.fr/EspaceClient/"
                target="_blank"
                rel="noopener noreferrer"
                className="link-editorial"
                style={{ color: '#ffffff' }}
              >
                <span>{t('Commander sur E-SPACE', 'Order on E-SPACE')}</span>
                <span className="arrow-icon" aria-hidden="true">↗</span>
              </a>
            </div>

            {currentProduct.id === 'blufence-uv' && (
              <div className="verre-warranty-feature">
                <div className="verre-warranty-feature-copy">
                  <span className="verre-warranty-pill">
                    {t('Garantie Ophtalmic Vision', 'Ophtalmic Vision Warranty')}
                  </span>
                  <h3 className="cartier-serif-editorial verre-warranty-heading">
                    {t('Garanti 3 ans', '3-Year Warranty')}
                  </h3>
                  <p className="verre-warranty-desc">
                    {t(
                      'Livrés avec une microfibre ainsi qu’une carte porteur indiquant les paramètres de l’équipement, les verres traités Blufence UV bénéficient d’une garantie Ophtalmic Vision de 3 ans.',
                      'Delivered with a microfibre cloth and a wearer card detailing the equipment parameters, Blufence UV coated lenses are backed by a 3-year Ophtalmic Vision warranty.'
                    )}
                  </p>
                </div>
                <div className="verre-warranty-feature-media">
                  <img
                    src="/images/verres/blufence-carte-porteur.png"
                    alt={t('Carte porteur Certificat Blufence UV Ophtalmic Vision', 'Blufence UV Ophtalmic Vision Wearer Card')}
                    loading="lazy"
                    decoding="async"
                  />
                </div>
              </div>
            )}

            <div className="verre-guarantees-grid">
              {guarantees.map((g, idx) => (
                <div key={idx} className="verre-guarantee-card">
                  <span className="verre-guarantee-num">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <p>{g}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── BESPOKE CINEMA FILM BAND (PENULTIMATE SECTION: OPHTALMIC MIND®) ─ */}
      {VERRE_FILMS[currentProduct.id] && VERRE_FILMS[currentProduct.id].placement === 'bottom' && (() => {
        const film = VERRE_FILMS[currentProduct.id];
        return (
          <section
            className={`section-dark verre-film-section ${film.wide ? 'verre-film-section--wide' : ''}`}
            data-header-theme="dark"
            aria-label={t(film.ariaFr, film.ariaEn)}
          >
            <div className="shell verre-film-shell">
              <div className="verre-film-head">
                <p className="eyebrow">
                  <span className="eyebrow-rule" />
                  {t(film.eyebrowFr, film.eyebrowEn)}
                </p>
                <h2 className="cartier-serif-editorial verre-film-title">
                  {t(film.titleFr, film.titleEn)}
                  <em>{t(film.titleEmFr, film.titleEmEn)}</em>
                </h2>
              </div>

              <div className="verre-film-frame">
                <ViewportFilmVideo src={film.src} />
              </div>
            </div>
          </section>
        );
      })()}

      {/* ── RELATED PRODUCTS IN SAME UNIVERSE ─────────────────────────────── */}
      {related.length > 0 && (
        <section className="section-ivory lens-related-section" data-header-theme="light">
          <div className="shell">
            <div className="lens-related-head">
              <p className="eyebrow eyebrow--light">
                <span className="eyebrow-rule" />
                {t('Dans le même univers', 'In the same universe')} · {currentFamily.name}
              </p>
              <button
                type="button"
                className="link-editorial"
                onClick={onNavigateBack}
              >
                <span>{t('Voir tout le catalogue', 'View full catalog')}</span>
                <span className="arrow-icon" aria-hidden="true">→</span>
              </button>
            </div>

            <div className="lens-related-grid">
              {related.map((rel) => (
                <button
                  key={rel.id}
                  type="button"
                  className="lens-related-card"
                  onClick={() => onOpenVerre(rel.id)}
                >
                  <div className="lens-related-thumb">
                    <img src={rel.image} alt={rel.name} loading="lazy" decoding="async" />
                  </div>
                  <span className="lens-related-meta">{categoryLabels[rel.category]}</span>
                  <h3 className="lens-related-name">{rel.name}</h3>
                  <span className="lens-related-cta">{t('Découvrir →', 'Discover →')}</span>
                </button>
              ))}
            </div>
          </div>
        </section>
      )}
    </article>
  );
}
