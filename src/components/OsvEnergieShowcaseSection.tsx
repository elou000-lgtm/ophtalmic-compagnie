import { useState } from 'react';
import { useLocale } from '../i18n/LocaleContext';

interface OsvEnergieShowcaseSectionProps {
  onOpenVerre: (id: string) => void;
}

interface BoostTier {
  id: string;
  dioptersFr: string;
  dioptersEn: string;
  ageFr: string;
  ageEn: string;
  profileFr: string;
  profileEn: string;
  descFr: string;
  descEn: string;
  reliefPct: number;
}

const BOOST_TIERS: BoostTier[] = [
  {
    id: '050',
    dioptersFr: '+0,50 D',
    dioptersEn: '+0.50 D',
    ageFr: '18 – 35 ans',
    ageEn: 'Ages 18 – 35',
    profileFr: 'Étudiants & jeunes actifs hyperconnectés',
    profileEn: 'Students & hyper-connected young adults',
    descFr:
      'Un soutien accommodatif léger et imperceptible pour accompagner les longues journées sur smartphones, ordinateurs et tablettes, tout en préservant l’aisance en vision de loin.',
    descEn:
      'Subtle, imperceptible accommodative support for long days on smartphones, laptops and tablets, while preserving effortless distance clarity.',
    reliefPct: 72,
  },
  {
    id: '075',
    dioptersFr: '+0,75 D',
    ageFr: '35 – 40 ans',
    dioptersEn: '+0.75 D',
    ageEn: 'Ages 35 – 40',
    profileFr: 'Actifs exposés aux écrans en continu',
    profileEn: 'Professionals with intensive screen time',
    descFr:
      'Soulage la convergence et l’effort soutenu de mise au point en vision rapprochée lorsque les premiers signes de fatigue oculaire apparaissent en fin de journée.',
    descEn:
      'Relieves convergence and sustained near-focus effort when the first signs of end-of-day digital eye fatigue appear.',
    reliefPct: 82,
  },
  {
    id: '100',
    dioptersFr: '+1,00 D',
    dioptersEn: '+1.00 D',
    ageFr: '40 – 45 ans',
    ageEn: 'Ages 40 – 45',
    profileFr: 'Pré-presbytes & travail prolongé en vision de près',
    profileEn: 'Pre-presbyopes & prolonged near-vision work',
    descFr:
      'Apporte une zone d’addition proactif douce sans aberrations perceptibles, offrant une transition naturelle avant le passage au verre progressif.',
    descEn:
      'Delivers a smooth proactive addition zone without perceptible aberrations, offering a natural bridge before transitioning to progressive lenses.',
    reliefPct: 91,
  },
  {
    id: '125',
    dioptersFr: '+1,25 D',
    dioptersEn: '+1.25 D',
    ageFr: '45 – 50 ans',
    ageEn: 'Ages 45 – 50',
    profileFr: 'Soutien maximal pour les premiers besoins en lecture',
    profileEn: 'Maximum relief for early reading needs',
    descFr:
      'Le niveau d’assistance le plus complet de la gamme OSV Énergie 2.0 : facilite la mise au point prolongée sur documents et écrans avec un confort durable.',
    descEn:
      'The highest level of support in the OSV Energie 2.0 range: eases prolonged focusing on documents and screens with lasting comfort.',
    reliefPct: 98,
  },
];

const COATINGS = [
  { id: 'phasium-cc2', name: 'Phasium CC2 (PCC2)', noteFr: 'Antireflet durci haute résistance', noteEn: 'Hard-coated durable AR' },
  { id: 'phasium', name: 'Phasium', noteFr: 'Super-hydrophobe, oléophobe & antistatique', noteEn: 'Super-hydrophobic, oleophobic & antistatic' },
  { id: 'blufence-uv', name: 'Blufence UV', noteFr: 'Filtre sélectif lumière bleue & UV face interne', noteEn: 'Selective blue-light & back-surface UV filter' },
  { id: 'seaclear', name: 'Seaclear', noteFr: 'Transparence 99,4 % ultra-discrète', noteEn: '99.4% ultra-discreet clarity' },
];

