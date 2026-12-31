import { useLocale } from '../i18n/LocaleContext';

interface Eyes3ShowcaseSectionProps {
  onOpenVerre: (id: string) => void;
}

export function Eyes3ShowcaseSection({ onOpenVerre }: Eyes3ShowcaseSectionProps) {
  const { t } = useLocale();

  const kpis = [
    {
      badge: t('Surfaçage numérique', 'Digital surfacing'),
      value: '100%',
      labelFr: 'Haute Résolution surfacée point par point',
      labelEn: 'High-Resolution point-by-point surfacing',
      noteFr: 'Extension des zones de vision utiles avec aberrations réduites et harmonisées.',
      noteEn: 'Extended usable viewing zones with minimized, harmonized lateral aberrations.',
    },
    {
      badge: t('Vision binoculaire', 'Binocular vision'),
      value: '3D',
      labelFr: 'Perception spatiale & appréciation des distances',
      labelEn: 'Spatial comfort & accurate depth perception',
      noteFr: 'Conçu pour respecter pleinement la synergie de vos deux yeux simultanément.',
      noteEn: 'Engineered to work in complete harmony with both eyes simultaneously.',
    },
    {
      badge: t('Toutes les montures', 'All frame sizes'),
      value: '3',
      labelFr: 'Longueurs de progression (M, S et XS)',
      labelEn: 'Progression lengths (M, S and XS)',
      noteFr: 'Adaptation sans contrainte, même sur les plus petites montures.',
      noteEn: 'Unconstrained adaptation, even for the smallest frame styles.',
    },
  ];

  const fiveReasons = [
    { num: '01', fr: 'Verre Haute Technologie (100 % Haute Résolution point par point)', en: 'High-Tech Lens (100% High-Resolution point-by-point)' },
    { num: '02', fr: 'Adaptation aux mouvements du quotidien', en: 'Seamless adaptation to everyday motion' },
    { num: '03', fr: 'Perception 3D de qualité et appréciation précise des distances', en: 'Superior 3D depth perception and distance clarity' },
    { num: '04', fr: 'Vision originelle retrouvée, champs loin et intermédiaires dégagés', en: 'Natural vision restored with wide distance and intermediate fields' },
    { num: '05', fr: 'Performant pour tous types de montures, même petites (M, S, XS)', en: 'Performs across all frame types, even small frames (M, S, XS)' },
  ];

  return (
    <>
      {/* ── SECTION 1: MAÎTRISEZ L'ESPACE · 3 KPIs + AFFICHE BROCHURE ────── */}
      <section
        className="section-dark osve-section"
        data-header-theme="dark"
        aria-labelledby="eyes3-tech-heading"
      >
        <div className="shell">
          <div className="osve-head">
            <div>
              <p className="eyebrow">
                <span className="eyebrow-rule" />
                {t('Verre progressif individualisé · Ophtalmic Eyes 3®', 'Individualized progressive lens · Ophtalmic Eyes 3®')}
              </p>
              <h2 id="eyes3-tech-heading" className="cartier-serif-editorial osve-title">
                {t(
                  <>
                    Maîtrisez l’espace,
                    <br />
                    <em>retrouvez la vision 3D.</em>
                  </>,
                  <>
                    Master space,
                    <br />
                    <em>rediscover 3D vision.</em>
                  </>
                )}
              </h2>
            </div>
            <div className="osve-constat-list">
              <p className="osve-constat-item">
                {t(
                  'Constat : les verres progressifs génériques n’offrent en général qu’une vision figée et limitent le champ de vision du porteur presbyte.',
                  'Challenge: generic progressive lenses often deliver a rigid visual experience that restricts the presbyopic wearer’s field of view.'
                )}
              </p>
              <p className="osve-constat-item">
                {t(
                  'Solution : le verre progressif individualisé Ophtalmic Eyes 3® respecte pleinement votre vision binoculaire et offre des champs au loin et intermédiaires dégagés au maximum.',
                  'Solution: the individualized Ophtalmic Eyes 3® progressive respects your binocular vision and maximizes distance and intermediate clarity.'
                )}
              </p>
            </div>
          </div>

          <div className="cozy-hero-split">
            <div className="cozy-hero-split-left">
              <div className="cozy-kpi-grid cozy-kpi-grid--stacked">
                {kpis.map((item) => (
                  <article key={item.badge} className="cozy-kpi-card">
                    <span className="osve-panel-eyebrow">{item.badge}</span>
                    <span className="cozy-kpi-val">{item.value}</span>
                    <h3 className="cozy-kpi-label">{t(item.labelFr, item.labelEn)}</h3>
                    <p className="cozy-kpi-note">{t(item.noteFr, item.noteEn)}</p>
                  </article>
                ))}
              </div>
            </div>
            <div className="cozy-brochure-media">
              <img
                src="/images/eyes3/eyes3-brochure-hero.webp"
                alt={t(
                  'Ophtalmic Eyes 3 — Verre progressif individualisé, maîtrisez l’espace, disponible en fabrication française Origine France Garantie',
                  'Ophtalmic Eyes 3 — Individualized progressive lens, master space, available in Origine France Garantie French manufacturing'
                )}
                loading="lazy"
                decoding="async"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ── SECTION 2: VISION BINOCULAIRE & 5 BONNES RAISONS ──────────────── */}
      <section
        className="section-ivory osve-section"
        data-header-theme="light"
        aria-labelledby="eyes3-reasons-heading"
      >
        <div className="shell">
          <div className="csee-split-grid">
            <div className="csee-split-copy">
              <p className="eyebrow eyebrow--light">
                <span className="eyebrow-rule" />
                {t('Précision et confort spatial', 'Precision & spatial comfort')}
              </p>
              <h2 id="eyes3-reasons-heading" className="cartier-serif-editorial osve-title osve-title--light">
                {t(
                  <>
                    5 bonnes raisons de <em>choisir</em>
                    <br />
                    <em>Eyes 3®.</em>
                  </>,
                  <>
                    5 great reasons to <em>choose</em>
                    <br />
                    <em>Eyes 3®.</em>
                  </>
                )}
              </h2>
              <p className="cp-cat-desc">
                {t(
                  'Qu’est-ce que la vision binoculaire ? C’est un mode de vision dans lequel les deux yeux sont utilisés simultanément, offrant un champ de vision plus large et une appréciation plus précise des distances. Eyes 3® garantit ainsi un confort visuel 3D exceptionnel, même sur les petites montures.',
                  'What is binocular vision? Using both eyes simultaneously delivers a wider field of view and sharper depth perception. Eyes 3® brings exceptional 3D visual comfort across all frame sizes, including small frames.'
                )}
              </p>
              <ul className="osve-check-list">
                {fiveReasons.map((r) => (
                  <li key={r.num}>
                    <strong>{r.num} · </strong>
                    {t(r.fr, r.en)}
                  </li>
                ))}
              </ul>
            </div>

            <div className="csee-light-frame csee-light-frame--bordered">
              <img
                src="/images/eyes3/eyes3-5-raisons.webp"
                alt={t(
                  '5 bonnes raisons de choisir Eyes 3 : verre haute technologie, adaptation aux mouvements du quotidien, perception 3D de qualité, vision originelle retrouvée, performant pour tous types de montures',
                  '5 reasons to choose Eyes 3: high-tech lens, daily motion adaptation, 3D depth perception, restored natural vision, all frame types'
                )}
                loading="lazy"
                decoding="async"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ── SECTION 3: LE PLUS COZYLENS® + GARANTIE & CARTE PORTEUR EYES 3 ── */}
      <section
        className="section-dark osve-section"
        data-header-theme="dark"
        aria-labelledby="eyes3-cozy-heading"
      >
        <div className="shell">
          <div className="osve-cozy-banner">
            <div className="osve-cozy-copy">
              <p className="eyebrow">
                <span className="eyebrow-rule" />
                {t('Le plus · Protection écrans & UV', 'Added protection · Screens & UV')}
              </p>
              <h2 id="eyes3-cozy-heading" className="cartier-serif-editorial osve-cozy-title">
                {t(
                  <>
                    Demandez Eyes 3® en matériau <em>Cozylens®.</em>
                  </>,
                  <>
                    Ask for Eyes 3® in <em>Cozylens® material.</em>
                  </>
                )}
              </h2>
              <p className="osve-cozy-desc">
                {t(
                  'Associez vos verres progressifs Ophtalmic Eyes 3® au matériau Cozylens® pour une protection renforcée contre la lumière bleue des écrans (HEV) et les rayons UV, intégrée au cœur du matériau.',
                  'Pair your Ophtalmic Eyes 3® progressive lenses with Cozylens® material for enhanced in-mass protection against digital screen blue light (HEV) and UV radiation.'
                )}
              </p>
              <div className="osve-cozy-media">
                <img
                  src="/images/osv-energie/osv-cozylens.webp"
                  alt={t('Protection Cozylens contre les UV et la lumière bleue HEV', 'Cozylens protection against UV and HEV blue light')}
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
                {t('La garantie Ophtalmic Vision · Carte porteur', 'Ophtalmic Vision warranty · Wearer Card')}
              </span>
              <div className="osve-card-media">
                <img
                  src="/images/eyes3/eyes3-carte-porteur.webp"
                  alt={t('Carte porteur et certificat verres Origine France Garantie Ophtalmic Eyes 3 160 PCC2', 'Ophtalmic Eyes 3 160 PCC2 Origine France Garantie Wearer Card and Lens Certificate')}
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <p className="osve-warranty-text">
                {t(
                  'Vos verres Ophtalmic Eyes 3® sont livrés avec une carte porteur digitale (ou physique sur les verres Origine France Garantie — AFNOR Cert. 83956) certifiant leur origine, indiquant les paramètres de l’équipement et les coordonnées de l’opticien, avec garantie d’adaptation et de traitement.',
                  'Your Ophtalmic Eyes 3® lenses come with a digital Wearer Card (or physical card for Origine France Garantie — AFNOR Cert. 83956) certifying origin, equipment parameters and optician details, backed by adaptation and coating warranties.'
                )}
              </p>
            </div>
          </div>

          <p className="mind-ce-notice" style={{ marginTop: '2.25rem' }}>
            {t(
              'Les verres Ophtalmic Eyes3 sont des dispositifs médicaux destinés à corriger certaines amétropies et la presbytie. Ces produits de santé réglementés portent, au titre de cette réglementation, le marquage CE. Fabricant : Ophtalmic Compagnie. Consultez votre ophtalmologiste ou votre opticien pour plus d’information. LEA-EYES3-2021-12.2020-v2.',
              'Ophtalmic Eyes3 lenses are CE-marked regulated medical devices intended to correct refractive errors and presbyopia. Manufacturer: Ophtalmic Compagnie. Consult your ophthalmologist or optician for more information. LEA-EYES3-2021-12.2020-v2.'
            )}
          </p>
        </div>
      </section>
    </>
  );
}
