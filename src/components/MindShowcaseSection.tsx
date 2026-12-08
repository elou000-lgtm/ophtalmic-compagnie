import { useState } from 'react';
import { useLocale } from '../i18n/LocaleContext';

interface MindShowcaseSectionProps {
  onOpenVerre: (id: string) => void;
}

type ZoneId = 'vl' | 'vi' | 'vp';

interface ZoneSpec {
  id: ZoneId;
  code: string;
  labelFr: string;
  labelEn: string;
  distanceFr: string;
  distanceEn: string;
  descFr: string;
  descEn: string;
  standardPct: number;
  mindPct: number;
}

const ZONES: ZoneSpec[] = [
  {
    id: 'vl',
    code: 'VL',
    labelFr: 'Vision de loin',
    labelEn: 'Distance vision',
    distanceFr: 'Route, paysage, architecture',
    distanceEn: 'Driving, horizon, architecture',
    descFr:
      'Champ panoramique dégagé et stable jusqu’aux bords du verre, éliminant l’effet de tangage lors des mouvements de tête.',
    descEn:
      'Wide, unobstructed panoramic clarity reaching the lens periphery, eliminating swim effects during head movement.',
    standardPct: 64,
    mindPct: 94,
  },
  {
    id: 'vi',
    code: 'VI',
    labelFr: 'Vision intermédiaire',
    labelEn: 'Intermediate vision',
    distanceFr: 'Écrans, tableau de bord, bureau',
    distanceEn: 'Screens, dashboard, workspace',
    descFr:
      'Couloir de progression fluide et élargi par Clear Shape Design® pour passer naturellement du poste de travail à l’horizon.',
    descEn:
      'Smooth, widened progression corridor powered by Clear Shape Design® for effortless transitions from screen to horizon.',
    standardPct: 52,
    mindPct: 89,
  },
  {
    id: 'vp',
    code: 'VP',
    labelFr: 'Vision de près',
    labelEn: 'Near vision',
    distanceFr: 'Lecture, smartphone, précision',
    distanceEn: 'Reading, smartphone, fine detail',
    descFr:
      'Zone de lecture maximisée et immédiatement accessible, offrant une posture naturelle sans effort cervical.',
    descEn:
      'Maximized, immediately accessible reading zone delivering an effortless, natural head and neck posture.',
    standardPct: 58,
    mindPct: 92,
  },
];

interface ConfigOption {
  id: string;
  tagFr: string;
  tagEn: string;
  name: string;
  descFr: string;
  descEn: string;
}

const MATERIALS_AND_COATINGS: ConfigOption[] = [
  {
    id: '174',
    tagFr: 'Matériau',
    tagEn: 'Material',
    name: 'Organique 1.74',
    descFr: 'Ultra-aminci pour les fortes corrections',
    descEn: 'Ultra-thin index for high prescriptions',
  },
  {
    id: 'trilogy',
    tagFr: 'Matériau',
    tagEn: 'Material',
    name: 'TRILOGY',
    descFr: 'Légèreté et résistance mécanique d’exception',
    descEn: 'Featherweight clarity & impact resistance',
  },
  {
    id: 'transitions-gen-s',
    tagFr: 'Photochromique',
    tagEn: 'Photochromic',
    name: 'Transitions GEN S',
    descFr: 'Adaptation lumineuse ultra-dynamique',
    descEn: 'Ultra-dynamic light adaptation',
  },
  {
    id: 'drivewear',
    tagFr: 'Solaire route',
    tagEn: 'Driving sun',
    name: 'Drivewear',
    descFr: 'Polarisé photochromique derrière pare-brise',
    descEn: 'Polarized photochromic behind the windshield',
  },
  {
    id: 'achrome',
    tagFr: 'Traitement',
    tagEn: 'Coating',
    name: 'Achrome',
    descFr: 'Antireflet achromatique 8 couches',
    descEn: '8-layer achromatic anti-reflective',
  },
  {
    id: 'blufence-uv',
    tagFr: 'Traitement',
    tagEn: 'Coating',
    name: 'Blufence UV',
    descFr: 'Filtre intelligent lumière bleue & UV',
    descEn: 'Intelligent blue-light & UV filter',
  },
  {
    id: 'seaclear',
    tagFr: 'Traitement',
    tagEn: 'Coating',
    name: 'Seaclear',
    descFr: 'Transparence 99,4 % ultra-discrète',
    descEn: 'Ultra-discreet 99.4% light transmission',
  },
  {
    id: 'cozylens',
    tagFr: 'Matériau',
    tagEn: 'Material',
    name: 'Cozylens',
    descFr: 'Protection UV & lumière bleue dans la masse',
    descEn: 'In-mass UV & blue-light absorption',
  },
];

