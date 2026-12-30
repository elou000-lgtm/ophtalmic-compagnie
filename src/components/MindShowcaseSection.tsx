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
  mindDisplayFr: string;
  mindDisplayEn: string;
  metricLblFr: string;
  metricLblEn: string;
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
      'Clear Shape Design® repousse les aberrations latérales le plus loin possible à l’extérieur du verre, libérant un confort panoramique jugé bon à très bon dans 92,5 % des cas*.',
    descEn:
      'Clear Shape Design® pushes lateral aberrations as far as possible toward the outer lens edge, delivering distance comfort rated good to very good in 92.5% of cases*.',
    standardPct: 64,
    mindPct: 92.5,
    mindDisplayFr: '92,5%',
    mindDisplayEn: '92.5%',
    metricLblFr: 'Confort VL (étude ICO*)',
    metricLblEn: 'Distance comfort (ICO*)',
  },
  {
    id: 'vi',
    code: 'VI',
    labelFr: 'Passage entre les zones',
    labelEn: 'Zone-to-zone transition',
    distanceFr: 'Écrans, bureau, mobilité',
    distanceEn: 'Screens, workspace, mobility',
    descFr:
      'La conception Multi-Design® assure un passage fluide entre vision de loin, intermédiaire et vision de près, jugé bon à très bon dans 87,5 % des cas*.',
    descEn:
      'The Multi-Design® architecture ensures effortless transitions between distance, intermediate and near zones, rated good to very good in 87.5% of cases*.',
    standardPct: 54,
    mindPct: 87.5,
    mindDisplayFr: '87,5%',
    mindDisplayEn: '87.5%',
    metricLblFr: 'Fluidité passage (ICO*)',
    metricLblEn: 'Transition fluidity (ICO*)',
  },
  {
    id: 'vp',
    code: 'VP',
    labelFr: 'Vision de près',
    labelEn: 'Near vision',
    distanceFr: 'Lecture, smartphone, précision',
    distanceEn: 'Reading, smartphone, fine detail',
    descFr:
      'Zone de lecture maximisée et modélisée au plus près de la forme réelle de votre monture par Thin Line Process® : confort jugé bon à très bon dans 91,2 % des cas*.',
    descEn:
      'Maximized reading zone tailored closely to the real shape of your frame via Thin Line Process®: near comfort rated good to very good in 91.2% of cases*.',
    standardPct: 58,
    mindPct: 91.2,
    mindDisplayFr: '91,2%',
    mindDisplayEn: '91.2%',
    metricLblFr: 'Confort VP (étude ICO*)',
    metricLblEn: 'Near comfort (ICO*)',
  },
];

interface StudyMetric {
  labelFr: string;
  labelEn: string;
  qualFr: string;
  qualEn: string;
  value: number;
  displayFr: string;
  displayEn: string;
}

const ICO_STUDY_METRICS: StudyMetric[] = [
  {
    labelFr: 'Confort en vision de loin',
    labelEn: 'Distance vision comfort',
    qualFr: 'Bon voire très bon',
    qualEn: 'Good to very good',
    value: 92.5,
    displayFr: '92,5%',
    displayEn: '92.5%',
  },
  {
    labelFr: 'Confort en vision de près',
    labelEn: 'Near vision comfort',
    qualFr: 'Bon voire très bon',
    qualEn: 'Good to very good',
    value: 91.2,
    displayFr: '91,2%',
    displayEn: '91.2%',
  },
  {
    labelFr: 'Rapidité d’adaptation',
    labelEn: 'Speed of adaptation',
    qualFr: 'Bonne à très bonne',
    qualEn: 'Good to very good',
    value: 90,
    displayFr: '90%',
    displayEn: '90%',
  },
  {
    labelFr: 'Passage entre les zones de vision',
    labelEn: 'Transition between viewing zones',
    qualFr: 'Bon voire très bon',
    qualEn: 'Good to very good',
    value: 87.5,
    displayFr: '87,5%',
    displayEn: '87.5%',
  },
  {
    labelFr: 'Confort de la vision en mouvement',
    labelEn: 'Comfort of vision in motion',
    qualFr: 'Bon voire très bon',
    qualEn: 'Good to very good',
    value: 85,
    displayFr: '85%',
    displayEn: '85%',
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
    id: 'cozylens',
    tagFr: 'Conseil Ophtalmic',
    tagEn: 'Ophtalmic Pairing',
    name: 'Cozylens®',
    descFr: 'Protection UV & lumière bleue intégrée dans la matière',
    descEn: 'In-mass UV & blue-light absorption without tint',
  },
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
    descFr: 'Filtre intelligent lumière bleue & UV400',
    descEn: 'Intelligent blue-light & UV400 filter',
  },
  {
    id: 'seaclear',
    tagFr: 'Traitement',
    tagEn: 'Coating',
    name: 'Seaclear',
    descFr: 'Transparence 99,4 % ultra-discrète',
    descEn: 'Ultra-discreet 99.4% light transmission',
  },
];

