import { useLocale } from '../i18n/LocaleContext';

interface CozylensShowcaseSectionProps {
  onOpenVerre: (id: string) => void;
}

export function CozylensShowcaseSection({ onOpenVerre }: CozylensShowcaseSectionProps) {
  const { t } = useLocale();

  const kpis = [
    {
      badge: 'UV',
      value: '100%',
      labelFr: 'des UV bloqués (< 380 nm)',
      labelEn: 'of UV rays blocked (< 380 nm)',
      noteFr: 'Soleil ou non, été comme hiver, en extérieur.',
      noteEn: 'Sunny or overcast, summer and winter outdoors.',
    },
    {
      badge: 'HEV',
      value: '28%*',
      labelFr: 'des Hautes Énergies Visibles',
      labelEn: 'of High-Energy Visible light',
      noteFr: 'Absorbées au cœur du matériau par molécules intelligentes.',
      noteEn: 'Absorbed inside the lens mass by intelligent molecules.',
    },
    {
      badge: 'CLEAR',
      value: '0',
      labelFr: 'reflet bleu ni teinte jaune',
      labelEn: 'blue reflection or yellow tint',
      noteFr: 'Verre parfaitement transparent, vision des couleurs préservée.',
      noteEn: 'Crystal-clear appearance with natural color perception.',
    },
  ];

  const risks = [
    { fr: 'DMLA (Dégénérescence Maculaire Liée à l’Âge)', en: 'AMD (Age-Related Macular Degeneration)' },
    { fr: 'Cataracte précoce', en: 'Early-onset cataracts' },
    { fr: 'Kératites', en: 'Keratitis' },
    { fr: 'Dommages irréversibles sur les cellules rétiniennes', en: 'Irreversible damage to retinal cells' },
  ];

  return (
    <>
      {/* ── SECTION 1: UV · HEV · CLEAR KPI BAND ─────────────────────────── */}
      <section
        className="section-dark osve-section"
        data-header-theme="dark"
        aria-labelledby="cozy-tech-heading"
      >
        <div className="shell">
          <div className="osve-head">
            <div>
              <p className="eyebrow">
                <span className="eyebrow-rule" />
                {t('Technologie Cozylens® · UV · HEV · Clear', 'Cozylens® Technology · UV · HEV · Clear')}
              </p>
              <h2 id="cozy-tech-heading" className="cartier-serif-editorial osve-title">
                {t(
                  <>
                    La protection au cœur <em>du matériau.</em>
                  </>,
                  <>
                    Protection built into <em>the heart of the material.</em>
                  </>
                )}
              </h2>
            </div>
            <div className="osve-constat-list">
              <p className="osve-constat-item">
                {t(
                  'Grâce à des molécules intelligentes intégrées au cœur même du verre, Cozylens® absorbe la lumière bleu-violet nocive (HEV) et les UV tout en laissant passer la lumière bénéfique.',
                  'With intelligent light-absorbing molecules embedded directly in the lens substrate, Cozylens® absorbs harmful blue-violet (HEV) and UV light while transmitting beneficial light.'
                )}
              </p>
              <p className="osve-constat-item">
                {t(
                  'Disponible en fabrication française (Origine France Garantie — AFNOR Cert. 83956), en verres unifocaux comme en verres progressifs.',
                  'Available in French manufacturing (Origine France Garantie — AFNOR Cert. 83956), across both single-vision and progressive lenses.'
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
                src="/images/cozylens/cozy-brochure-hero.webp"
                alt={t(
                  'Protégez vos yeux avec la technologie Cozylens : UV, HEV, Clear, disponible en fabrication française Origine France Garantie',
                  'Protect your eyes with Cozylens technology: UV, HEV, Clear, available in Origine France Garantie French manufacturing'
                )}
                loading="lazy"
                decoding="async"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ── SECTION 2: LA LUMIÈRE — HEV & UV, RISQUES & 3 BÉNÉFICES ─────── */}
      <section
        className="section-ivory osve-section"
        data-header-theme="light"
        aria-labelledby="cozy-light-heading"
      >
        <div className="shell">
          <div className="osve-benefits-head">
            <p className="eyebrow eyebrow--light">
              <span className="eyebrow-rule" />
              {t('La lumière · Aujourd’hui : que sait-on ?', 'Light exposure · What science shows today')}
            </p>
            <h2 id="cozy-light-heading" className="cartier-serif-editorial osve-title osve-title--light">
              {t(
                <>
                  Protéger vos yeux <em>à l’intérieur comme à l’extérieur.</em>
                </>,
                <>
                  Protecting your eyes <em>both indoors and outdoors.</em>
                </>
              )}
            </h2>
          </div>

          <div className="cozy-hev-uv-banner">
            <img
              src="/images/cozylens/cozy-hev-uv-panel.webp"
              alt={t(
                'Haute Énergie Visible : 8 h par jour devant les écrans ; UV : soleil ou non, été comme hiver, les rayons UV sont actifs',
                'High-Energy Visible light: 8 hours per day on screens; UV rays active year-round'
              )}
              loading="lazy"
              decoding="async"
            />
          </div>

          <div className="osve-benefits-grid">
            <article className="osve-benefit-card">
              <span className="eyebrow eyebrow--light">
                {t('Haute Énergie Visible · 8h / jour*', 'High-Energy Visible · 8h / day*')}
              </span>
              <h3 className="osve-benefit-title">
                {t('Qu’est-ce que la lumière bleue ?', 'What is blue light?')}
              </h3>
              <p className="cp-cat-desc">
                {t(
                  'Omniprésents dans notre quotidien (en moyenne 8 h par jour devant les écrans*), les écrans numériques et éclairages LED projettent une lumière bleue nocive appelée HEV que nos yeux ne sont pas armés pour supporter de manière intense.',
                  'Omnipresent in daily life (an average of 8 hours per day in front of screens*), digital displays and LED lighting emit harmful HEV blue light that our eyes are not naturally equipped to endure intensely.'
                )}
              </p>
            </article>

            <article className="osve-benefit-card">
              <span className="eyebrow eyebrow--light">
                {t('Rayons UV · < 380 nm', 'UV Rays · < 380 nm')}
              </span>
              <h3 className="osve-benefit-title">
                {t('Où se trouvent les UV ?', 'Where are UV rays present?')}
              </h3>
              <p className="cp-cat-desc">
                {t(
                  'À l’extérieur aussi, nos yeux sont constamment soumis à des rayons nocifs : les UV. Situés en dessous de 380 nm, ils sont actifs toute l’année, été comme hiver, qu’il y ait du soleil ou non.',
                  'Outdoors, our eyes are continuously exposed to harmful UV radiation below 380 nm — active year-round, summer and winter, whether the sky is sunny or overcast.'
                )}
              </p>
            </article>

            <article className="osve-benefit-card osve-benefit-card--dark">
              <span className="eyebrow">{t('Enjeux de santé visuelle', 'Visual health risks')}</span>
              <h3 className="osve-benefit-title osve-benefit-title--dark">
                {t('Qu’est-ce que je risque ?', 'What are the risks?')}
              </h3>
              <ul className="osve-check-list osve-check-list--dark">
                {risks.map((r, i) => (
                  <li key={i}>{t(r.fr, r.en)}</li>
                ))}
              </ul>
            </article>
          </div>
        </div>
      </section>

      {/* ── SECTION 3: SYNERGIE COZYLENS® + BLUFENCE UV (JUSQU'À 43% HEV) ── */}
      <section
        className="section-dark osve-section"
        data-header-theme="dark"
        aria-labelledby="cozy-blufence-heading"
      >
        <div className="shell">
          <div className="osve-cozy-banner">
            <div className="osve-cozy-copy">
              <p className="eyebrow">
                <span className="eyebrow-rule" />
                {t('Association recommandée · Jusqu’à 43 %* HEV', 'Recommended pairing · Up to 43%* HEV')}
              </p>
              <h2 id="cozy-blufence-heading" className="cartier-serif-editorial osve-cozy-title">
                {t(
                  <>
                    Associez Cozylens® au traitement <em>Blufence UV®.</em>
                  </>,
                  <>
                    Combine Cozylens® with <em>Blufence UV®.</em>
                  </>
                )}
              </h2>
              <p className="osve-cozy-desc">
                {t(
                  'La solution pour une protection efficace en toute circonstance : combiné au traitement antireflet Blufence UV®, Cozylens® bloque jusqu’à 43 %* des Hautes Énergies Visibles (HEV) tout en offrant une absorption UV en face arrière.',
                  'Effective protection in every situation: combined with the Blufence UV® anti-reflective coating, Cozylens® blocks up to 43%* of High-Energy Visible (HEV) light while adding back-surface UV absorption.'
                )}
              </p>
              <button
                type="button"
                className="cta-luxury"
                onClick={() => onOpenVerre('blufence-uv')}
              >
                <span>{t('Découvrir Blufence UV®', 'Explore Blufence UV®')}</span>
                <span className="cta-arrow" aria-hidden="true">→</span>
              </button>
            </div>

            <div className="osve-warranty-box">
              <span className="osve-panel-eyebrow">
                {t('Association Cozylens® + Blufence UV®', 'Cozylens® + Blufence UV® synergy')}
              </span>
              <div className="osve-cozy-media">
                <img
                  src="/images/cozylens/cozy-blufence-synergy.webp"
                  alt={t(
                    'Associez les verres Cozylens au traitement Blufence UV : jusqu’à 43 % de protection en plus contre les Hautes Énergies Visibles',
                    'Pair Cozylens lenses with Blufence UV coating: up to 43% extra HEV protection'
                  )}
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <p className="osve-warranty-text">
                {t(
                  '*Les verres Cozylens® bloquent 100 % des UV et jusqu’à 28 % des Hautes Énergies Visibles (HEV) seuls, et jusqu’à 43 % des HEV associés au traitement Blufence UV®. Étude US Nielsen 2014 (8 h/jour devant les écrans).',
                  '*Cozylens® lenses block 100% of UV and up to 28% of High-Energy Visible (HEV) light on their own, and up to 43% of HEV when paired with Blufence UV®. US Nielsen 2014 study (8h/day screen time).'
                )}
              </p>
            </div>
          </div>

          <p className="mind-ce-notice" style={{ marginTop: '2.25rem' }}>
            {t(
              'Les verres Ophtalmic Cozylens sont des dispositifs médicaux qui corrigent certaines amétropies. Ces produits de santé réglementés portent, au titre de cette réglementation, le marquage CE. Fabricant : Ophtalmic Compagnie. Consultez votre ophtalmologiste ou votre opticien pour plus d’information. LEA-COZYLENS-02/2021/V2.',
              'Ophtalmic Cozylens lenses are CE-marked regulated medical devices intended to correct refractive errors. Manufacturer: Ophtalmic Compagnie. Consult your ophthalmologist or optician for more information. LEA-COZYLENS-02/2021/V2.'
            )}
          </p>
        </div>
      </section>
    </>
  );
}
