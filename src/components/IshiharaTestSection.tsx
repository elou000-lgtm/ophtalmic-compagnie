import { useMemo, useState } from 'react';
import { useLocale } from '../i18n/LocaleContext';

interface IshiharaTestSectionProps {
  onNavigateTo?: (selector: string) => void;
}

type PlateKind = 'control' | 'transform' | 'vanish' | 'hidden' | 'diagnostic';

interface IshiharaPlate {
  num: number;
  image: string;
  kind: PlateKind;
  normal: string; // 'NONE' for nothing
  rg?: string; // Red-Green deficiency expected answer
  protan?: string; // Protanomal (red deficiency)
  deutan?: string; // Deutéranomal (green deficiency)
  options: string[]; // Deterministic choices (excluding 'NONE', which is rendered cleanly as its own button)
}

const ALL_PLATES: IshiharaPlate[] = [
  { num: 1, image: '/images/ishihara/plate-01.webp', kind: 'control', normal: '12', options: ['12', '17', '21', '72'] },
  { num: 2, image: '/images/ishihara/plate-02.webp', kind: 'transform', normal: '8', rg: '3', options: ['3', '8', '5', '6'] },
  { num: 3, image: '/images/ishihara/plate-03.webp', kind: 'transform', normal: '6', rg: '5', options: ['5', '6', '8', '9'] },
  { num: 4, image: '/images/ishihara/plate-04.webp', kind: 'transform', normal: '29', rg: '70', options: ['29', '70', '20', '79'] },
  { num: 5, image: '/images/ishihara/plate-05.webp', kind: 'transform', normal: '57', rg: '35', options: ['35', '57', '37', '55'] },
  { num: 6, image: '/images/ishihara/plate-06.webp', kind: 'transform', normal: '5', rg: '2', options: ['2', '5', '3', '8'] },
  { num: 7, image: '/images/ishihara/plate-07.webp', kind: 'transform', normal: '3', rg: '5', options: ['3', '5', '8', '2'] },
  { num: 8, image: '/images/ishihara/plate-08.webp', kind: 'transform', normal: '15', rg: '17', options: ['15', '17', '12', '75'] },
  { num: 9, image: '/images/ishihara/plate-09.webp', kind: 'transform', normal: '74', rg: '21', options: ['21', '74', '71', '24'] },
  { num: 10, image: '/images/ishihara/plate-10.webp', kind: 'vanish', normal: '2', rg: 'NONE', options: ['2', '5', '7', '8'] },
  { num: 11, image: '/images/ishihara/plate-11.webp', kind: 'vanish', normal: '6', rg: 'NONE', options: ['6', '8', '9', '3'] },
  { num: 12, image: '/images/ishihara/plate-12.webp', kind: 'vanish', normal: '97', rg: 'NONE', options: ['97', '87', '79', '47'] },
  { num: 13, image: '/images/ishihara/plate-13.webp', kind: 'vanish', normal: '45', rg: 'NONE', options: ['45', '42', '15', '75'] },
  { num: 14, image: '/images/ishihara/plate-14.webp', kind: 'vanish', normal: '5', rg: 'NONE', options: ['5', '6', '3', '8'] },
  { num: 15, image: '/images/ishihara/plate-15.webp', kind: 'vanish', normal: '7', rg: 'NONE', options: ['7', '1', '4', '9'] },
  { num: 16, image: '/images/ishihara/plate-16.webp', kind: 'vanish', normal: '16', rg: 'NONE', options: ['16', '18', '76', '10'] },
  { num: 17, image: '/images/ishihara/plate-17.webp', kind: 'vanish', normal: '73', rg: 'NONE', options: ['73', '78', '23', '13'] },
  { num: 18, image: '/images/ishihara/plate-18.webp', kind: 'hidden', normal: 'NONE', rg: '5', options: ['5', '2', '8', '3'] },
  { num: 19, image: '/images/ishihara/plate-19.webp', kind: 'hidden', normal: 'NONE', rg: '2', options: ['2', '5', '7', '9'] },
  { num: 20, image: '/images/ishihara/plate-20.webp', kind: 'hidden', normal: 'NONE', rg: '45', options: ['45', '42', '75', '15'] },
  { num: 21, image: '/images/ishihara/plate-21.webp', kind: 'hidden', normal: 'NONE', rg: '73', options: ['73', '78', '23', '37'] },
  { num: 22, image: '/images/ishihara/plate-22.webp', kind: 'diagnostic', normal: '26', protan: '6', deutan: '2', options: ['26', '6', '2', '28'] },
  { num: 23, image: '/images/ishihara/plate-23.webp', kind: 'diagnostic', normal: '42', protan: '2', deutan: '4', options: ['42', '2', '4', '47'] },
  { num: 24, image: '/images/ishihara/plate-24.webp', kind: 'diagnostic', normal: '35', protan: '5', deutan: '3', options: ['35', '5', '3', '85'] },
  { num: 25, image: '/images/ishihara/plate-25.webp', kind: 'diagnostic', normal: '96', protan: '6', deutan: '9', options: ['96', '6', '9', '86'] },
];

