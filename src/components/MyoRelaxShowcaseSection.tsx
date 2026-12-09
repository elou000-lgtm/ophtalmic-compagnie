import { useState } from 'react';
import { useLocale } from '../i18n/LocaleContext';

const CLINICAL_KPIS = [
  {
    valueFr: '90%',
    valueEn: '90%',
    titleFr: 'Adaptation immédiate',
    titleEn: 'Immediate adaptation',
    descFr: 'des enfants se sont adaptés à leurs verres MyoRelax en moins d’1 jour.',
    descEn: 'of children adapted to their MyoRelax lenses in less than 1 day.',
  },
  {
    valueFr: '–56%',
    valueEn: '–56%',
    titleFr: 'Freination de l’allongement',
    titleEn: 'Axial elongation reduction',
    descFr: 'd’allongement de l’œil et donc de progression de la myopie après 2 ans.',
    descEn: 'less axial elongation of the eye — and therefore myopia progression — after 2 years.',
  },
  {
    valueFr: '47,4%',
    valueEn: '47.4%',
    titleFr: 'Stabilisation myopique',
    titleEn: 'Myopia stabilization',
    descFr: 'des enfants suivis ont bénéficié d’une stabilisation de leur myopie.',
    descEn: 'of monitored children achieved stabilization of their myopia.',
  },
];

const WARNING_SIGNS = [
  {
    fr: 'Il fronce les sourcils et plisse les yeux pour voir de loin',
    en: 'Frowning or squinting to see distant objects clearly',
  },
  {
    fr: 'Il écrit, lit ou dessine le nez collé à sa feuille',
    en: 'Reading, writing or drawing very close to the page',
  },
  {
    fr: 'Il se plaint de douleurs oculaires ou de maux de tête récurrents',
    en: 'Complaining of eye strain or recurring headaches',
  },
  {
    fr: 'Il a besoin d’être assis au 1er rang en classe pour voir le tableau',
    en: 'Needing to sit in the front row at school to read the board',
  },
  {
    fr: 'Il se plaint de voir flou de loin',
    en: 'Reporting blurry distance vision',
  },
];

const PARENT_TIPS = [
  {
    num: '01',
    titleFr: 'Passer du temps en extérieur',
    titleEn: 'Spend time outdoors',
    descFr:
      'Incitez votre enfant à passer au moins 2 h par jour à l’extérieur et à faire régulièrement des pauses lors de tout travail de proximité.',
    descEn:
      'Encourage your child to spend at least 2 hours outdoors daily and take regular breaks during near-work activities.',
  },
  {
    num: '02',
    titleFr: 'Porter les lunettes tous les jours',
    titleEn: 'Wear glasses every day',
    descFr:
      'Pour une meilleure efficacité, votre enfant doit porter ses lunettes en permanence, tous les jours du lever au coucher (hors sommeil et sports actifs).',
    descEn:
      'For optimal efficacy, your child should wear their lenses consistently every day from morning to bedtime (except during sleep and active sports).',
  },
  {
    num: '03',
    titleFr: 'Suivre l’évolution de sa myopie',
    titleEn: 'Track myopia progression',
    descFr:
      'Prenez rendez-vous régulièrement avec votre professionnel de la vue. Un carnet de suivi est livré avec chaque équipement MyoRelax.',
    descEn:
      'Schedule regular check-ups with your eye care professional using the dedicated follow-up booklet included with every MyoRelax pair.',
  },
  {
    num: '04',
    titleFr: 'Vérifier la position de la monture',
    titleEn: 'Check frame alignment daily',
    descFr:
      'Vérifiez chaque jour le bon positionnement de la monture sur le visage de votre enfant ; en cas de décalage, faites-la réajuster chez votre opticien.',
    descEn:
      'Inspect frame positioning on your child’s face every day; if it slips or tilts, visit your optician for a quick precision adjustment.',
  },
];