export function MindShowcaseSection({ onOpenVerre }: MindShowcaseSectionProps) {
  const { t } = useLocale();
  const [viewMode, setViewMode] = useState<'mind' | 'standard'>('mind');
  const [activeZone, setActiveZone] = useState<ZoneId>('vi');

  const zone = ZONES.find((z) => z.id === activeZone) ?? ZONES[1];
  const isMind = viewMode === 'mind';

  return (
    <>
      {/* ── INTERACTIVE MULTI-DESIGN® ARCHITECTURE & TECHNOLOGIES ─────────── */}
      <section
        className="section-dark mind-arch-section"
        data-header-theme="dark"
        aria-labelledby="mind-arch-heading"
      >
        <div className="shell">
          <div className="mind-arch-head">
            <div className="mind-arch-head-copy">
              <p className="eyebrow">
                <span className="eyebrow-rule" />
                {t('Architecture brevetée · Multi-Design®', 'Patented architecture · Multi-Design®')}
              </p>
              <h2 id="mind-arch-heading" className="cartier-serif-editorial mind-arch-title">
                {t(
                  <>
                    L’équilibre absolu entre <em>amplitude et douceur.</em>
                  </>,
                  <>
                    The absolute balance of <em>width and softness.</em>
                  </>
                )}
              </h2>
              <p className="mind-arch-lead">
                {t(
                  'Explorez la cartographie optique d’Ophtalmic MIND® : comparez son champ de vision Multi-Design® face à un progressif conventionnel sur chaque distance du quotidien.',
                  'Explore the optical mapping of Ophtalmic MIND®: compare its Multi-Design® visual fields against a conventional progressive across every daily viewing distance.'
                )}
              </p>
            </div>

            <div className="sim-controls" role="group" aria-label={t('Comparaison géométrique', 'Geometric comparison')}>
              <button
                type="button"
                className={`sim-mode-btn ${isMind ? 'is-active' : ''}`}
                aria-pressed={isMind}
                onClick={() => setViewMode('mind')}
              >
                Ophtalmic MIND®
              </button>
              <button
                type="button"
                className={`sim-mode-btn ${!isMind ? 'is-active' : ''}`}
                aria-pressed={!isMind}
                onClick={() => setViewMode('standard')}
              >
                {t('Progressif standard', 'Standard progressive')}
              </button>
            </div>
          </div>

          <div className="mind-arch-grid">
            {/* Left: Interactive Optical Field Lens Map */}
            <div className="mind-map-panel">
              <div className="mind-map-stage">
                <svg
                  viewBox="0 0 360 360"
                  className="mind-lens-svg"
                  role="img"
                  aria-label={t(
                    'Cartographie des zones de vision Ophtalmic MIND',
                    'Ophtalmic MIND visual zone mapping'
                  )}
                >
                  <defs>
                    <radialGradient id="mindLensGlass" cx="50%" cy="42%" r="58%">
                      <stop offset="0%" stopColor="rgba(255,255,255,0.10)" />
                      <stop offset="68%" stopColor="rgba(214,193,147,0.05)" />
                      <stop offset="100%" stopColor="rgba(255,255,255,0.02)" />
                    </radialGradient>
                    <radialGradient id="mindZoneGlow" cx="50%" cy="50%" r="55%">
                      <stop offset="0%" stopColor="rgba(214,193,147,0.34)" />
                      <stop offset="100%" stopColor="rgba(214,193,147,0.02)" />
                    </radialGradient>
                    <clipPath id="mindLensClip">
                      <circle cx="180" cy="180" r="154" />
                    </clipPath>
                  </defs>

                  {/* Outer technical reticle */}
                  <circle cx="180" cy="180" r="166" fill="none" stroke="rgba(255,255,255,0.08)" strokeDasharray="3 5" />
                  <line x1="180" y1="8" x2="180" y2="24" stroke="rgba(214,193,147,0.45)" strokeWidth="1" />
                  <line x1="180" y1="336" x2="180" y2="352" stroke="rgba(214,193,147,0.45)" strokeWidth="1" />
                  <line x1="8" y1="180" x2="24" y2="180" stroke="rgba(214,193,147,0.45)" strokeWidth="1" />
                  <line x1="336" y1="180" x2="352" y2="180" stroke="rgba(214,193,147,0.45)" strokeWidth="1" />

                  {/* Lens base circle */}
                  <circle cx="180" cy="180" r="154" fill="url(#mindLensGlass)" stroke="rgba(214,193,147,0.42)" strokeWidth="1.25" />

                  {/* Clipped internal optical fields */}
                  <g clipPath="url(#mindLensClip)">
                    {/* Peripheral aberration zones (shrink dramatically in MIND mode) */}
                    <path
                      className="mind-svg-morph"
                      d={
                        isMind
                          ? 'M 20,118 C 68,148 74,218 52,315 L 20,340 Z'
                          : 'M 20,96 C 122,132 132,224 102,330 L 20,340 Z'
                      }
                      fill={isMind ? 'rgba(255,255,255,0.045)' : 'rgba(220,120,95,0.16)'}
                      stroke={isMind ? 'rgba(255,255,255,0.12)' : 'rgba(235,148,120,0.42)'}
                      strokeDasharray="4 4"
                    />
                    <path
                      className="mind-svg-morph"
                      d={
                        isMind
                          ? 'M 340,118 C 292,148 286,218 308,315 L 340,340 Z'
                          : 'M 340,96 C 238,132 228,224 258,330 L 340,340 Z'
                      }
                      fill={isMind ? 'rgba(255,255,255,0.045)' : 'rgba(220,120,95,0.16)'}
                      stroke={isMind ? 'rgba(255,255,255,0.12)' : 'rgba(235,148,120,0.42)'}
                      strokeDasharray="4 4"
                    />

                    {/* Clear Vision Corridor (widens dramatically in MIND mode) */}
                    <path
                      className="mind-svg-morph"
                      d={
                        isMind
                          ? 'M 34,92 Q 180,54 326,92 C 304,158 292,208 296,312 L 64,312 C 68,208 56,158 34,92 Z'
                          : 'M 72,102 Q 180,76 288,102 C 234,156 226,210 246,312 L 114,312 C 134,210 126,156 72,102 Z'
                      }
                      fill="url(#mindZoneGlow)"
                      stroke="rgba(214,193,147,0.58)"
                      strokeWidth="1.2"
                    />

                    {/* Horizontal zone dividers */}
                    <line x1="36" y1="148" x2="324" y2="148" stroke="rgba(255,255,255,0.12)" strokeDasharray="2 4" />
                    <line x1="36" y1="226" x2="324" y2="226" stroke="rgba(255,255,255,0.12)" strokeDasharray="2 4" />

                    {/* Highlight ring for active zone */}
                    <ellipse
                      className="mind-svg-morph"
                      cx="180"
                      cy={activeZone === 'vl' ? 98 : activeZone === 'vi' ? 186 : 272}
                      rx={
                        activeZone === 'vl'
                          ? isMind ? 112 : 76
                          : activeZone === 'vi'
                            ? isMind ? 84 : 44
                            : isMind ? 92 : 52
                      }
                      ry={activeZone === 'vl' ? 34 : 30}
                      fill="rgba(214,193,147,0.14)"
                      stroke="rgba(214,193,147,0.9)"
                      strokeWidth="1.5"
                    />
                  </g>

                  {/* Interactive Zone Markers */}
                  {(['vl', 'vi', 'vp'] as ZoneId[]).map((zId) => {
                    const cy = zId === 'vl' ? 98 : zId === 'vi' ? 186 : 272;
                    const active = activeZone === zId;
                    return (
                      <g
                        key={zId}
                        className="mind-svg-marker"
                        onClick={() => setActiveZone(zId)}
                        style={{ cursor: 'pointer' }}
                      >
                        <circle
                          cx="180"
                          cy={cy}
                          r={active ? 18 : 14}
                          fill={active ? '#d6c193' : 'rgba(11,11,13,0.86)'}
                          stroke="rgba(214,193,147,0.75)"
                          strokeWidth="1.2"
                        />
                        <text
                          x="180"
                          y={cy + 4}
                          textAnchor="middle"
                          fontSize="10"
                          fontWeight="600"
                          letterSpacing="0.12em"
                          fill={active ? '#0b0b0d' : '#f5f2eb'}
                        >
                          {zId.toUpperCase()}
                        </text>
                      </g>
                    );
                  })}
                </svg>

                <div className="mind-map-legend">
                  <span className="mind-legend-item">
                    <span className="mind-legend-swatch mind-legend-swatch--clear" />
                    {t('Champ de vision net', 'Clear visual field')}
                  </span>
                  <span className="mind-legend-item">
                    <span className={`mind-legend-swatch ${isMind ? 'mind-legend-swatch--soft' : 'mind-legend-swatch--distort'}`} />
                    {isMind
                      ? t('Périphérie ultra-douce (Thin Line Process®)', 'Ultra-soft periphery (Thin Line Process®)')
                      : t('Zones de tangage périphérique', 'Peripheral swim zones')}
                  </span>
                </div>
              </div>

              {/* Zone Selector & Live Metric Readout */}
              <div className="mind-zone-controls">
                <div className="mind-zone-tabs" role="tablist" aria-label={t('Zones de vision', 'Viewing zones')}>
                  {ZONES.map((z) => (
                    <button
                      key={z.id}
                      type="button"
                      role="tab"
                      aria-selected={activeZone === z.id}
                      className={`mind-zone-tab ${activeZone === z.id ? 'is-active' : ''}`}
                      onClick={() => setActiveZone(z.id)}
                    >
                      <span className="mind-zone-tab-code">{z.code}</span>
                      <span className="mind-zone-tab-name">{t(z.labelFr, z.labelEn)}</span>
                    </button>
                  ))}
                </div>

                <div className="mind-zone-detail">
                  <div className="mind-zone-detail-top">
                    <div>
                      <p className="mind-zone-distance">{t(zone.distanceFr, zone.distanceEn)}</p>
                      <h3 className="mind-zone-heading">{t(zone.labelFr, zone.labelEn)}</h3>
                    </div>
                    <div className="mind-zone-score">
                      <span className="mind-zone-score-val">
                        {isMind ? zone.mindPct : zone.standardPct}%
                      </span>
                      <span className="mind-zone-score-lbl">
                        {t('Champ utile', 'Usable field')}
                      </span>
                    </div>
                  </div>

                  <div className="mind-zone-bar" aria-hidden="true">
                    <span
                      className="mind-zone-bar-fill"
                      style={{ width: `${isMind ? zone.mindPct : zone.standardPct}%` }}
                    />
                  </div>

                  <p className="mind-zone-desc">{t(zone.descFr, zone.descEn)}</p>
                </div>
              </div>
            </div>

            {/* Right: Editorial Portrait & 2 Patented Technologies */}
            <div className="mind-tech-col">
              <figure className="mind-editorial-frame">
                <img
                  src="/images/verres/mind-vertical.webp"
                  alt={t('Porteur équipé de verres progressifs Ophtalmic MIND®', 'Wearer fitted with Ophtalmic MIND® progressive lenses')}
                  loading="lazy"
                  decoding="async"
                />
                <figcaption className="mind-editorial-caption">
                  <span>Ophtalmic MIND®</span>
                  <span>{t('Origine France Garantie', 'Certified French Origin')}</span>
                </figcaption>
              </figure>

              <div className="mind-tech-cards">
                <div className="mind-tech-card">
                  <span className="mind-tech-num">01</span>
                  <div>
                    <h3 className="mind-tech-name">Clear Shape Design®</h3>
                    <p className="mind-tech-text">
                      {t(
                        'Optimise la géométrie point par point sur toute la surface du verre pour libérer des champs visuels amples, de la vision de loin jusqu’à la lecture rapprochée.',
                        'Optimizes point-by-point surface geometry across the entire lens to unlock expansive visual fields from distance through close-up reading.'
                      )}
                    </p>
                  </div>
                </div>

                <div className="mind-tech-card">
                  <span className="mind-tech-num">02</span>
                  <div>
                    <h3 className="mind-tech-name">Thin Line Process®</h3>
                    <p className="mind-tech-text">
                      {t(
                        'Adoucit les transitions périphériques et réduit drastiquement l’effet de tangage, garantissant une adaptation intuitive quel que soit le progressif porté auparavant.',
                        'Softens peripheral transitions and dramatically reduces swim effects, ensuring intuitive adaptation regardless of the progressive lens worn previously.'
                      )}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 22 MATERIALS & HIGH-PERFORMANCE COATINGS MATRIX ───────────────── */}
      <section
        className="section-ivory mind-config-section"
        data-header-theme="light"
        aria-labelledby="mind-config-heading"
      >
        <div className="shell">
          <div className="mind-config-head">
            <div>
              <p className="eyebrow eyebrow--light" style={{ marginBottom: '0.9rem' }}>
                <span className="eyebrow-rule" />
                {t('Personnalisation sur-mesure · 22 matériaux', 'Tailored configuration · 22 materials')}
              </p>
              <h2 id="mind-config-heading" className="cartier-serif-editorial mind-config-title">
                {t(
                  <>
                    Un progressif, <em>toutes vos exigences.</em>
                  </>,
                  <>
                    One progressive, <em>every requirement.</em>
                  </>
                )}
              </h2>
            </div>

            <p className="mind-config-sub">
              {t(
                'Disponible dans 22 matériaux et compatible avec l’ensemble de nos traitements haute transparence, filtres lumière bleue et solutions solaires.',
                'Available across 22 optical materials and compatible with our full suite of high-transparency coatings, blue-light filters and sun solutions.'
              )}
            </p>
          </div>

          <div className="mind-config-grid">
            {MATERIALS_AND_COATINGS.map((opt) => (
              <button
                key={opt.id}
                type="button"
                className="mind-config-card"
                onClick={() => onOpenVerre(opt.id)}
              >
                <div className="mind-config-card-top">
                  <span className="mind-config-tag">{t(opt.tagFr, opt.tagEn)}</span>
                  <span className="mind-config-arrow" aria-hidden="true">→</span>
                </div>
                <h3 className="mind-config-name">{opt.name}</h3>
                <p className="mind-config-desc">{t(opt.descFr, opt.descEn)}</p>
              </button>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
