import { useCallback, useEffect, useRef, useState } from 'react';
import { useLocale } from '../i18n/LocaleContext';

export type SimulatorProductId =
  | 'achrome'
  | 'transitions-gen-s'
  | 'polarplus'
  | 'drivewear'
  | 'blufence-uv';

interface OpticalLensSimulatorProps {
  productId: string;
}

interface SimulatorConfig {
  id: SimulatorProductId;
  eyebrowFr: string;
  eyebrowEn: string;
  titleFr: string;
  titleEmFr: string;
  titleEn: string;
  titleEmEn: string;
  subtitleFr: string;
  subtitleEn: string;
  beforeLabelFr: string;
  beforeLabelEn: string;
  afterLabelFr: string;
  afterLabelEn: string;
  image: string;
  imageAltFr: string;
  imageAltEn: string;
  metricFr: string;
  metricEn: string;
  isPhotochromic?: boolean;
}

const SIMULATOR_CONFIGS: Record<SimulatorProductId, SimulatorConfig> = {
  achrome: {
    id: 'achrome',
    eyebrowFr: 'Simulateur optique · Conduite de nuit',
    eyebrowEn: 'Optical Simulator · Night Driving',
    titleFr: 'Suppression des halos, ',
    titleEmFr: 'clarté absolue.',
    titleEn: 'Glare eliminated, ',
    titleEmEn: 'absolute clarity.',
    subtitleFr:
      'Glissez le curseur ou activez le verre optique pour comparer un verre standard aux reflets résiduels face à la transparence ultra-pure d’Ophtalmic Achrome.',
    subtitleEn:
      'Drag the slider or activate the optical lens to compare standard residual glare against the ultra-pure transparency of Ophtalmic Achrome.',
    beforeLabelFr: 'Verre standard',
    beforeLabelEn: 'Standard lens',
    afterLabelFr: 'Ophtalmic Achrome',
    afterLabelEn: 'Ophtalmic Achrome',
    image: '/images/simulator/night-driving.webp',
    imageAltFr: 'Simulation conduite de nuit avec traitement antireflet Ophtalmic Achrome',
    imageAltEn: 'Night driving simulation with Ophtalmic Achrome anti-reflective coating',
    metricFr: 'Transmission lumineuse optimisée · Zéro reflet résiduel coloré',
    metricEn: 'Optimised light transmission · Zero coloured residual reflection',
  },
  'transitions-gen-s': {
    id: 'transitions-gen-s',
    eyebrowFr: 'Simulateur optique · Lumière intelligente',
    eyebrowEn: 'Optical Simulator · Adaptive Light',
    titleFr: 'Du clair au solaire ',
    titleEmFr: 'en temps réel.',
    titleEn: 'From clear to dark ',
    titleEmEn: 'in real time.',
    subtitleFr:
      'Faites varier l’intensité lumineuse ou déplacez le curseur pour observer la teinte ultra-réactive de Transitions GEN S face à un verre blanc non teinté.',
    subtitleEn:
      'Adjust light intensity or slide across the scene to experience the ultra-fast tinting of Transitions GEN S versus an untinted clear lens.',
    beforeLabelFr: 'Verre clair standard',
    beforeLabelEn: 'Standard clear lens',
    afterLabelFr: 'Transitions GEN S',
    afterLabelEn: 'Transitions GEN S',
    image: '/images/simulator/sunlit-terrace.webp',
    imageAltFr: 'Simulation passage clair à solaire avec verres photochromiques Transitions GEN S',
    imageAltEn: 'Clear-to-sun photochromic simulation with Transitions GEN S lenses',
    metricFr: 'Teinte ultra-rapide au soleil · Protection 100 % UVA & UVB',
    metricEn: 'Ultra-fast sun darkening · 100% UVA & UVB protection',
    isPhotochromic: true,
  },
  polarplus: {
    id: 'polarplus',
    eyebrowFr: 'Simulateur optique · Filtration polarisante',
    eyebrowEn: 'Optical Simulator · Polarised Filtration',
    titleFr: 'Éblouissements effacés, ',
    titleEmFr: 'contrastes révélés.',
    titleEn: 'Glare erased, ',
    titleEmEn: 'contrast revealed.',
    subtitleFr:
      'Comparez un verre solaire classique face au filtre polarisant PolarPlus qui élimine instantanément les reflets rasants sur route mouillée.',
    subtitleEn:
      'Compare a conventional tinted lens against PolarPlus polarised filtration, eliminating harsh horizontal glare on wet roads.',
    beforeLabelFr: 'Verre solaire standard',
    beforeLabelEn: 'Standard sun lens',
    afterLabelFr: 'Ophtalmic PolarPlus',
    afterLabelEn: 'Ophtalmic PolarPlus',
    image: '/images/simulator/wet-road-glare.webp',
    imageAltFr: 'Simulation suppression des reflets sur route mouillée avec verres PolarPlus',
    imageAltEn: 'Wet road glare elimination simulation with PolarPlus polarised lenses',
    metricFr: 'Filtration de la lumière polarisée horizontale · Reliefs et marquages nets',
    metricEn: 'Horizontal polarised glare filtration · Crisp road depth & markings',
  },
  drivewear: {
    id: 'drivewear',
    eyebrowFr: 'Simulateur optique · Conduite haute précision',
    eyebrowEn: 'Optical Simulator · Precision Driving',
    titleFr: 'Maîtrise de la route ',
    titleEmFr: 'par toute lumière.',
    titleEn: 'Road mastery ',
    titleEmEn: 'in every light.',
    subtitleFr:
      'Glissez sur la scène pour ressentir la double technologie photochromique et polarisante Drivewear : zéro éblouissement derrière le pare-brise et contrastes renforcés.',
    subtitleEn:
      'Slide across the scene to experience Drivewear’s dual photochromic and polarised technology: zero windscreen glare and heightened road contrast.',
    beforeLabelFr: 'Verre standard',
    beforeLabelEn: 'Standard lens',
    afterLabelFr: 'Ophtalmic Drivewear',
    afterLabelEn: 'Ophtalmic Drivewear',
    image: '/images/simulator/wet-road-glare.webp',
    imageAltFr: 'Simulation conduite haute précision sur route mouillée avec verres Drivewear',
    imageAltEn: 'Precision driving simulation on wet road with Drivewear lenses',
    metricFr: 'Activation derrière le pare-brise · Polarisation anti-éblouissement intégrée',
    metricEn: 'Activates behind the windscreen · Built-in anti-glare polarisation',
  },
  'blufence-uv': {
    id: 'blufence-uv',
    eyebrowFr: 'Simulateur optique · Confort digital',
    eyebrowEn: 'Optical Simulator · Digital Comfort',
    titleFr: 'Apaisement visuel ',
    titleEmFr: 'face aux écrans.',
    titleEn: 'Visual calm ',
    titleEmEn: 'in front of screens.',
    subtitleFr:
      'Comparez l’éclat froid et fatigant d’un verre standard à la filtration sélective Blufence UV, conçue pour préserver le confort des yeux connectés.',
    subtitleEn:
      'Compare the harsh cold glare of a standard lens against Blufence UV selective filtration, crafted for lasting digital eye comfort.',
    beforeLabelFr: 'Verre standard',
    beforeLabelEn: 'Standard lens',
    afterLabelFr: 'Ophtalmic Blufence UV',
    afterLabelEn: 'Ophtalmic Blufence UV',
    image: '/images/simulator/digital-workspace.webp',
    imageAltFr: 'Simulation filtration lumière bleue devant écrans avec traitement Blufence UV',
    imageAltEn: 'Blue-light screen filtration simulation with Blufence UV coating',
    metricFr: 'Filtration sélective bleu-violet · Contraste doux sans altération des couleurs',
    metricEn: 'Selective blue-violet filtration · Gentle contrast with true colour balance',
  },
};

