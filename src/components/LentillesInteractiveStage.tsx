import { useEffect, useMemo, useState } from 'react';
import { getLentillesData, type LensProduct } from '../data/lentilles';
import { getLensDetail } from '../data/lentillesDetails';
import { useLocale } from '../i18n/LocaleContext';

interface LentillesInteractiveStageProps {
  onOpenLens: (id: string) => void;
}

interface FeaturedBoxSpec {
  id: string;
  accent: string;
  tagFr: string;
  tagEn: string;
  floatDelay: string;
  floatDuration: string;
}

const FEATURED_BOXES: FeaturedBoxSpec[] = [
  {
    id: 'hr-1-day',
    accent: '#2c7da0',
    tagFr: 'Journalière SiH',
    tagEn: 'Daily SiH',
    floatDelay: '0s',
    floatDuration: '5.4s',
  },
  {
    id: 'hr-perfexion-spheric',
    accent: '#1f5f7a',
    tagFr: 'Haute Oxygénation',
    tagEn: 'High Oxygenation',
    floatDelay: '-1.2s',
    floatDuration: '6.1s',
  },
  {
    id: 'sweet-spheric',
    accent: '#b56576',
    tagFr: 'Biomimétique',
    tagEn: 'Biomimetic',
    floatDelay: '-2.5s',
    floatDuration: '5.7s',
  },
  {
    id: 'hydrofeel-55-aspheric',
    accent: '#3a86a8',
    tagFr: 'Haute Hydratation',
    tagEn: 'High Hydration',
    floatDelay: '-0.8s',
    floatDuration: '6.4s',
  },
  {
    id: 'rx-universel-myorelax',
    accent: '#5b8e7d',
    tagFr: 'Freination Myopie',
    tagEn: 'Myopia Control',
    floatDelay: '-1.9s',
    floatDuration: '5.9s',
  },
  {
    id: 'srt-spheric',
    accent: '#8c6f3b',
    tagFr: 'Trimestrielle',
    tagEn: 'Quarterly',
    floatDelay: '-3.1s',
    floatDuration: '6.2s',
  },
];

