import { useLocale } from '../i18n/LocaleContext';

interface BfitShowcaseSectionProps {
  onOpenVerre: (id: string) => void;
}

export function BfitShowcaseSection({ onOpenVerre }: BfitShowcaseSectionProps) {
  const { t } = useLocale();

  const kpis = [
    {
      badge: t('Technologie de calcul', 'Calculation technology'),
      value: '5×',
      labelFr: 'plus précis qu’un progressif standard',
      labelEn: 'more precise than a standard progressive',
      noteFr: 'Vision stable quelle que soit la distance à laquelle vous regardez.',
      noteEn: 'Stable vision regardless of the viewing distance.',
    },
    {
      badge: t('Vision XXL', 'XXL Vision'),
      value: '+25%',
      labelFr: 'de champs plus larges en vision rapprochée',
      labelEn: 'wider near-vision fields',
      noteFr: 'Confort immédiat en vision de près tout en gardant une vision de loin totalement dégagée.',
      noteEn: 'Immediate near comfort while maintaining completely unobstructed distance vision.',
    },
    {
      badge: t('Vie connectée', 'Connected lifestyle'),
      value: '40–70 cm',
      labelFr: 'Mise au point optimisée supports numériques',
      labelEn: 'Optimized focus for portable screens',
      noteFr: 'Distance naturelle des smartphones et tablettes avec mouvements naturels tête / yeux.',
      noteEn: 'Natural distance for smartphones and tablets following natural head & eye movement.',
    },
  ];

  const fiveReasons = [
    { num: '01', fr: 'Des champs de vision XXL', en: 'XXL visual fields' },
    { num: '02', fr: 'Un confort immédiat en vision rapprochée', en: 'Immediate near-vision comfort' },
    { num: '03', fr: 'Une adaptation instantanée', en: 'Instantaneous adaptation' },
    { num: '04', fr: 'Un passage fluide entre les zones de vision', en: 'Fluid transition between viewing zones' },
    { num: '05', fr: 'Une vision stable en mouvement', en: 'Stable vision in motion' },
  ];

  return (
    <>
      {/* ── SECTION 1: VOYEZ LARGE · 3 KPIs + AFFICHE BROCHURE ───────────── */}
      <section
        className="section-dark osve-section"
        data-header-theme="dark"
        aria-labelledby="bfit-tech-heading"
      >
        <div className="shell">
          <div className="osve-head">
            <div>
              <p className="eyebrow">
                <span className="eyebrow-rule" />
                {t('Ophtalmic B-FIT® · « Fit » signifie « s’adapter »', 'Ophtalmic B-FIT® · Tailored to your lifestyle')}
              </p>
              <h2 id="bfit-tech-heading" className="cartier-serif-editorial osve-title">
                {t(
                  <>
                    Voyez large, <em>adaptez-vous instantanément.</em>
                  </>,
                  <>
                    See wide, <em>adapt instantaneously.</em>
                  </>
                )}
              </h2>
            </div>
            <div className="osve-constat-list">
              <p className="osve-constat-item">
                {t(
                  'Vous êtes dynamique, utilisez tablettes et smartphones et passez souvent d’une zone de vision à une autre ? Ophtalmic B-FIT® est un verre progressif personnalisé ajusté selon votre prescription, la position de vos yeux en vision de près et les spécificités de votre monture.',
                  'Active, connected to smartphones and tablets, switching constantly between distances? Ophtalmic B-FIT® is a personalized progressive lens tailored to your prescription, near-eye position and frame specifications.'
                )}
              </p>
              <p className="osve-constat-item">
                {t(
                  'Disponible en 18 matériaux et en fabrication française labellisée Origine France Garantie (AFNOR Cert. 83956).',
                  'Available in 18 materials and certified French manufacturing (Origine France Garantie — AFNOR Cert. 83956).'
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
                src="/images/bfit/bfit-brochure-hero.webp"
                alt={t(
                  'Ophtalmic B-FIT — Voyez large, verre progressif personnalisé disponible en fabrication française Origine France Garantie',
                  'Ophtalmic B-FIT — See wide, personalized progressive lens available in Origine France Garantie French manufacturing'
                )}
                loading="lazy"
                decoding="async"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ── SECTION 2: 5 BONNES RAISONS DE CHOISIR B-FIT ─────────────────── */}
      <section
        className="section-ivory osve-section"
        data-header-theme="light"
        aria-labelledby="bfit-reasons-heading"
      >
        <div className="shell">
          <div className="csee-split-grid">
            <div className="csee-split-copy">
              <p className="eyebrow eyebrow--light">
                <span className="eyebrow-rule" />
                {t('Pourquoi B-FIT est-il plus confortable ?', 'Why is B-FIT more comfortable?')}
              </p>
              <h2 id="bfit-reasons-heading" className="cartier-serif-editorial osve-title osve-title--light">
                {t(
                  <>
                    5 bonnes raisons de <em>choisir</em>
                    <br />
                    <em>B&#8209;FIT®.</em>
                  </>,
                  <>
                    5 great reasons to <em>choose</em>
                    <br />
                    <em>B&#8209;FIT®.</em>
                  </>
                )}
              </h2>
              <p className="cp-cat-desc">
                {t(
                  'En prenant en compte les mouvements naturels de la tête et des yeux ainsi que votre monture, B-FIT® garantit un confort inégalé quelle que soit la zone du verre regardée.',
                  'By incorporating natural head and eye movements alongside your frame geometry, B-FIT® delivers unmatched comfort across every viewing zone.'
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
                src="/images/bfit/bfit-5-raisons.webp"
                alt={t(
                  '5 bonnes raisons de choisir Ophtalmic B-FIT : champs XXL, confort rapproché, adaptation instantanée, passage fluide, vision stable en mouvement',
                  '5 reasons to choose Ophtalmic B-FIT: XXL fields, near comfort, instant adaptation, smooth transitions, dynamic stability'
                )}
                loading="lazy"
                decoding="async"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ── SECTION 3: LE PLUS COZYLENS® + GARANTIE & CARTE PORTEUR B-FIT ── */}
      <section
        className="section-dark osve-section"
        data-header-theme="dark"
        aria-labelledby="bfit-cozy-heading"
      >
        <div className="shell">
          <div className="osve-cozy-banner">
            <div className="osve-cozy-copy">
              <p className="eyebrow">
                <span className="eyebrow-rule" />
                {t('Le plus · Protection écrans & UV', 'Added protection · Screens & UV')}
              </p>
              <h2 id="bfit-cozy-heading" className="cartier-serif-editorial osve-cozy-title">
                {t(
                  <>
                    Demandez B-FIT® en matériau <em>Cozylens®.</em>
                  </>,
                  <>
                    Ask for B-FIT® in <em>Cozylens® material.</em>
                  </>
                )}
              </h2>
              <p className="osve-cozy-desc">
                {t(
                  'Associez vos verres progressifs Ophtalmic B-FIT® au matériau Cozylens® pour une protection renforcée contre la lumière bleue des écrans (HEV) et les rayons UV, directement au cœur du matériau.',
                  'Pair your Ophtalmic B-FIT® progressive lenses with Cozylens® material for enhanced in-mass protection against digital screen blue light (HEV) and UV radiation.'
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
                  src="/images/bfit/bfit-carte-porteur.webp"
                  alt={t('Carte porteur et certificat verres Origine France Garantie Ophtalmic B-FIT 160', 'Ophtalmic B-FIT 160 Origine France Garantie Wearer Card and Lens Certificate')}
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <p className="osve-warranty-text">
                {t(
                  'Vos verres Ophtalmic B-FIT® sont livrés avec une carte porteur digitale (ou physique sur les verres Origine France Garantie) certifiant leur origine, indiquant les paramètres de l’équipement et les coordonnées de l’opticien. Vous bénéficiez d’une garantie d’adaptation de 6 mois et d’une garantie traitement.',
                  'Your Ophtalmic B-FIT® lenses come with a digital Wearer Card (or physical card for Origine France Garantie lenses) certifying their origin, equipment parameters and optician details, backed by a 6-month adaptation guarantee and coating warranty.'
                )}
              </p>
            </div>
          </div>

          <p className="mind-ce-notice" style={{ marginTop: '2.25rem' }}>
            {t(
              'Les verres Ophtalmic B-FIT sont des dispositifs médicaux qui sont destinés à corriger certaines amétropies et la presbytie. Ces produits de santé réglementés portent, au titre de cette réglementation, le marquage CE. Fabricant : Ophtalmic Compagnie. Consultez votre ophtalmologiste ou votre opticien pour plus d’information. LEA-B-FIT.2021-12/2020-V1.',
              'Ophtalmic B-FIT lenses are CE-marked regulated medical devices intended to correct refractive errors and presbyopia. Manufacturer: Ophtalmic Compagnie. Consult your ophthalmologist or optician for more information. LEA-B-FIT.2021-12/2020-V1.'
            )}
          </p>
        </div>
      </section>
    </>
  );
}