export function MyoRelaxShowcaseSection() {
  const { t } = useLocale();
  const [lensMode, setLensMode] = useState<'myorelax' | 'classic'>('myorelax');
  const isMyoRelax = lensMode === 'myorelax';

  return (
    <>
      {/* ── BAND 1: INTERACTIVE + PAHD DESIGN RETINAL MECHANISM (DARK) ────── */}
      <section
        className="section-dark myo-mech-section"
        data-header-theme="dark"
        aria-labelledby="myo-mech-heading"
      >
        <div className="shell">
          <div className="mind-arch-head">
            <div className="mind-arch-head-copy">
              <p className="eyebrow">
                <span className="eyebrow-rule" />
                {t('Technologie brevetée · + PAHD Design*', 'Patented technology · + PAHD Design*')}
              </p>
              <h2 id="myo-mech-heading" className="cartier-serif-editorial mind-arch-title">
                {t(
                  <>
                    Comment fonctionne le verre <em>Ophtalmic MyoRelax ?</em>
                  </>,
                  <>
                    How does the <em>Ophtalmic MyoRelax</em> lens work?
                  </>
                )}
              </h2>
              <p className="mind-arch-lead">
                {t(
                  'Destiné aux enfants dès l’âge de 5 ans avec une myopie à partir de –0,50 D, Ophtalmic MyoRelax associe correction centrale nette et défocalisation périphérique contrôlée pour freiner l’allongement de l’œil.',
                  'Designed for children from age 5 with myopia starting at –0.50 D, Ophtalmic MyoRelax combines crisp central correction with controlled peripheral defocus to slow axial eye elongation.'
                )}
              </p>
            </div>
          </div>

          <div className="myo-mech-grid">
            {/* Left: Interactive Optical Eye & Retina SVG Diagram */}
            <div className="myo-diagram-panel">
              <div className="mind-panel-switch">
                <div className="sim-controls" role="group" aria-label={t('Comparer le principe optique', 'Compare optical principle')}>
                  <button
                    type="button"
                    className={`sim-mode-btn ${isMyoRelax ? 'is-active' : ''}`}
                    aria-pressed={isMyoRelax}
                    onClick={() => setLensMode('myorelax')}
                  >
                    Ophtalmic MyoRelax
                  </button>
                  <button
                    type="button"
                    className={`sim-mode-btn ${!isMyoRelax ? 'is-active' : ''}`}
                    aria-pressed={!isMyoRelax}
                    onClick={() => setLensMode('classic')}
                  >
                    {t('Verre classique', 'Standard lens')}
                  </button>
                </div>
              </div>

              <svg
                viewBox="0 0 540 280"
                className="myo-eye-svg"
                role="img"
                aria-label={t(
                  'Schéma optique comparant un verre classique et le verre Ophtalmic MyoRelax sur la rétine',
                  'Optical diagram comparing a standard lens and Ophtalmic MyoRelax on the retina'
                )}
              >
                <defs>
                  <linearGradient id="myoLensGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="rgba(214,193,147,0.28)" />
                    <stop offset="50%" stopColor="rgba(255,255,255,0.12)" />
                    <stop offset="100%" stopColor="rgba(214,193,147,0.22)" />
                  </linearGradient>
                  <radialGradient id="myoEyeGlow" cx="55%" cy="50%" r="55%">
                    <stop offset="0%" stopColor="rgba(255,255,255,0.06)" />
                    <stop offset="100%" stopColor="rgba(255,255,255,0.01)" />
                  </radialGradient>
                </defs>

                {/* Incoming parallel light rays */}
                <line x1="20" y1="84" x2="122" y2="84" stroke="rgba(255,255,255,0.34)" strokeWidth="1.2" strokeDasharray="4 4" />
                <line x1="20" y1="140" x2="128" y2="140" stroke="rgba(214,193,147,0.85)" strokeWidth="1.5" />
                <line x1="20" y1="196" x2="122" y2="196" stroke="rgba(255,255,255,0.34)" strokeWidth="1.2" strokeDasharray="4 4" />

                {/* Concave Myopia Lens */}
                <path
                  d="M 116,52 Q 134,140 116,228 L 142,228 Q 128,140 142,52 Z"
                  fill="url(#myoLensGrad)"
                  stroke={isMyoRelax ? '#d6c193' : 'rgba(255,255,255,0.45)'}
                  strokeWidth="1.5"
                />
                <text
                  x="129"
                  y="36"
                  textAnchor="middle"
                  fontSize="10"
                  letterSpacing="0.16em"
                  fill={isMyoRelax ? '#d6c193' : 'rgba(255,255,255,0.68)'}
                >
                  {isMyoRelax ? '+ PAHD DESIGN' : t('VERRE CLASSIQUE', 'STANDARD LENS')}
                </text>

                {/* Eyeball contour */}
                <ellipse
                  cx="348"
                  cy="140"
                  rx="118"
                  ry="98"
                  fill="url(#myoEyeGlow)"
                  stroke="rgba(255,255,255,0.22)"
                  strokeWidth="1.4"
                />
                {/* Cornea bulge */}
                <path
                  d="M 240,94 Q 214,140 240,186"
                  fill="none"
                  stroke="rgba(255,255,255,0.42)"
                  strokeWidth="1.5"
                />
                {/* Retina inner arc */}
                <path
                  d="M 382,48 A 110,92 0 0,1 382,232"
                  fill="none"
                  stroke="rgba(255,255,255,0.65)"
                  strokeWidth="2.2"
                />
                <text
                  x="412"
                  y="36"
                  textAnchor="middle"
                  fontSize="10"
                  letterSpacing="0.16em"
                  fill="rgba(255,255,255,0.62)"
                >
                  {t('RÉTINE', 'RETINA')}
                </text>

                {/* Central ray focusing crisply on the fovea (both modes) */}
                <line x1="132" y1="140" x2="464" y2="140" stroke="#d6c193" strokeWidth="1.6" />
                <circle cx="464" cy="140" r="4.5" fill="#d6c193" />

                {/* Peripheral rays: hug retina in MyoRelax, overshoot behind retina in Classic */}
                <line
                  className="mind-svg-morph"
                  x1="132"
                  y1="84"
                  x2={isMyoRelax ? 428 : 494}
                  y2={isMyoRelax ? 92 : 96}
                  stroke={isMyoRelax ? 'rgba(214,193,147,0.82)' : 'rgba(235,148,120,0.85)'}
                  strokeWidth="1.4"
                />
                <line
                  className="mind-svg-morph"
                  x1="132"
                  y1="196"
                  x2={isMyoRelax ? 428 : 494}
                  y2={isMyoRelax ? 188 : 184}
                  stroke={isMyoRelax ? 'rgba(214,193,147,0.82)' : 'rgba(235,148,120,0.85)'}
                  strokeWidth="1.4"
                />

                {/* Focal Image Plane Curve */}
                <path
                  className="mind-svg-morph"
                  d={
                    isMyoRelax
                      ? 'M 412,72 Q 468,140 412,208'
                      : 'M 476,72 Q 518,140 476,208'
                  }
                  fill="none"
                  stroke={isMyoRelax ? '#d6c193' : '#eb9478'}
                  strokeWidth="2.4"
                  strokeDasharray={isMyoRelax ? 'none' : '5 4'}
                />

                {/* Status pill inside SVG */}
                <text
                  x="348"
                  y="264"
                  textAnchor="middle"
                  fontSize="11"
                  letterSpacing="0.06em"
                  fill={isMyoRelax ? '#d6c193' : '#eb9478'}
                >
                  {isMyoRelax
                    ? t('Image périphérique guidée sur la rétine — croissance de l’œil freinée', 'Peripheral image follows the retina — axial elongation inhibited')
                    : t('Défocus hypermétropique derrière la rétine — l’œil tend à s’allonger', 'Hyperopic peripheral defocus behind retina — eye tends to elongate')}
                </text>
              </svg>

              <p className="myo-pahd-footnote">
                *+ PAHD Design : Positive Peripheric Asymetric Horizontal Defocalisation.
              </p>
            </div>

            {/* Right: Clinical Comparison Cards */}
            <div className="mind-tech-col">
              <div className="mind-tech-cards">
                <div className={`mind-tech-card ${!isMyoRelax ? 'is-highlighted' : ''}`}>
                  <div className="mind-tech-card-head">
                    <span className="mind-tech-num">01</span>
                    <span className="mind-tech-tag">
                      {t('Référence standard', 'Standard baseline')}
                    </span>
                  </div>
                  <div className="mind-tech-card-body">
                    <h3 className="mind-tech-name">
                      {t('Avec un verre classique', 'With a standard lens')}
                    </h3>
                    <p className="mind-tech-text">
                      {t(
                        'L’image périphérique se focalise en arrière de la rétine (défocus hypermétropique périphérique asymétrique) : l’œil a tendance à s’allonger, augmentant ainsi la myopie.',
                        'Peripheral images focus behind the retina (asymmetric peripheral hyperopic defocus): the eye tends to elongate, causing myopia to progress faster.'
                      )}
                    </p>
                  </div>
                </div>

                <div className={`mind-tech-card ${isMyoRelax ? 'is-highlighted' : ''}`}>
                  <div className="mind-tech-card-head">
                    <span className="mind-tech-num">02</span>
                    <span className="mind-tech-tag">
                      {t('Technologie brevetée', 'Patented technology')}
                    </span>
                  </div>
                  <div className="mind-tech-card-body">
                    <h3 className="mind-tech-name">
                      {t('Avec Ophtalmic MyoRelax', 'With Ophtalmic MyoRelax')}
                    </h3>
                    <p className="mind-tech-text">
                      {t(
                        'La géométrie brevetée + PAHD Design permet à l’image de suivre le contour de la rétine. Selon les études actuelles, l’aberration positive induite inhibe la croissance axiale de l’œil : la myopie progresse moins vite.',
                        'The patented + PAHD Design geometry guides peripheral images along the contour of the retina. According to clinical studies, the induced positive aberration inhibits axial eye growth so myopia progresses more slowly.'
                      )}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── BAND 2: 5-YEAR HELMHOLTZ CLINICAL STUDY RESULTS (WHITE) ───────── */}
      <section
        className="section-white myo-study-section"
        data-header-theme="light"
        aria-labelledby="myo-study-heading"
      >
        <div className="shell">
          <div className="myo-study-head">
            <div>
              <p className="eyebrow eyebrow--light" style={{ marginBottom: '0.9rem' }}>
                <span className="eyebrow-rule" />
                {t('Preuve clinique · Étude sur 5 années', 'Clinical proof · 5-year study')}
              </p>
              <h2 id="myo-study-heading" className="cartier-serif-editorial mind-study-title">
                {t(
                  <>
                    Une efficacité prouvée <em>après 2 ans de port.</em>
                  </>,
                  <>
                    Clinically proven efficacy <em>after 2 years of wear.</em>
                  </>
                )}
              </h2>
            </div>

            <p className="mind-config-sub">
              {t(
                'Résultats issus d’une étude clinique longitudinale menée pendant 5 ans auprès d’enfants de 7 à 14 ans (58 enfants suivis après 2 ans vs 54 enfants du groupe contrôle).',
                'Results from a 5-year longitudinal clinical study conducted on children aged 7 to 14 (58 children monitored after 2 years vs. 54 in the control group).'
              )}
            </p>
          </div>

          <div className="myo-kpi-grid">
            {CLINICAL_KPIS.map((kpi, idx) => (
              <div key={idx} className="myo-kpi-card">
                <span className="myo-kpi-val">{t(kpi.valueFr, kpi.valueEn)}</span>
                <h3 className="myo-kpi-title">{t(kpi.titleFr, kpi.titleEn)}</h3>
                <p className="myo-kpi-desc">{t(kpi.descFr, kpi.descEn)}</p>
              </div>
            ))}
          </div>

          <p className="mind-study-footnote">
            {t(
              'Étude portant sur 58 enfants restants après 2 ans et 54 du groupe contrôle de 7 à 14 ans. Étude effectuée de 2012 à 2018 à l’Helmholtz National Medical Research Center for Eye Diseases, par Elena Tarutta, ambassadrice à l’International Myopia Institute.',
              'Study conducted on 58 remaining children after 2 years and 54 in the control group aged 7 to 14. Conducted from 2012 to 2018 at the Helmholtz National Medical Research Center for Eye Diseases by Elena Tarutta, Ambassador to the International Myopia Institute.'
            )}
          </p>
        </div>
      </section>

      {/* ── BAND 3: PARENT GUIDE — WARNING SIGNS & 4 DAILY TIPS (IVORY) ───── */}
      <section
        className="section-ivory myo-parents-section"
        data-header-theme="light"
        aria-labelledby="myo-parents-heading"
      >
        <div className="shell">
          <div className="myo-parents-grid">
            {/* Left: 5 Signs of Childhood Myopia */}
            <div className="myo-signs-col">
              <p className="eyebrow eyebrow--light" style={{ marginBottom: '0.9rem' }}>
                <span className="eyebrow-rule" />
                {t('Prévention & dépistage', 'Prevention & early detection')}
              </p>
              <h2 id="myo-parents-heading" className="cartier-serif-editorial mind-config-title" style={{ marginBottom: '1.5rem' }}>
                {t(
                  <>
                    Comment reconnaître si votre enfant <em>est myope ?</em>
                  </>,
                  <>
                    How to recognize if your child <em>is myopic?</em>
                  </>
                )}
              </h2>

              <ul className="myo-signs-list">
                {WARNING_SIGNS.map((sign, idx) => (
                  <li key={idx} className="myo-sign-row">
                    <span className="myo-sign-num">{String(idx + 1).padStart(2, '0')}</span>
                    <span className="myo-sign-text">{t(sign.fr, sign.en)}</span>
                  </li>
                ))}
              </ul>

              <div className="myo-alert-callout">
                <strong>
                  {t(
                    'La myopie progresse le plus rapidement entre 6 et 15 ans*.',
                    'Myopia progresses fastest between ages 6 and 15*.'
                  )}
                </strong>
                <p>
                  {t(
                    'Si votre enfant présente ces signes, faites contrôler sa vue rapidement : freiner la progression myopique dès 6 ans aide à prévenir les risques oculaires liés à la forte myopie à l’âge adulte.',
                    'If your child shows any of these signs, schedule an eye exam promptly: slowing myopia progression from age 6 helps reduce the risk of high-myopia ocular complications in adulthood.'
                  )}
                </p>
              </div>
            </div>

            {/* Right: 4 Daily Care Tips */}
            <div className="myo-tips-col">
              <p className="eyebrow eyebrow--light" style={{ marginBottom: '0.9rem' }}>
                <span className="eyebrow-rule" />
                {t('Accompagnement au quotidien', 'Everyday care guidance')}
              </p>
              <h3 className="cartier-serif-editorial myo-tips-title">
                {t(
                  <>
                    Nos conseils pour prendre soin <em>de sa vue.</em>
                  </>,
                  <>
                    Our tips to protect <em>your child’s vision.</em>
                  </>
                )}
              </h3>

              <div className="myo-tips-grid">
                {PARENT_TIPS.map((tip) => (
                  <div key={tip.num} className="myo-tip-card">
                    <span className="myo-tip-num">{tip.num}</span>
                    <h4 className="myo-tip-heading">{t(tip.titleFr, tip.titleEn)}</h4>
                    <p className="myo-tip-desc">{t(tip.descFr, tip.descEn)}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="mind-ce-notice">
            <p style={{ margin: '0 0 0.45rem' }}>
              {t(
                'Les verres Ophtalmic MyoRelax sont des dispositifs médicaux de classe I qui portent le marquage CE et qui sont destinés à corriger la myopie. Dispositifs remboursables partiellement par les organismes d’assurance maladie lorsqu’ils sont délivrés suite à une prescription médicale valide. Consultez les instructions disponibles dans notre catalogue électronique. Fabricant : Ophtalmic Compagnie.',
                'Ophtalmic MyoRelax lenses are Class I CE-marked medical devices intended to correct myopia. Partially reimbursable by health insurance plans when dispensed under a valid medical prescription. Refer to our electronic catalog for full instructions. Manufacturer: Ophtalmic Compagnie.'
              )}
            </p>
            <p style={{ margin: 0, fontStyle: 'italic' }}>
              * D. Tricard, S. Marillet, P. Ingrand, M. A. Bullimore, R. R. A. Bourne, and N. Leveziel, “Progression of myopia in children and teenagers: A nationwide longitudinal study,” Br. J. Ophthalmol., 2021.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