export function LentillesInteractiveStage({
  onOpenLens,
}: LentillesInteractiveStageProps) {
  const { locale, t } = useLocale();
  const { families } = useMemo(() => getLentillesData(locale), [locale]);

  const items = useMemo(() => {
    const byId = new Map<string, { product: LensProduct; familyName: string; materialBadge: string }>();
    for (const fam of families) {
      for (const prod of fam.products) {
        byId.set(prod.id, {
          product: prod,
          familyName: fam.name,
          materialBadge: fam.materialBadge,
        });
      }
    }
    return FEATURED_BOXES.map((spec) => {
      const found = byId.get(spec.id);
      if (!found) return null;
      return {
        ...spec,
        ...found,
      };
    }).filter((x): x is NonNullable<typeof x> => x !== null);
  }, [families]);

  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);
  const [tilt, setTilt] = useState<{ idx: number | null; rx: number; ry: number }>({
    idx: null,
    rx: 0,
    ry: 0,
  });

  useEffect(() => {
    if (selectedIdx === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedIdx(null);
      } else if (e.key === 'ArrowRight') {
        setSelectedIdx((prev) => (prev === null ? null : (prev + 1) % items.length));
      } else if (e.key === 'ArrowLeft') {
        setSelectedIdx((prev) =>
          prev === null ? null : (prev - 1 + items.length) % items.length
        );
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [selectedIdx, items.length]);

  const activeItem = selectedIdx !== null ? items[selectedIdx] ?? null : null;
  const activeDetail = activeItem
    ? getLensDetail(activeItem.id, locale)
    : null;

  return (
    <section
      className="lbox-stage-section"
      data-header-theme="light"
      aria-label={t(
        'Studio interactif — 6 lentilles emblématiques',
        'Interactive Studio — 6 Signature Contact Lenses'
      )}
    >
      <div className="shell lbox-stage-shell">
        <div className="lbox-stage-header">
          <div>
            <p className="eyebrow eyebrow--light">
              <span className="eyebrow-rule" />
              {t(
                'Ophtalmic Contactologie · Studio Interactif',
                'Ophtalmic Contactology · Interactive Studio'
              )}
            </p>
            <h2 className="cartier-serif-editorial lbox-stage-title">
              {t(
                <>
                  Six signatures. <em>En apesanteur.</em>
                </>,
                <>
                  Six signatures. <em>In weightlessness.</em>
                </>
              )}
            </h2>
          </div>

          <p className="lbox-stage-hint">
            {t(
              'Survolez une boîte pour l’animer · Cliquez pour découvrir ses spécifications cliniques.',
              'Hover any box to animate · Click to inspect its clinical specifications.'
            )}
          </p>
        </div>

        {/* 6 Floating Interactive 3D Boxes */}
        <div
          className={`lbox-grid ${hoveredIdx !== null ? 'has-hover' : ''}`}
          onMouseLeave={() => {
            setHoveredIdx(null);
            setTilt({ idx: null, rx: 0, ry: 0 });
          }}
        >
          {items.map((item, idx) => {
            const isHovered = hoveredIdx === idx;
            const isTilted = tilt.idx === idx;
            return (
              <button
                key={item.id}
                type="button"
                className={`lbox-card ${isHovered ? 'is-hovered' : ''}`}
                style={{
                  ['--box-accent' as string]: item.accent,
                  ['--float-delay' as string]: item.floatDelay,
                  ['--float-dur' as string]: item.floatDuration,
                }}
                onMouseEnter={() => setHoveredIdx(idx)}
                onMouseMove={(e) => {
                  const rect = e.currentTarget.getBoundingClientRect();
                  const x = (e.clientX - rect.left) / rect.width - 0.5;
                  const y = (e.clientY - rect.top) / rect.height - 0.5;
                  setTilt({ idx, rx: -y * 16, ry: x * 18 });
                }}
                onMouseLeave={() => {
                  if (tilt.idx === idx) setTilt({ idx: null, rx: 0, ry: 0 });
                }}
                onClick={() => setSelectedIdx(idx)}
              >
                <span className="lbox-aura" aria-hidden="true" />

                <div className="lbox-card-top">
                  <span className="lbox-card-index">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <span className="lbox-card-tag">
                    {t(item.tagFr, item.tagEn)}
                  </span>
                </div>

                <div
                  className="lbox-pack-wrap"
                  style={
                    isTilted
                      ? {
                          transform: `perspective(900px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) scale(1.08) translateY(-8px)`,
                        }
                      : undefined
                  }
                >
                  <img
                    src={`/images/lentilles/${item.id}.webp`}
                    alt={item.product.name}
                    className="lbox-pack-img"
                    loading="lazy"
                    decoding="async"
                  />
                </div>

                <div className="lbox-card-foot">
                  <strong className="lbox-card-name">{item.product.name}</strong>
                  <span className="lbox-card-cta">
                    {t('Informations', 'Details')} +
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* ── INTERACTIVE LENS DETAIL MODAL (OPENS ON CLICK) ──────────────── */}
      {activeItem && selectedIdx !== null && (
        <div
          className="lbox-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.product.name}
          style={{ ['--box-accent' as string]: activeItem.accent }}
          onClick={() => setSelectedIdx(null)}
        >
          <div
            className="lbox-modal-panel"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="lbox-modal-close"
              aria-label={t('Fermer', 'Close')}
              onClick={() => setSelectedIdx(null)}
            >
              ✕
            </button>

            <div className="lbox-modal-visual">
              <span className="lbox-modal-glow" aria-hidden="true" />
              <img
                key={activeItem.id}
                src={`/images/lentilles/${activeItem.id}.webp`}
                alt={activeItem.product.name}
                className="lbox-modal-img"
              />
            </div>

            <div className="lbox-modal-info">
              <div className="lbox-modal-badges">
                <span className="lbox-modal-pill">
                  {t(activeItem.tagFr, activeItem.tagEn)}
                </span>
                <span className="lbox-modal-family">{activeItem.familyName}</span>
              </div>

              <h3 className="cartier-serif-editorial lbox-modal-title">
                {activeItem.product.name}
              </h3>

              <p className="lbox-modal-desc">
                {activeDetail?.paragraphs?.[0] ??
                  activeItem.product.tagline ??
                  activeItem.materialBadge}
              </p>

              <div className="lbox-modal-specs">
                <div className="lbox-spec-item">
                  <span>{t('Renouvellement', 'Replacement')}</span>
                  <strong>{activeItem.product.renewal}</strong>
                </div>
                <div className="lbox-spec-item">
                  <span>{t('Correction', 'Correction')}</span>
                  <strong>{activeItem.product.correction}</strong>
                </div>
                <div className="lbox-spec-item">
                  <span>{t('Matériau', 'Material')}</span>
                  <strong>{activeItem.product.material}</strong>
                </div>
                {activeDetail?.specs?.slice(0, 1).map((sp) => (
                  <div key={sp.label} className="lbox-spec-item">
                    <span>{sp.label}</span>
                    <strong>{sp.value}</strong>
                  </div>
                ))}
              </div>

              <div className="lbox-modal-actions">
                <button
                  type="button"
                  className="lbox-primary-btn"
                  onClick={() => {
                    setSelectedIdx(null);
                    onOpenLens(activeItem.id);
                  }}
                >
                  <span>{t('Voir la fiche complète', 'View full product sheet')}</span>
                  <span aria-hidden="true">→</span>
                </button>

                <div className="lbox-modal-nav">
                  <button
                    type="button"
                    aria-label={t('Lentille précédente', 'Previous lens')}
                    onClick={() =>
                      setSelectedIdx(
                        (selectedIdx - 1 + items.length) % items.length
                      )
                    }
                  >
                    ‹
                  </button>
                  <span>
                    {String(selectedIdx + 1).padStart(2, '0')} /{' '}
                    {String(items.length).padStart(2, '0')}
                  </span>
                  <button
                    type="button"
                    aria-label={t('Lentille suivante', 'Next lens')}
                    onClick={() =>
                      setSelectedIdx((selectedIdx + 1) % items.length)
                    }
                  >
                    ›
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
