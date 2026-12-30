import { useLocale } from '../i18n/LocaleContext';

interface BlufenceShowcaseSectionProps {
  onOpenVerre: (id: string) => void;
}

export function BlufenceShowcaseSection({ onOpenVerre }: BlufenceShowcaseSectionProps) {
  const { t } = useLocale();

  const kpis = [
    {
      badge: t('Exposition moyenne', 'Average exposure'),
      value: '3h25',
      labelFr: 'par jour devant un écran (hors pro)',
      labelEn: 'per day on screens (outside work)',
      noteFr: 'TV, smartphones, tablettes et éclairages LED artificiels omniprésents.',
      noteEn: 'TVs, smartphones, tablets and modern artificial LED lighting everywhere.',
    },
    {
      badge: t('Temps de vie', 'Lifetime share'),
      value: '30%',
      labelFr: 'de notre vie devant les écrans',
      labelEn: 'of our lives spent on screens',
      noteFr: 'Soit autant que la proportion consacrée au sommeil.',
      noteEn: 'Equal to the proportion of our lives spent sleeping.',
    },
    {
      badge: 'UV BACKSIDE',
      value: '100%',
      labelFr: 'Absorption UV en face interne',
      labelEn: 'Back-surface UV absorption',
      noteFr: 'Absorbe les UV en face arrière pour éviter leur réflexion dans l’œil.',
      noteEn: 'Absorbs UV on the inner lens surface to prevent reflection into the eye.',
    },
  ];

  const effects = [
    { fr: 'Inconfort visuel', en: 'Visual discomfort' },
    { fr: 'Fatigue oculaire', en: 'Eye strain and fatigue' },
    { fr: 'DMLA (Dégénérescence Maculaire Liée à l’Âge)', en: 'AMD (Age-Related Macular Degeneration)' },
    { fr: 'Cataracte', en: 'Cataracts' },
    { fr: 'Perturbation du cycle éveil / sommeil', en: 'Disruption of the sleep / wake cycle' },
  ];

  const advantages = [
    { fr: 'Traitement antireflet performant (hydrophobe, oléophobe, anti-salissures)', en: 'High-performance anti-reflective coating (hydrophobic, oleophobic, smudge-resistant)' },
    { fr: 'Confort renforcé en lumière artificielle', en: 'Enhanced comfort under artificial lighting' },
    { fr: 'Réduit l’éblouissement', en: 'Reduces glare' },
    { fr: 'Préserve les structures oculaires', en: 'Preserves ocular structures' },
    { fr: 'Une vision plus contrastée et adoucie', en: 'Higher contrast and gentler vision' },
    { fr: 'En phase avec le monde numérique', en: 'Built for the digital world' },
    { fr: 'Protection oculaire effective au quotidien', en: 'Effective everyday eye protection' },
  ];

  return (
    <>
      {/* ── SECTION 1: LA TECHNOLOGIE BLUFENCE UV® + AFFICHE BROCHURE ─────── */}
      <section
        className="section-dark osve-section"
        data-header-theme="dark"
        aria-labelledby="blufence-tech-heading"
      >
        <div className="shell">
          <div className="osve-head">
            <div>
              <p className="eyebrow">
                <span className="eyebrow-rule" />
                {t('La technologie Blufence UV® · Filtre intelligent', 'Blufence UV® Technology · Intelligent filter')}
              </p>
              <h2 id="blufence-tech-heading" className="cartier-serif-editorial osve-title">
                {t(
                  <>
                    La lumière bleue est partout : <em>comment vous en protéger ?</em>
                  </>,
                  <>
                    Blue light is everywhere: <em>how to stay protected?</em>
                  </>
                )}
              </h2>
            </div>
            <div className="osve-constat-list">
              <p className="osve-constat-item">
                {t(
                  'Blufence UV® est un antireflet ultra performant hydrophobe, oléophobe et anti-salissures qui garantit une haute transparence. Grâce à son filtre intelligent, la bande la plus énergétique de la lumière bleue est réfléchie par le verre tout en laissant passer la lumière visuelle essentielle.',
                  'Blufence UV® is a high-performance hydrophobic, oleophobic and smudge-resistant anti-reflective coating delivering crisp transparency. Its intelligent filter reflects the highest-energy band of blue light while transmitting essential visual light.'
                )}
              </p>
              <p className="osve-constat-item">
                {t(
                  'De plus, son traitement UV en face interne absorbe les UV pour éviter leur réflexion dans l’œil.',
                  'In addition, its back-surface UV layer absorbs ultraviolet rays so they cannot reflect into the eye.'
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
                src="/images/blufence/blufence-brochure-hero.webp"
                alt={t(
                  'Blufence UV — La lumière bleue est partout, comment vous en protéger ? Filtre intelligent UV Absorption Backside',
                  'Blufence UV — Blue light is everywhere, how to protect your eyes? Intelligent filter UV Absorption Backside'
                )}
                loading="lazy"
                decoding="async"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ── SECTION 2: LUMIÈRE BLEUE, EFFETS & QUI EST CONCERNÉ ──────────── */}
      <section
        className="section-ivory osve-section"
        data-header-theme="light"
        aria-labelledby="blufence-why-heading"
      >
        <div className="shell">
          <div className="osve-benefits-head">
            <p className="eyebrow eyebrow--light">
              <span className="eyebrow-rule" />
              {t('Comprendre la lumière bleue', 'Understanding blue light')}
            </p>
            <h2 id="blufence-why-heading" className="cartier-serif-editorial osve-title osve-title--light">
              {t(
                <>
                  Un confort renforcé <em>en lumière artificielle.</em>
                </>,
                <>
                  Enhanced comfort <em>under artificial lighting.</em>
                </>
              )}
            </h2>
          </div>

          <div className="osve-benefits-grid">
            <article className="osve-benefit-card">
              <span className="eyebrow eyebrow--light">
                {t('Origine & exposition', 'Sources & exposure')}
              </span>
              <h3 className="osve-benefit-title">
                {t('Qu’est-ce que la lumière bleue ?', 'What is blue light?')}
              </h3>
              <p className="cp-cat-desc">
                {t(
                  'La lumière la plus naturelle est celle du soleil, qui réunit toutes les couleurs de l’arc-en-ciel en proportions équilibrées. Aujourd’hui, la lumière artificielle des TV, smartphones et éclairages LED modernes est composée de pics de lumière bleue très énergisante dont une partie est potentiellement dangereuse.',
                  'Sunlight naturally balances all colors of the spectrum. Today, artificial light from TVs, smartphones and modern LED lighting features high-energy blue-light peaks, part of which is potentially harmful to the eyes.'
                )}
              </p>
            </article>

            <article className="osve-benefit-card osve-benefit-card--dark">
              <span className="eyebrow">{t('Impacts oculaires', 'Ocular impact')}</span>
              <h3 className="osve-benefit-title osve-benefit-title--dark">
                {t('Quels sont les effets ?', 'What are the effects?')}
              </h3>
              <ul className="osve-check-list osve-check-list--dark">
                {effects.map((ef, i) => (
                  <li key={i}>{t(ef.fr, ef.en)}</li>
                ))}
              </ul>
            </article>

            <article className="osve-benefit-card">
              <span className="eyebrow eyebrow--light">{t('Profils', 'Who is concerned?')}</span>
              <h3 className="osve-benefit-title">{t('Qui est concerné ?', 'Who needs Blufence UV®?')}</h3>
              <div className="osve-surfacage-media" style={{ background: '#ffffff' }}>
                <img
                  src="/images/blufence/blufence-who-collage.webp"
                  alt={t(
                    'Qui est concerné : utilisateurs d’écran, personnes travaillant sur ordinateur, personnes ayant une fragilité oculaire, adeptes des jeux vidéo',
                    'Who is concerned: screen users, office workers, people with ocular sensitivity, gamers'
                  )}
                  loading="lazy"
                  decoding="async"
                />
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* ── SECTION 2B: PERFORMANCES RENFORCÉES & CONFORT OPTIMAL (PCC2) ─── */}
      <section
        className="section-white osve-section"
        data-header-theme="light"
        aria-labelledby="blufence-pcc2-heading"
      >
        <div className="shell">
          <div className="blufence-duo-grid">
            <article className="blufence-duo-card">
              <div className="blufence-duo-media">
                <img
                  src="/images/blufence/blufence-logo-card.webp"
                  alt="Blufence UV — Filtre intelligent UV Absorption Backside"
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <h3 id="blufence-pcc2-heading" className="blufence-duo-title">
                {t('Performances renforcées', 'Enhanced performance')}
              </h3>
              <p className="blufence-duo-desc">
                {t(
                  'Blufence UV s’appuie sur la même technologie que le traitement antireflet haut de gamme PCC2 et possède ainsi les mêmes caractéristiques antistatiques, anti-salissures, anti-abrasions et hydrophobes.',
                  'Blufence UV is built on the same technology as our premium PCC2 anti-reflective coating, delivering the same antistatic, smudge-resistant, scratch-resistant and hydrophobic properties.'
                )}
              </p>
            </article>

            <article className="blufence-duo-card">
              <div className="blufence-duo-media">
                <img
                  src="/images/blufence/blufence-pcc2-compare.webp"
                  alt={t(
                    'Comparatif du reflet résiduel entre verres traités PCC2 et verres traités Blufence UV',
                    'Residual reflection comparison between PCC2-coated lenses and Blufence UV-coated lenses'
                  )}
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <h3 className="blufence-duo-title">
                {t('Confort optimal', 'Optimal comfort')}
              </h3>
              <p className="blufence-duo-desc">
                {t(
                  'La différence entre le traitement Blufence UV et l’anti-reflet PCC2 est visible dans le reflet résiduel du verre correspondant à la longueur d’onde réfléchie, c’est-à-dire un bleu-violet.',
                  'The difference between Blufence UV and the PCC2 anti-reflective coating is visible in the residual lens reflection corresponding to the reflected wavelength — a subtle blue-violet sheen.'
                )}
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* ── SECTION 3: LES AVANTAGES + COMPARATIF ÉCRAN + GARANTIE ────────── */}
      <section
        className="section-dark osve-section"
        data-header-theme="dark"
        aria-labelledby="blufence-adv-heading"
      >
        <div className="shell">
          <div className="osve-cozy-banner">
            <div className="osve-cozy-copy">
              <p className="eyebrow">
                <span className="eyebrow-rule" />
                {t('Les avantages Blufence UV®', 'Blufence UV® advantages')}
              </p>
              <h2 id="blufence-adv-heading" className="cartier-serif-editorial osve-cozy-title">
                {t(
                  <>
                    Une vision plus contrastée <em>et adoucie.</em>
                  </>,
                  <>
                    Sharper contrast <em>and gentler vision.</em>
                  </>
                )}
              </h2>
              <ul className="osve-tech-list">
                {advantages.map((adv, i) => (
                  <li key={i}>{t(adv.fr, adv.en)}</li>
                ))}
              </ul>
              <button
                type="button"
                className="cta-luxury"
                onClick={() => onOpenVerre('cozylens')}
              >
                <span>{t('Associer au matériau Cozylens®', 'Pair with Cozylens® material')}</span>
                <span className="cta-arrow" aria-hidden="true">→</span>
              </button>
            </div>

            <div className="osve-warranty-box">
              <span className="osve-panel-eyebrow">
                {t('Comparatif visuel · Verre normal vs Blufence UV®', 'Visual comparison · Standard vs Blufence UV®')}
              </span>
              <div className="osve-cozy-media">
                <img
                  src="/images/blufence/blufence-monitor-compare.webp"
                  alt={t(
                    'Comparatif sur écran entre un verre normal et un verre traité Blufence UV',
                    'On-screen visual comparison between a standard lens and a Blufence UV coated lens'
                  )}
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <p className="osve-warranty-text">
                {t(
                  'La garantie Ophtalmic Vision : vos verres Ophtalmic traités Blufence UV® sont livrés avec une carte porteur digitale certifiant leur origine, indiquant les paramètres de l’équipement et les coordonnées de l’opticien, avec garantie d’adaptation et de traitement.',
                  'Ophtalmic Vision warranty: Blufence UV®-coated lenses are delivered with a digital Wearer Card certifying their origin, equipment parameters and optician details, backed by adaptation and coating warranties.'
                )}
              </p>
            </div>
          </div>

          <p className="mind-ce-notice" style={{ marginTop: '2.25rem' }}>
            {t(
              'Les verres Ophtalmic sont des dispositifs médicaux destinés à corriger certaines amétropies et la presbytie. Ces produits de santé réglementés portent, au titre de cette réglementation, le marquage CE. Fabricant : Visionrx. Consultez votre ophtalmologiste ou votre opticien pour plus d’information. LEA-BlufenceUV.2021-12.2020-V1.',
              'Ophtalmic lenses are CE-marked regulated medical devices intended to correct refractive errors and presbyopia. Manufacturer: Visionrx. Consult your ophthalmologist or optician for more information. LEA-BlufenceUV.2021-12.2020-V1.'
            )}
          </p>
        </div>
      </section>
    </>
  );
}