export function OsvEnergieShowcaseSection({ onOpenVerre }: OsvEnergieShowcaseSectionProps) {
  const { t } = useLocale();
  const [activeId, setActiveId] = useState<string>('050');
  const activeTier = BOOST_TIERS.find((b) => b.id === activeId) ?? BOOST_TIERS[0];

  return (
    <>
      {/* ── SECTION 1: LE CONSTAT & LES 4 SUPPORTS D'ACCOMMODATION ────────── */}
      <section
        className="section-dark osve-section"
        data-header-theme="dark"
        aria-labelledby="osve-solution-heading"
      >
        <div className="shell">
          <div className="osve-ref-banner">
            <img
              src="/images/osv-energie/osv-banner.webp"
              alt={t(
                'Ophtalmic OSV Énergie 2.0 — Verre unifocal proactif contre la fatigue, une vue connectée moins fatiguée',
                'Ophtalmic OSV Energie 2.0 — Proactive anti-fatigue single-vision lens for connected vision'
              )}
              loading="lazy"
              decoding="async"
            />
          </div>

          <div className="osve-head">
            <div>
              <p className="eyebrow">
                <span className="eyebrow-rule" />
                {t('Le constat · Verre unifocal proactif', 'The challenge · Proactive single-vision lens')}
              </p>
              <h2 id="osve-solution-heading" className="cartier-serif-editorial osve-title">
                {t(
                  <>
                    Une vue connectée, <em>moins fatiguée.</em>
                  </>,
                  <>
                    Connected vision, <em>with less fatigue.</em>
                  </>
                )}
              </h2>
              <div className="osve-constat-list" style={{ marginTop: '1.35rem' }}>
                <p className="osve-constat-item">
                  {t(
                    'Nous vivons dans une société tertiaire et électronique où l’usage quotidien des smartphones, tablettes et écrans sollicite nos yeux en permanence.',
                    'In an increasingly digital society, daily use of smartphones, tablets and screens places continuous demands on our eyes.'
                  )}
                </p>
                <p className="osve-constat-item">
                  {t(
                    'Soumis à un effort d’accommodation constant, l’œil se fatigue : OSV Énergie 2.0® apporte une réponse optique et physiologique pour travailler plus longtemps et plus confortablement.',
                    'Under constant accommodative effort, visual fatigue sets in: OSV Energie 2.0® delivers an optical and physiological solution to work longer and more comfortably.'
                  )}
                </p>
              </div>
            </div>
            <div className="osve-fatigue-media">
              <img
                src="/images/osv-energie/osv-fatigue.webp"
                alt={t(
                  'Fatigue visuelle liée au travail prolongé sur écran',
                  'Visual fatigue caused by prolonged screen work'
                )}
                loading="lazy"
                decoding="async"
              />
            </div>
          </div>

          <div className="osve-boost-grid">
            {/* Left: Interactive 4 Accommodation Supports */}
            <div className="osve-boost-panel">
              <div className="osve-panel-head">
                <span className="osve-panel-eyebrow">
                  {t('4 supports d’accommodation au choix', '4 accommodative support levels')}
                </span>
                <span className="osve-panel-badge">18 – 50 {t('ans', 'yrs')}</span>
              </div>

              <div className="osve-tier-tabs" role="tablist" aria-label={t('Choisir un support d’accommodation', 'Select an accommodative support')}>
                {BOOST_TIERS.map((tier) => (
                  <button
                    key={tier.id}
                    type="button"
                    role="tab"
                    aria-selected={activeId === tier.id}
                    className={`osve-tier-tab ${activeId === tier.id ? 'is-active' : ''}`}
                    onClick={() => setActiveId(tier.id)}
                  >
                    <span className="osve-tier-diopter">{t(tier.dioptersFr, tier.dioptersEn)}</span>
                    <span className="osve-tier-age">{t(tier.ageFr, tier.ageEn)}</span>
                  </button>
                ))}
              </div>

              <div className="osve-tier-detail">
                <div className="osve-tier-detail-top">
                  <div>
                    <p className="osve-tier-profile">{t(activeTier.profileFr, activeTier.profileEn)}</p>
                    <h3 className="osve-tier-heading">
                      {t(`Soutien ${activeTier.dioptersFr}`, `${activeTier.dioptersEn} support`)} · {t(activeTier.ageFr, activeTier.ageEn)}
                    </h3>
                  </div>
                </div>
                <div className="osve-relief-bar" aria-hidden="true">
                  <span className="osve-relief-fill" style={{ width: `${activeTier.reliefPct}%` }} />
                </div>
                <p className="osve-tier-desc">{t(activeTier.descFr, activeTier.descEn)}</p>
              </div>
            </div>

            {/* Right: Surfaçage Haute Résolution + Personnalisation Monture */}
            <div className="osve-tech-stack">
              <article className="osve-tech-card">
                <span className="osve-panel-eyebrow">
                  {t('Surfaçage Haute Résolution', 'High-Resolution Surfacing')}
                </span>
                <div className="osve-surfacage-media">
                  <img
                    src="/images/osv-energie/osv-surfacage.webp"
                    alt={t('Surfaçage Haute Résolution Ophtalmic OSV Énergie 2.0', 'Ophtalmic OSV Energie 2.0 High-Resolution Surfacing')}
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <h3 className="osve-tech-title">
                  {t('Surface atorique & contraste accentué', 'Atoric surface & enhanced contrast')}
                </h3>
                <ul className="osve-tech-list">
                  <li>{t('La surface atorique Haute Résolution réduit les aberrations latérales', 'High-Resolution atoric surface minimizes lateral aberrations')}</li>
                  <li>{t('La vision reste nette dans toutes les directions du regard', 'Crisp vision across every gaze direction')}</li>
                  <li>{t('L’amélioration de l’acuité et du contraste allège le travail de mise au point', 'Enhanced acuity and contrast reduce focusing effort')}</li>
                  <li>{t('Design proactif offrant une zone d’addition sans aberrations perceptibles', 'Proactive design delivering an addition zone with no perceptible aberrations')}</li>
                </ul>
              </article>

              <article className="osve-tech-card osve-tech-card--accent">
                <span className="osve-panel-eyebrow">
                  {t('Personnalisation monture', 'Frame personalization')}
                </span>
                <h3 className="osve-tech-title">
                  {t('Intégration des données porteur', 'Tailored to real frame geometry')}
                </h3>
                <div className="osve-param-pills">
                  <div className="osve-param-pill">
                    <strong>DVO</strong>
                    <span>{t('Distance verre-œil', 'Vertex distance')}</span>
                  </div>
                  <div className="osve-param-pill">
                    <strong>AP</strong>
                    <span>{t('Angle pantoscopique', 'Pantoscopic tilt')}</span>
                  </div>
                  <div className="osve-param-pill">
                    <strong>{t('Galbe', 'Wrap')}</strong>
                    <span>{t('Courbure monture', 'Frame curvature')}</span>
                  </div>
                </div>
              </article>
            </div>
          </div>
        </div>
      </section>

      {/* ── SECTION 2: BÉNÉFICES PORTEUR / OPTICIEN & CIBLE ────────────────── */}
      <section
        className="section-ivory osve-section"
        data-header-theme="light"
        aria-labelledby="osve-benefits-heading"
      >
        <div className="shell">
          <div className="osve-benefits-head">
            <p className="eyebrow eyebrow--light">
              <span className="eyebrow-rule" />
              {t('Les bénéfices d’OSV Énergie 2.0®', 'Benefits of OSV Energie 2.0®')}
            </p>
            <h2 id="osve-benefits-heading" className="cartier-serif-editorial osve-title osve-title--light">
              {t(
                <>
                  Conçu pour le confort du porteur <em>et l’exigence de l’opticien.</em>
                </>,
                <>
                  Engineered for wearer comfort <em>and optician excellence.</em>
                </>
              )}
            </h2>
          </div>

          <div className="osve-benefits-grid">
            <article className="osve-benefit-card">
              <span className="eyebrow eyebrow--light">{t('Pour le porteur', 'For the wearer')}</span>
              <h3 className="osve-benefit-title">{t('Aisance visuelle au quotidien', 'All-day visual ease')}</h3>
              <ul className="osve-check-list">
                <li>{t('Qualité de vision optimisée', 'Optimized visual quality')}</li>
                <li>{t('Moins de fatigue visuelle', 'Reduced visual fatigue')}</li>
                <li>{t('Confort visuel prolongé sur écran', 'Sustained screen comfort')}</li>
                <li>{t('Possibilité de travailler plus longtemps', 'Ability to work longer comfortably')}</li>
              </ul>
            </article>

            <article className="osve-benefit-card">
              <span className="eyebrow eyebrow--light">{t('Pour l’opticien', 'For the optician')}</span>
              <h3 className="osve-benefit-title">{t('Valeur ajoutée en magasin', 'In-store clinical value')}</h3>
              <ul className="osve-check-list">
                <li>{t('Apporter une solution concrète à la fatigue visuelle', 'Deliver a concrete answer to digital eye strain')}</li>
                <li>{t('Proposer un verre technologiquement avancé', 'Offer a technologically advanced single-vision lens')}</li>
                <li>{t('Affirmer une image qualitative et professionnelle', 'Reinforce a qualitative, expert store image')}</li>
                <li>{t('Satisfaire des porteurs de plus en plus connectés', 'Satisfy increasingly connected wearers')}</li>
              </ul>
            </article>

            <article className="osve-benefit-card osve-benefit-card--dark">
              <span className="eyebrow">{t('Profils recommandés', 'Ideal wearers')}</span>
              <h3 className="osve-benefit-title osve-benefit-title--dark">
                {t('À qui s’adresse OSV Énergie 2.0® ?', 'Who is OSV Energie 2.0® for?')}
              </h3>
              <ul className="osve-check-list osve-check-list--dark">
                <li>{t('Aux porteurs âgés de 18 à 50 ans', 'Wearers aged 18 to 50')}</li>
                <li>{t('Aux personnes travaillant beaucoup sur écran ou soumises à des efforts d’accommodation constants', 'People spending long hours on screens or facing constant accommodative demands')}</li>
                <li>{t('Aux personnes ayant un trouble visuel non ou mal corrigé', 'Wearers with an uncorrected or under-corrected refractive error')}</li>
              </ul>
            </article>
          </div>
        </div>
      </section>

      {/* ── SECTION 3: COZYLENS® + ANTIREFLETS + GARANTIE & NOTICE CE ──────── */}
      <section
        className="section-dark osve-section"
        data-header-theme="dark"
        aria-labelledby="osve-cozy-heading"
      >
        <div className="shell">
          <div className="osve-cozy-banner">
            <div className="osve-cozy-copy">
              <p className="eyebrow">
                <span className="eyebrow-rule" />
                {t('Protection au cœur du matériau · UV & HEV', 'In-mass protection · UV & HEV')}
              </p>
              <h2 id="osve-cozy-heading" className="cartier-serif-editorial osve-cozy-title">
                {t(
                  <>
                    Associez OSV Énergie 2.0® à la version <em>Cozylens®.</em>
                  </>,
                  <>
                    Pair OSV Energie 2.0® with <em>Cozylens®.</em>
                  </>
                )}
              </h2>
              <p className="osve-cozy-desc">
                {t(
                  'Choisissez les verres OSV Énergie 2.0® en version Cozylens® pour une protection renforcée contre la lumière bleue nocive (HEV) et les rayons UV (UVA, UVB, UVC) intégrée directement au cœur du matériau.',
                  'Choose OSV Energie 2.0® in Cozylens® material for enhanced protection against harmful blue light (HEV) and UV rays (UVA, UVB, UVC) built directly into the lens mass.'
                )}
              </p>
              <div className="osve-cozy-media">
                <img
                  src="/images/osv-energie/osv-cozylens.webp"
                  alt={t(
                    'Protection Cozylens contre les UV (UVC, UVB, UVA) et la lumière bleue HEV',
                    'Cozylens protection against UV (UVC, UVB, UVA) and HEV blue light'
                  )}
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <button
                type="button"
                className="cta-luxury"
                onClick={() => onOpenVerre('cozylens')}
              >
                <span>{t('Découvrir Cozylens®', 'Explore Cozylens®')}</span>
                <span className="cta-arrow" aria-hidden="true">→</span>
              </button>
            </div>

            <div className="osve-warranty-box">
              <span className="osve-panel-eyebrow">
                {t('Garantie 2 à 3 ans & Carte porteur', '2 to 3-year warranty & Wearer Card')}
              </span>
              <div className="osve-card-media">
                <img
                  src="/images/osv-energie/osv-carte-porteur.webp"
                  alt={t(
                    'Carte porteur et certificat verres Origine France Garantie Ophtalmic OSV Énergie 2.0',
                    'Ophtalmic OSV Energie 2.0 Origine France Garantie Wearer Card and Lens Certificate'
                  )}
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <p className="osve-warranty-text">
                {t(
                  'Les verres OSV Énergie 2.0® sont systématiquement traités antireflet et garantis 2 à 3 ans. Ils sont livrés avec une Carte porteur digitale (ou physique sur les verres Origine France Garantie) certifiant leur origine et indiquant les paramètres de l’équipement.',
                  'OSV Energie 2.0® lenses are systematically anti-reflective coated with a 2 to 3-year warranty and delivered with a digital Wearer Card (or physical card for Origine France Garantie lenses) certifying their origin and equipment parameters.'
                )}
              </p>
              <div className="osve-coatings-grid">
                {COATINGS.map((c) => (
                  <button
                    key={c.id}
                    type="button"
                    className="osve-coating-pill"
                    onClick={() => onOpenVerre(c.id)}
                  >
                    <strong>{c.name}</strong>
                    <span>{t(c.noteFr, c.noteEn)}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          <p className="mind-ce-notice" style={{ marginTop: '2.25rem' }}>
            {t(
              'Les verres Ophtalmic OSV Énergie 2.0 sont des dispositifs médicaux de classe I qui portent le marquage CE et qui sont destinés à corriger certaines amétropies et la presbytie. Dispositifs remboursables partiellement par les organismes d’assurance maladie lorsqu’ils sont délivrés suite à une prescription médicale valide. Fabricant : Ophtalmic Compagnie.',
              'Ophtalmic OSV Energie 2.0 lenses are Class I CE-marked medical devices intended to correct refractive errors and presbyopia. Partially reimbursable by health insurance when dispensed with a valid medical prescription. Manufacturer: Ophtalmic Compagnie.'
            )}
          </p>
        </div>
      </section>
    </>
  );
}