export function hasOpticalSimulator(productId: string): productId is SimulatorProductId {
  return productId in SIMULATOR_CONFIGS;
}

export function OpticalLensSimulator({ productId }: OpticalLensSimulatorProps) {
  const { t } = useLocale();
  const stageRef = useRef<HTMLDivElement>(null);
  const [mode, setMode] = useState<'slider' | 'lens'>('slider');
  const [split, setSplit] = useState(50);
  const [dragging, setDragging] = useState(false);
  const [lensPos, setLensPos] = useState({ x: 52, y: 50 });
  const [sunLevel, setSunLevel] = useState(85); // Photochromic intensity (0 = indoor clear, 100 = full sun)

  const config = hasOpticalSimulator(productId) ? SIMULATOR_CONFIGS[productId] : null;

  const updateFromClient = useCallback((clientX: number, clientY: number) => {
    const el = stageRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const xPct = Math.max(2, Math.min(98, ((clientX - rect.left) / rect.width) * 100));
    const yPct = Math.max(6, Math.min(94, ((clientY - rect.top) / rect.height) * 100));
    setSplit(xPct);
    setLensPos({ x: xPct, y: yPct });
  }, []);

  useEffect(() => {
    if (!dragging) return;
    const onMove = (e: PointerEvent) => {
      updateFromClient(e.clientX, e.clientY);
    };
    const onUp = () => setDragging(false);
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
    window.addEventListener('pointercancel', onUp);
    return () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
      window.removeEventListener('pointercancel', onUp);
    };
  }, [dragging, updateFromClient]);

  if (!config) return null;

  const afterClip =
    mode === 'slider'
      ? `inset(0 0 0 ${split}%)`
      : `circle(clamp(82px, 15vw, 138px) at ${lensPos.x}% ${lensPos.y}%)`;

  const photoTintOpacity = config.isPhotochromic ? (sunLevel / 100) * 0.56 : 0;

  return (
    <section
      className="section-dark sim-section"
      data-header-theme="dark"
      aria-labelledby="sim-heading"
    >
      <div className="shell sim-shell">
        <div className="sim-head">
          <div className="sim-head-copy">
            <p className="eyebrow">
              <span className="eyebrow-rule" />
              {t(config.eyebrowFr, config.eyebrowEn)}
            </p>
            <h2 id="sim-heading" className="cartier-serif-editorial sim-title">
              {t(config.titleFr, config.titleEn)}
              <em>{t(config.titleEmFr, config.titleEmEn)}</em>
            </h2>
            <p className="sim-subtitle">{t(config.subtitleFr, config.subtitleEn)}</p>
          </div>

          <div className="sim-controls" role="group" aria-label={t('Mode de simulation', 'Simulation mode')}>
            <button
              type="button"
              className={`sim-mode-btn ${mode === 'slider' ? 'is-active' : ''}`}
              aria-pressed={mode === 'slider'}
              onClick={() => setMode('slider')}
            >
              {t('Curseur glissant', 'Split slider')}
            </button>
            <button
              type="button"
              className={`sim-mode-btn ${mode === 'lens' ? 'is-active' : ''}`}
              aria-pressed={mode === 'lens'}
              onClick={() => setMode('lens')}
            >
              {t('Verre optique', 'Optical lens')}
            </button>
          </div>
        </div>

        {/* Interactive Optical Stage */}
        <div
          ref={stageRef}
          className={`sim-stage sim-stage--${config.id} ${mode === 'lens' ? 'is-lens-mode' : ''} ${dragging ? 'is-dragging' : ''}`}
          onPointerDown={(e) => {
            setDragging(true);
            updateFromClient(e.clientX, e.clientY);
          }}
          onPointerMove={(e) => {
            if (mode === 'lens' && !dragging) {
              updateFromClient(e.clientX, e.clientY);
            }
          }}
          role="slider"
          tabIndex={0}
          aria-label={t('Comparaison avant / après', 'Before and after comparison')}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round(split)}
          onKeyDown={(e) => {
            if (e.key === 'ArrowLeft') setSplit((v) => Math.max(4, v - 5));
            if (e.key === 'ArrowRight') setSplit((v) => Math.min(96, v + 5));
          }}
        >
          {/* BEFORE LAYER — Standard Lens (with optical glare / reflection / blue strain) */}
          <div className={`sim-layer sim-layer--before sim-before--${config.id}`}>
            <img
              src={config.image}
              alt={t(config.imageAltFr, config.imageAltEn)}
              draggable={false}
            />
            <div className="sim-fx-before" aria-hidden="true" />
          </div>

          {/* AFTER LAYER — Ophtalmic Lens (clipped dynamically by slider or circular lens) */}
          <div
            className={`sim-layer sim-layer--after sim-after--${config.id}`}
            style={{ clipPath: afterClip, WebkitClipPath: afterClip }}
          >
            <img
              src={config.image}
              alt=""
              aria-hidden="true"
              draggable={false}
            />
            {config.isPhotochromic ? (
              <div
                className="sim-fx-photochromic"
                style={{ opacity: photoTintOpacity }}
                aria-hidden="true"
              />
            ) : (
              <div className="sim-fx-after" aria-hidden="true" />
            )}
          </div>

          {/* Floating Corner Labels */}
          <span className="sim-badge sim-badge--left">
            {t(config.beforeLabelFr, config.beforeLabelEn)}
          </span>
          <span className="sim-badge sim-badge--right">
            {t(config.afterLabelFr, config.afterLabelEn)}
          </span>

          {/* Slider Handle OR Circular Optical Lens Ring */}
          {mode === 'slider' ? (
            <div className="sim-divider" style={{ left: `${split}%` }} aria-hidden="true">
              <span className="sim-divider-line" />
              <span className="sim-divider-knob">
                <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M9 7l-5 5 5 5" />
                  <path d="M15 7l5 5-5 5" />
                </svg>
              </span>
            </div>
          ) : (
            <div
              className="sim-lens-ring"
              style={{ left: `${lensPos.x}%`, top: `${lensPos.y}%` }}
              aria-hidden="true"
            >
              <span className="sim-lens-tag">{t(config.afterLabelFr, config.afterLabelEn)}</span>
            </div>
          )}
        </div>

        {/* Bottom Strip: Optional Photochromic Sun Slider + Technical Metric */}
        <div className="sim-foot">
          {config.isPhotochromic ? (
            <div className="sim-sun-control">
              <span className="sim-sun-label">{t('Intérieur (clair)', 'Indoors (clear)')}</span>
              <input
                type="range"
                min={0}
                max={100}
                value={sunLevel}
                onChange={(e) => setSunLevel(Number(e.target.value))}
                className="sim-sun-range"
                aria-label={t('Intensité lumineuse solaire', 'Sunlight intensity')}
              />
              <span className="sim-sun-label sim-sun-label--gold">
                {t(`Plein soleil (${sunLevel} %)`, `Full sun (${sunLevel}%)`)}
              </span>
            </div>
          ) : (
            <p className="sim-hint">
              {mode === 'slider'
                ? t('Glissez le curseur de gauche à droite pour comparer', 'Drag the slider left and right to compare')
                : t('Déplacez le verre optique sur l’image', 'Move the optical lens across the scene')}
            </p>
          )}
          <span className="sim-metric">{t(config.metricFr, config.metricEn)}</span>
        </div>
      </div>
    </section>
  );
}