const EXPRESS_PLATE_NUMS = new Set([1, 2, 4, 5, 8, 9, 10, 13, 18, 22, 23, 25]);

export function IshiharaTestSection({ onNavigateTo }: IshiharaTestSectionProps) {
  const { t } = useLocale();
  const [mode, setMode] = useState<'express' | 'full'>('express');
  const [stage, setStage] = useState<'intro' | 'quiz' | 'result'>('intro');
  const [stepIdx, setStepIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [showDetails, setShowDetails] = useState(false);

  const plates = useMemo(
    () => (mode === 'express' ? ALL_PLATES.filter((p) => EXPRESS_PLATE_NUMS.has(p.num)) : ALL_PLATES),
    [mode]
  );

  const currentPlate = plates[stepIdx];

  const startTest = (selectedMode: 'express' | 'full') => {
    setMode(selectedMode);
    setAnswers({});
    setStepIdx(0);
    setShowDetails(false);
    setStage('quiz');
  };

  const handleSelect = (val: string) => {
    if (!currentPlate) return;
    const nextAnswers = { ...answers, [currentPlate.num]: val };
    setAnswers(nextAnswers);
    if (stepIdx + 1 < plates.length) {
      setStepIdx(stepIdx + 1);
    } else {
      setStage('result');
    }
  };

  const analysis = useMemo(() => {
    let normalCount = 0;
    let rgSignals = 0;
    let protanSignals = 0;
    let deutanSignals = 0;
    let evalTotal = 0;

    for (const p of plates) {
      const ans = answers[p.num];
      if (!ans) continue;
      if (p.kind === 'control') continue;
      evalTotal++;
      if (ans === p.normal) {
        normalCount++;
      } else {
        if (p.kind === 'diagnostic') {
          if (ans === p.protan) {
            protanSignals++;
            rgSignals++;
          } else if (ans === p.deutan) {
            deutanSignals++;
            rgSignals++;
          } else {
            rgSignals++;
          }
        } else if (p.rg && ans === p.rg) {
          rgSignals++;
        } else {
          rgSignals++;
        }
      }
    }

    const scorePct = evalTotal > 0 ? Math.round((normalCount / evalTotal) * 100) : 100;
    let profile: 'normal' | 'protan' | 'deutan' | 'rg' = 'normal';
    if (scorePct < 82) {
      if (protanSignals > deutanSignals && protanSignals >= 1) {
        profile = 'protan';
      } else if (deutanSignals > protanSignals && deutanSignals >= 1) {
        profile = 'deutan';
      } else {
        profile = 'rg';
      }
    }

    return { normalCount, evalTotal, scorePct, rgSignals, protanSignals, deutanSignals, profile };
  }, [plates, answers]);

  const formatAnswer = (val: string | undefined) => {
    if (!val) return '—';
    if (val === 'NONE') return t('Rien vu', 'Nothing seen');
    return val;
  };

  return (
    <section
      id="test-ishihara"
      className="section-ivory osve-section ishi-section"
      data-header-theme="light"
      aria-labelledby="ishi-heading"
    >
      <div className="shell">
        <div className="ishi-shell-card">
          {/* ── INTRO STAGE ── */}
          {stage === 'intro' && (
            <div className="ishi-intro">
              <div className="ishi-intro-copy">
                <p className="eyebrow eyebrow--light">
                  <span className="eyebrow-rule" />
                  {t('Test interactif officiel · Ophtalmic Colorsee®', 'Official interactive test · Ophtalmic Colorsee®')}
                </p>
                <h2 id="ishi-heading" className="cartier-serif-editorial ishi-title">
                  {t(
                    <>
                      Passez le test d’Ishihara <em>en ligne.</em>
                    </>,
                    <>
                      Take the Ishihara test <em>online.</em>
                    </>
                  )}
                </h2>
                <p className="ishi-lead">
                  {t(
                    'Détectez une éventuelle déficience de la vision des couleurs (protanomalie ou deutéranomalie) grâce aux planches officielles d’Ishihara et identifiez les teintes Ophtalmic Colorsee® les plus adaptées à votre profil.',
                    'Screen for red-green color vision deficiency (protanomaly or deuteranomaly) using the official Ishihara plates and discover the Ophtalmic Colorsee® tints suited to your profile.'
                  )}
                </p>

                <div className="ishi-mode-grid">
                  <button
                    type="button"
                    className="ishi-mode-card ishi-mode-card--primary"
                    onClick={() => startTest('express')}
                  >
                    <span className="ishi-mode-badge">{t('Recommandé · ~1 min', 'Recommended · ~1 min')}</span>
                    <strong>{t('Test rapide (12 planches)', 'Express test (12 plates)')}</strong>
                    <span>
                      {t(
                        'Sélection clinique couvrant le dépistage rouge-vert et la distinction protanomal / deutéranomal.',
                        'Clinical selection covering red-green screening and protanomalous / deuteranomalous distinction.'
                      )}
                    </span>
                    <span className="ishi-mode-cta">{t('Démarrer le test rapide →', 'Start express test →')}</span>
                  </button>

                  <button
                    type="button"
                    className="ishi-mode-card"
                    onClick={() => startTest('full')}
                  >
                    <span className="ishi-mode-badge">{t('Complet · ~2 min', 'Complete · ~2 min')}</span>
                    <strong>{t('Test intégral (25 planches)', 'Full test (25 plates)')}</strong>
                    <span>
                      {t(
                        'L’ensemble des 25 planches numériques officielles du livret Ophtalmic Colorsee®.',
                        'All 25 official numeric plates from the Ophtalmic Colorsee® screening booklet.'
                      )}
                    </span>
                    <span className="ishi-mode-cta">{t('Démarrer le test intégral →', 'Start full test →')}</span>
                  </button>
                </div>

                <p className="ishi-disclaimer">
                  {t(
                    'Conseil : réglez la luminosité de votre écran normalement et désactivez temporairement les filtres « mode nuit / True Tone ». Ce test est indicatif et ne remplace pas un examen chez votre ophtalmologiste ou opticien.',
                    'Tip: use normal screen brightness and temporarily disable Night Shift / warm-tint filters. This test is indicative and does not replace an examination by an ophthalmologist or optician.'
                  )}
                </p>
              </div>

              <div className="ishi-intro-preview" aria-hidden="true">
                <img src="/images/ishihara/ishihara-preview.gif" alt="" loading="lazy" decoding="async" />
              </div>
            </div>
          )}

          {/* ── QUIZ STAGE ── */}
          {stage === 'quiz' && currentPlate && (
            <div className="ishi-quiz">
              <div className="ishi-quiz-top">
                <div className="ishi-progress-meta">
                  <span className="eyebrow eyebrow--light">
                    {t(`Planche ${stepIdx + 1} sur ${plates.length}`, `Plate ${stepIdx + 1} of ${plates.length}`)}
                    {' · '}
                    {t(`N° ${currentPlate.num}`, `#${currentPlate.num}`)}
                  </span>
                  <button
                    type="button"
                    className="ishi-link-btn"
                    onClick={() => setStage('intro')}
                  >
                    {t('Quitter le test', 'Exit test')}
                  </button>
                </div>
                <div className="ishi-progress-track" aria-hidden="true">
                  <span
                    className="ishi-progress-fill"
                    style={{ width: `${((stepIdx + 1) / plates.length) * 100}%` }}
                  />
                </div>
              </div>

              <div className="ishi-quiz-body">
                <div className="ishi-plate-stage">
                  <img
                    key={currentPlate.num}
                    src={currentPlate.image}
                    alt={t(`Planche Ishihara numéro ${currentPlate.num}`, `Ishihara plate number ${currentPlate.num}`)}
                    className="ishi-plate-img"
                  />
                </div>

                <div className="ishi-quiz-controls">
                  <h3 className="ishi-question">
                    {t('Quel chiffre distinguez-vous dans ce cercle ?', 'Which number do you see inside the circle?')}
                  </h3>
                  <p className="ishi-hint">
                    {t('Répondez spontanément en moins de 3 secondes.', 'Answer spontaneously within 3 seconds.')}
                  </p>

                  <div className="ishi-options-grid">
                    {currentPlate.options.map((opt) => (
                      <button
                        key={opt}
                        type="button"
                        className={`ishi-opt-btn ${answers[currentPlate.num] === opt ? 'is-selected' : ''}`}
                        onClick={() => handleSelect(opt)}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>

                  <button
                    type="button"
                    className={`ishi-none-btn ${answers[currentPlate.num] === 'NONE' ? 'is-selected' : ''}`}
                    onClick={() => handleSelect('NONE')}
                  >
                    {t('Je ne distingue aucun chiffre', 'I do not see any number')}
                  </button>

                  {stepIdx > 0 && (
                    <button
                      type="button"
                      className="ishi-back-btn"
                      onClick={() => setStepIdx(stepIdx - 1)}
                    >
                      ← {t('Planche précédente', 'Previous plate')}
                    </button>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* ── RESULT STAGE ── */}
          {stage === 'result' && (
            <div className="ishi-result">
              <div className="ishi-result-head">
                <div>
                  <p className="eyebrow eyebrow--light">
                    <span className="eyebrow-rule" />
                    {t('Résultat indicatif · Test d’Ishihara', 'Indicative result · Ishihara Test')}
                  </p>
                  <h3 className="cartier-serif-editorial ishi-result-title">
                    {analysis.profile === 'normal' &&
                      t(
                        <>
                          Vision des couleurs <em>normale.</em>
                        </>,
                        <>
                          Normal color <em>vision.</em>
                        </>
                      )}
                    {analysis.profile === 'protan' &&
                      t(
                        <>
                          Suspicion de déficience rouge <em>(Protanomalie).</em>
                        </>,
                        <>
                          Possible red deficiency <em>(Protanomaly).</em>
                        </>
                      )}
                    {analysis.profile === 'deutan' &&
                      t(
                        <>
                          Suspicion de déficience verte <em>(Deutéranomalie).</em>
                        </>,
                        <>
                          Possible green deficiency <em>(Deuteranomaly).</em>
                        </>
                      )}
                    {analysis.profile === 'rg' &&
                      t(
                        <>
                          Suspicion de déficience <em>rouge-vert.</em>
                        </>,
                        <>
                          Possible red-green <em>deficiency.</em>
                        </>
                      )}
                  </h3>
                </div>

                <div className="ishi-score-pill">
                  <span className="ishi-score-val">{analysis.normalCount} / {analysis.evalTotal}</span>
                  <span className="ishi-score-lbl">{t('Réponses vision normale', 'Normal-vision matches')}</span>
                </div>
              </div>

              <p className="ishi-result-copy">
                {analysis.profile === 'normal' &&
                  t(
                    'Vos réponses correspondent à une perception normale des couleurs sur les planches évaluées. Si vous ressentez malgré tout une gêne sur certaines teintes au quotidien, n’hésitez pas à demander un contrôle complet chez un opticien partenaire.',
                    'Your responses match normal color perception across the evaluated plates. If you still experience difficulty distinguishing certain shades, consult a partner optician for a full assessment.'
                  )}
                {analysis.profile === 'protan' &&
                  t(
                    'Vos réponses suggèrent une sensibilité réduite dans le spectre rouge (profil protanomal). Les verres Ophtalmic Colorsee® Mauve (intérieur) et Colorsee® Mauve Flash Silver (extérieur) sont spécifiquement conçus pour ce profil.',
                    'Your responses suggest reduced red-spectrum sensitivity (protanomalous profile). Ophtalmic Colorsee® Mauve (indoor) and Colorsee® Mauve Flash Silver (outdoor) lenses are specifically engineered for this profile.'
                  )}
                {analysis.profile === 'deutan' &&
                  t(
                    'Vos réponses suggèrent une sensibilité réduite dans le spectre vert (profil deutéranomal). Les verres Ophtalmic Colorsee® Rose (intérieur) et Colorsee® Rose Flash Silver (extérieur) sont spécifiquement conçus pour ce profil.',
                    'Your responses suggest reduced green-spectrum sensitivity (deuteranomalous profile). Ophtalmic Colorsee® Rose (indoor) and Colorsee® Rose Flash Silver (outdoor) lenses are specifically engineered for this profile.'
                  )}
                {analysis.profile === 'rg' &&
                  t(
                    'Vos réponses évoquent une déficience de la vision des couleurs dans l’axe rouge-vert. Un essai en magasin avec le coffret Ophtalmic Colorsee® permettra à votre opticien de déterminer avec précision la teinte optimale (Mauve ou Rose).',
                    'Your responses suggest a red-green color vision deficiency. An in-store trial with the Ophtalmic Colorsee® kit will allow your optician to pinpoint the optimal tint (Mauve or Rose).'
                  )}
              </p>

              {/* Recommended Colorsee Tints Box */}
              {analysis.profile !== 'normal' && (
                <div className="ishi-reco-grid">
                  {(analysis.profile === 'protan' || analysis.profile === 'rg') && (
                    <div className="ishi-reco-card ishi-reco-card--mauve">
                      <span className="ishi-reco-eyebrow">{t('Protanomal · Déficience rouge', 'Protanomalous · Red deficiency')}</span>
                      <strong>COLORSEE MAUVE</strong>
                      <span>{t('Intérieur : Colorsee Mauve · Extérieur : Colorsee Mauve Flash Silver', 'Indoor: Colorsee Mauve · Outdoor: Colorsee Mauve Flash Silver')}</span>
                    </div>
                  )}
                  {(analysis.profile === 'deutan' || analysis.profile === 'rg') && (
                    <div className="ishi-reco-card ishi-reco-card--rose">
                      <span className="ishi-reco-eyebrow">{t('Deutéranomal · Déficience verte', 'Deuteranomalous · Green deficiency')}</span>
                      <strong>COLORSEE ROSE</strong>
                      <span>{t('Intérieur : Colorsee Rose · Extérieur : Colorsee Rose Flash Silver', 'Indoor: Colorsee Rose · Outdoor: Colorsee Rose Flash Silver')}</span>
                    </div>
                  )}
                </div>
              )}

              <div className="ishi-result-actions">
                <a
                  href="/opticiens-partenaires"
                  className="cta-luxury cta-luxury--dark"
                  onClick={(e) => {
                    if (onNavigateTo) {
                      e.preventDefault();
                      onNavigateTo('/opticiens-partenaires');
                    }
                  }}
                >
                  <span>{t('Trouver un opticien partenaire Colorsee®', 'Find a Colorsee® partner optician')}</span>
                  <span className="cta-arrow" aria-hidden="true">→</span>
                </a>
                <button
                  type="button"
                  className="ishi-secondary-btn"
                  onClick={() => startTest(mode)}
                >
                  {t('Refaire le test', 'Retake test')}
                </button>
                <button
                  type="button"
                  className="ishi-link-btn"
                  onClick={() => setShowDetails((v) => !v)}
                >
                  {showDetails
                    ? t('Masquer le détail des réponses', 'Hide answer breakdown')
                    : t('Voir le détail planche par planche', 'View plate-by-plate breakdown')}
                </button>
              </div>

              {showDetails && (
                <div className="ishi-review-grid">
                  {plates.map((p) => {
                    const userAns = answers[p.num];
                    const isNormal = userAns === p.normal;
                    return (
                      <div key={p.num} className={`ishi-review-item ${isNormal ? 'is-ok' : 'is-diff'}`}>
                        <img src={p.image} alt={`Planche ${p.num}`} loading="lazy" />
                        <div className="ishi-review-meta">
                          <strong>{t(`Planche ${p.num}`, `Plate ${p.num}`)}</strong>
                          <span>{t('Votre réponse', 'Your answer')} : <b>{formatAnswer(userAns)}</b></span>
                          <span>{t('Vision normale', 'Normal vision')} : <b>{formatAnswer(p.normal)}</b></span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}

              <p className="ishi-disclaimer">
                {t(
                  'Ce test interactif est un outil d’information basé sur les planches d’Ishihara (Test-Ishihara-deroulant-11.2023-V1). Il ne constitue pas un diagnostic médical : seul un ophtalmologiste ou un opticien équipé peut établir un bilan précis.',
                  'This interactive test is an informational screening tool based on the Ishihara plates. It does not constitute a medical diagnosis; consult an ophthalmologist or optician for a formal assessment.'
                )}
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