export function MindShowcaseSection({ onOpenVerre }: MindShowcaseSectionProps) {
  const { t } = useLocale();
  const [viewMode, setViewMode] = useState<'mind' | 'standard'>('mind');
  const [activeZone, setActiveZone] = useState<ZoneId>('vl');

  const zone = ZONES.find((z) => z.id === activeZone) ?? ZONES[0];
  const isMind = viewMode === 'mind';

  return (
    <>
      {/* ── INTERACTIVE MULTI-DESIGN® ARCHITECTURE & 2 TECHNOLOGIES ───────── */}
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
                {t('Sublimez votre vision · Conception Multi-Design®', 'Elevate your vision · Multi-Design® Architecture')}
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
                  'Ophtalmic MIND® réunit les atouts des deux grandes géométries progressives du marché. Comparez son architecture Multi-Design® face à un verre progressif standard sur chaque zone de regard.',
                  'Ophtalmic MIND® unites the strengths of the two leading progressive lens geometries on the market. Compare its Multi-Design® architecture against a standard progressive across every viewing zone.'
                )}
              </p>
            </div>
          </div>

          <div className="mind-arch-grid">
            {/* Left: Interactive Optical Field Lens Map */}
            <div className="mind-map-panel">
              <div className="mind-panel-switch">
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
                    {/* Peripheral aberration zones (pushed outward by Clear Shape Design®) */}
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

                    {/* Clear Vision Corridor */}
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
                      ? t('Aberrations repoussées (Clear Shape Design®)', 'Pushed-out aberrations (Clear Shape Design®)')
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
                        {isMind ? t(zone.mindDisplayFr, zone.mindDisplayEn) : `${zone.standardPct}%`}
                      </span>
                      <span className="mind-zone-score-lbl">
                        {isMind
                          ? t(zone.metricLblFr, zone.metricLblEn)
                          : t('Référence standard', 'Standard baseline')}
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

            {/* Right: 2 Official Patented Technologies + Commitments */}
            <div className="mind-tech-col">
              <div className="mind-tech-cards">
                <div className="mind-tech-card">
                  <div className="mind-tech-card-head">
                    <span className="mind-tech-num">01</span>
                    <span className="mind-tech-tag">
                      {t('Géométrie optique', 'Optical geometry')}
                    </span>
                  </div>
                  <div className="mind-tech-diagram" aria-hidden="true">
                    <svg viewBox="0 0 280 124" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <defs>
                        <clipPath id="mind-csd-clip">
                          <ellipse cx="140" cy="62" rx="108" ry="50" />
                        </clipPath>
                        <linearGradient id="mind-csd-left" x1="32" y1="62" x2="88" y2="62" gradientUnits="userSpaceOnUse">
                          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.45" />
                          <stop offset="100%" stopColor="#ffffff" stopOpacity="0.03" />
                        </linearGradient>
                        <linearGradient id="mind-csd-right" x1="168" y1="112" x2="236" y2="74" gradientUnits="userSpaceOnUse">
                          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.04" />
                          <stop offset="100%" stopColor="#ffffff" stopOpacity="0.48" />
                        </linearGradient>
                      </defs>
                      {/* Lens interior with pushed-out lateral aberration zones */}
                      <g clipPath="url(#mind-csd-clip)">
                        <ellipse cx="140" cy="62" rx="108" ry="50" fill="rgba(255,255,255,0.025)" />
                        {/* Left pushed aberration zone */}
                        <path
                          d="M28 24 C66 42, 68 82, 46 116 L24 116 Z"
                          fill="url(#mind-csd-left)"
                        />
                        <path
                          d="M44 22 C66 42, 68 82, 46 114"
                          stroke="#ffffff"
                          strokeOpacity="0.85"
                          strokeWidth="1.4"
                          strokeDasharray="5 5"
                        />
                        {/* Bottom-right pushed aberration zone */}
                        <path
                          d="M144 116 C164 78, 206 68, 250 78 L250 118 Z"
                          fill="url(#mind-csd-right)"
                        />
                        <path
                          d="M146 114 C166 78, 208 68, 248 78"
                          stroke="#ffffff"
                          strokeOpacity="0.85"
                          strokeWidth="1.4"
                          strokeDasharray="5 5"
                        />
                      </g>
                      {/* Outer lens rim */}
                      <ellipse cx="140" cy="62" rx="108" ry="50" stroke="rgba(255,255,255,0.72)" strokeWidth="2.2" />
                      {/* Outward arrows showing aberrations pushed to periphery */}
                      <line x1="104" y1="59" x2="66" y2="54" stroke="#d6c193" strokeWidth="1.7" />
                      <polygon points="62,53.5 72,49 70.5,58.5" fill="#d6c193" />
                      <line x1="138" y1="68" x2="174" y2="79" stroke="#d6c193" strokeWidth="1.7" />
                      <polygon points="178,80.5 167.5,82 170.5,73" fill="#d6c193" />
                    </svg>
                  </div>
                  <div className="mind-tech-card-body">
                    <h3 className="mind-tech-name">Clear Shape Design®</h3>
                    <p className="mind-tech-text">
                      {t(
                        'Repousse les aberrations le plus loin possible à l’extérieur du verre afin d’offrir une vision dégagée de la vision de loin à la vision de près, avec un niveau de déformations périphériques minimal.',
                        'Pushes aberrations as far as possible toward the outer periphery of the lens, delivering unobstructed clarity from distance to near with minimal peripheral distortion.'
                      )}
                    </p>
                  </div>
                  <div className="mind-tech-card-foot">
                    <span>{t('Confort VL : 92,5 %*', 'Distance comfort: 92.5%*')}</span>
                    <span>{t('Confort VP : 91,2 %*', 'Near comfort: 91.2%*')}</span>
                  </div>
                </div>

                <div className="mind-tech-card">
                  <div className="mind-tech-card-head">
                    <span className="mind-tech-num">02</span>
                    <span className="mind-tech-tag">
                      {t('Intégration monture', 'Frame tailoring')}
                    </span>
                  </div>
                  <div className="mind-tech-diagram" aria-hidden="true">
                    <svg viewBox="0 0 280 124" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <defs>
                        <clipPath id="mind-tlp-clip">
                          <ellipse cx="140" cy="62" rx="108" ry="50" />
                        </clipPath>
                        <linearGradient id="mind-tlp-ribbon" x1="36" y1="24" x2="244" y2="96" gradientUnits="userSpaceOnUse">
                          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.9" />
                          <stop offset="48%" stopColor="#d6c193" stopOpacity="0.72" />
                          <stop offset="100%" stopColor="#ffffff" stopOpacity="0.88" />
                        </linearGradient>
                      </defs>
                      <g clipPath="url(#mind-tlp-clip)">
                        <ellipse cx="140" cy="62" rx="108" ry="50" fill="rgba(255,255,255,0.025)" />
                        {/* Thin Line Process sculpted optical ribbon hugging the frame contour */}
                        <path
                          d="M32 42 C66 28, 108 32, 140 50 C176 70, 212 88, 246 78 L246 96 C206 106, 174 80, 140 54 C106 36, 68 42, 32 54 Z"
                          fill="url(#mind-tlp-ribbon)"
                        />
                        {/* Reference dashed original contour */}
                        <path
                          d="M66 22 C110 26, 160 44, 236 62"
                          stroke="rgba(255,255,255,0.55)"
                          strokeWidth="1.3"
                          strokeDasharray="5 5"
                        />
                      </g>
                      {/* Outer lens rim */}
                      <ellipse cx="140" cy="62" rx="108" ry="50" stroke="rgba(255,255,255,0.72)" strokeWidth="2.2" />
                      {/* Downward modeling arrows */}
                      <line x1="108" y1="10" x2="108" y2="33" stroke="#d6c193" strokeWidth="1.7" />
                      <polygon points="108,38 103.5,29 112.5,29" fill="#d6c193" />
                      <line x1="186" y1="28" x2="186" y2="54" stroke="#d6c193" strokeWidth="1.7" />
                      <polygon points="186,59 181.5,50 190.5,50" fill="#d6c193" />
                    </svg>
                  </div>
                  <div className="mind-tech-card-body">
                    <h3 className="mind-tech-name">Thin Line Process®</h3>
                    <p className="mind-tech-text">
                      {t(
                        'Modélise le design au plus près de la forme réelle de la monture choisie, garantissant finesse esthétique, stabilité en mouvement et adaptation facilitée quel que soit le design porté précédemment.',
                        'Models the optical design closely to the actual shape and dimensions of the chosen frame, ensuring refined thinness, dynamic stability and effortless adaptation from any previous progressive.'
                      )}
                    </p>
                  </div>
                  <div className="mind-tech-card-foot">
                    <span>{t('Adaptation rapide : 90 %*', 'Fast adaptation: 90%*')}</span>
                    <span>{t('En mouvement : 85 %*', 'In motion: 85%*')}</span>
                  </div>
                </div>

                <div className="mind-tech-summary">
                  <div className="mind-tech-summary-item">
                    <span className="mind-tech-summary-val">OFG</span>
                    <span className="mind-tech-summary-lbl">
                      {t('Origine France Garantie', 'Certified French Origin')}
                    </span>
                  </div>
                  <div className="mind-tech-summary-item">
                    <span className="mind-tech-summary-val">6 {t('mois', 'mo')}</span>
                    <span className="mind-tech-summary-lbl">
                      {t('Garantie d’adaptation', 'Adaptation guarantee')}
                    </span>
                  </div>
                  <div className="mind-tech-summary-item">
                    <span className="mind-tech-summary-val">22</span>
                    <span className="mind-tech-summary-lbl">
                      {t('Matériaux disponibles', 'Available materials')}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── OFFICIAL ICO CLINICAL WEARER STUDY (88% APPROVAL) ─────────────── */}
      <section
        className="section-white mind-study-section"
        data-header-theme="light"
        aria-labelledby="mind-study-heading"
      >
        <div className="shell">
          <div className="mind-study-grid">
            {/* Left Monument: 88% Hero Callout */}
            <div className="mind-study-hero">
              <p className="eyebrow eyebrow--light" style={{ marginBottom: '1rem' }}>
                <span className="eyebrow-rule" />
                {t('Étude au porté · Institut & Centre d’Optométrie (ICO)', 'Wearer trial · Institut & Centre d’Optométrie (ICO)')}
              </p>
              <h2 id="mind-study-heading" className="cartier-serif-editorial mind-study-title">
                {t(
                  <>
                    Une meilleure ergonomie <em>au quotidien.</em>
                  </>,
                  <>
                    Superior visual ergonomics <em>every day.</em>
                  </>
                )}
              </h2>
              <p className="mind-study-copy">
                {t(
                  'Afin d’expertiser au mieux les attentes des porteurs de verres progressifs et d’analyser les éventuelles gênes ressenties avec leurs équipements actuels, Ophtalmic Compagnie a mené une étude clinique au porté auprès de 80 porteurs.',
                  'To thoroughly assess the real-world expectations of progressive lens wearers and address the visual discomfort reported with conventional lenses, Ophtalmic Compagnie conducted an independent wearer study with 80 participants.'
                )}
              </p>

              <div className="mind-study-stat-box">
                <span className="mind-study-big-num">88%</span>
                <div className="mind-study-big-copy">
                  <strong>
                    {t('des porteurs approuvent Ophtalmic MIND®*', 'of wearers approve Ophtalmic MIND®*')}
                  </strong>
                  <span>
                    {t(
                      'Validation clinique de l’aisance visuelle en conditions réelles.',
                      'Clinical validation of visual ease in everyday conditions.'
                    )}
                  </span>
                </div>
              </div>

              <p className="mind-study-footnote">
                {t(
                  '*Étude de satisfaction Ophtalmic réalisée en 2019 par l’ICO, sur un échantillon de 80 porteurs.',
                  '*Ophtalmic wearer satisfaction study conducted in 2019 by the ICO on a sample of 80 wearers.'
                )}
              </p>
            </div>

            {/* Right: 5 Measured ICO Satisfaction Criteria */}
            <div className="mind-study-bars">
              {ICO_STUDY_METRICS.map((metric, idx) => (
                <div key={idx} className="mind-study-row">
                  <div className="mind-study-row-head">
                    <div>
                      <span className="mind-study-row-label">
                        {t(metric.labelFr, metric.labelEn)}
                      </span>
                      <span className="mind-study-row-qual">
                        {t(metric.qualFr, metric.qualEn)}
                      </span>
                    </div>
                    <span className="mind-study-row-val">
                      {t(metric.displayFr, metric.displayEn)}
                    </span>
                  </div>
                  <div className="mind-study-track" aria-hidden="true">
                    <span className="mind-study-fill" style={{ width: `${metric.value}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── 22 MATERIALS, MAISON PAIRINGS & CE NOTICE ─────────────────────── */}
      <section
        className="section-dark mind-config-section"
        data-header-theme="dark"
        aria-labelledby="mind-config-heading"
      >
        <div className="mind-config-bg" aria-hidden="true" />
        <div className="shell mind-config-shell">
          <div className="mind-config-head">
            <div>
              <p className="eyebrow" style={{ marginBottom: '0.9rem' }}>
                <span className="eyebrow-rule" />
                {t('Nos astuces en plus · 22 matériaux', 'Expert pairings · 22 materials')}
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
                'Pour encore plus de protection et d’esthétisme, associez Ophtalmic MIND® aux matériaux Cozylens® ou UV400® et à nos traitements antireflet haute transparence (Achrome, Seaclear, Blufence UV).',
                'For heightened protection and refined aesthetics, pair Ophtalmic MIND® with Cozylens® or UV400® materials and our high-transparency anti-reflective coatings (Achrome, Seaclear, Blufence UV).'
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

          <p className="mind-ce-notice">
            {t(
              'Les verres Ophtalmic MIND® sont des dispositifs médicaux destinés à corriger certaines amétropies et la presbytie. Ces produits de santé réglementés portent, au titre de cette réglementation, le marquage CE. Fabricant : Ophtalmic Compagnie. Consultez votre ophtalmologiste ou votre opticien pour plus d’information.',
              'Ophtalmic MIND® lenses are CE-marked regulated medical devices intended to correct refractive errors and presbyopia. Manufacturer: Ophtalmic Compagnie. Consult your ophthalmologist or optician for further information.'
            )}
          </p>
        </div>
      </section>
    </>
  );
}
