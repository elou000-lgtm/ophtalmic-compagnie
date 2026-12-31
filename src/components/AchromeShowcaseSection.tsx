import { useLocale } from '../i18n/LocaleContext';

export function AchromeShowcaseSection() {
  const { t } = useLocale();

  const kpis = [
    {
      badge: t('Réflexion lumineuse', 'Light reflection'),
      value: '0,7%',
      labelFr: 'Réflexion proche de 0 % · Achromatique',
      labelEn: 'Near-zero reflection · Achromatic',
      noteFr: 'Élimine toute couleur résiduelle pour un verre qui s’efface et révèle le regard.',
      noteEn: 'Eliminates all residual color tint so the lens disappears and reveals the eyes.',
    },
    {
      badge: t('Architecture multicouches', 'Multi-layer stack'),
      value: '8',
      labelFr: 'Couches anti-reflet oxyde de zirconium & silicium',
      labelEn: 'Anti-reflective zirconium & silicon oxide layers',
      noteFr: 'Intègre super-hydrophobe, oléophobe, antistatique, vernis flexible et couche anti-rotation.',
      noteEn: 'Includes super-hydrophobic, oleophobic, antistatic, flexible hard coat and anti-rotation layer.',
    },
    {
      badge: t('Super-hydrophobe', 'Super-hydrophobic'),
      value: '110°',
      labelFr: 'Angle de contact repoussant l’eau',
      labelEn: 'Water-repelling contact angle',
      noteFr: 'Nettoyage rapide sans effort et protection durable contre les traces, l’huile et la poussière.',
      noteEn: 'Effortless quick cleaning with lasting protection against smudges, oil and dust.',
    },
  ];

  const specRows = [
    {
      propFr: 'Anti-reflet ultra transparent',
      propEn: 'Ultra-transparent anti-reflective',
      caracFr: 'Atténue les reflets · 0,7 % de réflexion',
      caracEn: 'Minimizes glare · 0.7% reflection',
      advFr: 'Améliore le confort visuel (écrans, conduite) et offre un rendu esthétique soigné',
      advEn: 'Enhances visual comfort (screens, driving) with refined aesthetics',
    },
    {
      propFr: 'Super-Hydrophobe',
      propEn: 'Super-Hydrophobic',
      caracFr: 'Repousse l’eau · Angle de contact de 110°',
      caracEn: 'Repels water · 110° contact angle',
      advFr: 'Facilite un nettoyage rapide et sans effort',
      advEn: 'Makes cleaning quick and effortless',
    },
    {
      propFr: 'Oléophobe',
      propEn: 'Oleophobic',
      caracFr: 'Empêche l’huile et la poussière d’adhérer',
      caracEn: 'Prevents oils and dust from adhering',
      advFr: 'Limite les traces et taches au quotidien',
      advEn: 'Reduces smudges and everyday marks',
    },
    {
      propFr: 'Antistatique',
      propEn: 'Antistatic',
      caracFr: 'Réduit la charge statique lors du nettoyage',
      caracEn: 'Reduces static charge during wiping',
      advFr: 'Simplifie l’entretien quotidien',
      advEn: 'Simplifies daily care',
    },
    {
      propFr: 'Vernis durci haute qualité',
      propEn: 'High-grade hard coat',
      caracFr: 'Flexible anti-craquelures, spécifique par indice',
      caracEn: 'Crack-resistant flexible coat tailored per index',
      advFr: 'Résistance durable à l’abrasion et élimination des écarts chromatiques',
      advEn: 'Lasting abrasion resistance and uniform chromatic clarity',
    },
    {
      propFr: 'Couleur de l’anti-reflet',
      propEn: 'Anti-reflective hue',
      caracFr: 'Achromatique (zéro teinte résiduelle)',
      caracEn: 'Achromatic (zero residual tint)',
      advFr: 'Rendu visuel pur, naturel et élégant sur verres blancs et solaires',
      advEn: 'Pure, natural look on both clear and tinted sun lenses',
    },
    {
      propFr: 'Couche anti-rotation',
      propEn: 'Anti-rotation layer',
      caracFr: 'Empêche le verre de tourner au montage',
      caracEn: 'Prevents lens slippage during edging',
      advFr: 'Sécurité et précision optimales au montage en atelier',
      advEn: 'Optimal workshop mounting security and axis precision',
    },
  ];

  const portfolioRows = [
    { labelFr: 'Transparence', labelEn: 'Transparency', vals: ['●●●●', '●●●●', '●●', '●●●', '●●●'] },
    { labelFr: 'Durabilité', labelEn: 'Durability', vals: ['●●●●', '●●●●', '●●●', '●●●', '●●'] },
    { labelFr: 'Anti-abrasion', labelEn: 'Scratch resistance', vals: ['●●●●', '●●●●', '●●●', '●●●', '●●'] },
    { labelFr: 'Antistatique', labelEn: 'Antistatic', vals: ['●●●', '●●●', '●●●', '●●●', '—'] },
    { labelFr: 'Hydrophobe', labelEn: 'Hydrophobic', vals: ['●●●●', '●●●●', '●●●', '●●●', '●●'] },
    { labelFr: 'Oléophobe', labelEn: 'Oleophobic', vals: ['●●●', '●●●', '●●●', '●●●', '●●●'] },
    { labelFr: 'Couche anti-rotation', labelEn: 'Anti-rotation layer', vals: ['✓', '✓', '✓', '✓', '✕'] },
    { labelFr: 'Couleur résiduelle', labelEn: 'Residual hue', vals: ['Achromatique', 'Bleu clair', 'Bleu violet', 'Vert', 'Vert'] },
  ];

  return (
    <>
      {/* ── SECTION 1: SUBLIME LA COULEUR, RÉVÈLE LE REGARD + COVER ───────── */}
      <section
        className="section-dark osve-section"
        data-header-theme="dark"
        aria-labelledby="achrome-tech-heading"
      >
        <div className="shell">
          <div className="osve-head">
            <div>
              <p className="eyebrow">
                <span className="eyebrow-rule" />
                {t('Traitement Anti-reflet Achrome® · Nouvelle génération', 'Achrome® Anti-Reflective · Next generation')}
              </p>
              <h2 id="achrome-tech-heading" className="cartier-serif-editorial osve-title">
                {t(
                  <>
                    Sublime la couleur,
                    <br />
                    <em>révèle le regard.</em>
                  </>,
                  <>
                    Elevates color,
                    <br />
                    <em>reveals the gaze.</em>
                  </>
                )}
              </h2>
            </div>
            <div className="osve-constat-list">
              <p className="osve-constat-item">
                {t(
                  'Achrome® est un traitement anti-reflet de nouvelle génération conçu pour préserver la neutralité du verre en éliminant toute couleur résiduelle.',
                  'Achrome® is a next-generation anti-reflective coating engineered to preserve pure lens neutrality by eliminating all residual color reflections.'
                )}
              </p>
              <p className="osve-constat-item">
                {t(
                  'Transparent sur les verres blancs, il sublime les teintes solaires sur tous les indices (1.50, Trilogy, Poly, 1.60, 1.67 et 1.74 — hors Origine France Garantie).',
                  'Crystal clear on white lenses, it enhances sun tints across all indices (1.50, Trilogy, Poly, 1.60, 1.67 and 1.74 — excluding Origine France Garantie).'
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
                src="/images/achrome/achrome-cover.webp?v=2"
                alt={t(
                  'Achrome Anti-reflet Ophtalmic Vision — Sublime la couleur, révèle le regard, absence de couleur résiduelle, réflexion proche de 0 %',
                  'Achrome Anti-Reflective Ophtalmic Vision — Near-zero reflection, zero residual color'
                )}
                loading="lazy"
                decoding="async"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ── SECTION 2: 8 COUCHES + COMPARATIF VERRES BLANCS & TEINTÉS ─────── */}
      <section
        className="section-ivory osve-section"
        data-header-theme="light"
        aria-labelledby="achrome-layers-heading"
      >
        <div className="shell">
          <div className="osve-benefits-head">
            <p className="eyebrow eyebrow--light">
              <span className="eyebrow-rule" />
              {t('Technologie achromatique · 8 couches', 'Achromatic technology · 8 layers')}
            </p>
            <h2 id="achrome-layers-heading" className="cartier-serif-editorial osve-title osve-title--light">
              {t(
                <>
                  Efface les reflets et <em>révèle la couleur.</em>
                </>,
                <>
                  Erases reflections and <em>reveals true color.</em>
                </>
              )}
            </h2>
          </div>

          <div className="csee-visual-stack">
            <div className="csee-light-frame csee-light-frame--bordered">
              <img
                src="/images/achrome/achrome-layers.webp"
                alt={t(
                  'Architecture multicouches Achrome : substrat organique, vernis haute performance, 8 couches anti-reflet et couche anti-rotation',
                  'Achrome multi-layer architecture: organic substrate, high-performance hard coat, 8 anti-reflective layers and anti-rotation layer'
                )}
                loading="lazy"
                decoding="async"
              />
            </div>

            <div className="blufence-duo-grid">
              <article className="osve-benefit-card">
                <span className="eyebrow eyebrow--light">{t('Verres blancs', 'Clear lenses')}</span>
                <h3 className="osve-benefit-title">{t('Pour une transparence exceptionnelle', 'For exceptional transparency')}</h3>
                <p className="cp-cat-desc">
                  {t(
                    'Avec Achrome®, le verre s’efface pour mieux laisser place au regard. Sans voile ni teinte résiduelle, il offre une clarté naturelle, élégante et discrète.',
                    'With Achrome®, the lens fades away to let the eyes shine. Free of haze or residual hue, it delivers natural, discreet optical clarity.'
                  )}
                </p>
              </article>

              <article className="osve-benefit-card">
                <span className="eyebrow eyebrow--light">{t('Verres teintés & solaires', 'Tinted & sun lenses')}</span>
                <h3 className="osve-benefit-title">{t('Pour une sublimation des couleurs', 'For elevated color richness')}</h3>
                <p className="cp-cat-desc">
                  {t(
                    'Sur les teintes solaires, Achrome® neutralise les reflets gênants sans altérer la couleur ni l’intensité du verre, mettant en valeur chaque nuance même sur les hauts indices.',
                    'On sun tints, Achrome® neutralizes distracting reflections without shifting lens color or intensity, enriching every shade even on high indices.'
                  )}
                </p>
              </article>
            </div>

            <div className="csee-light-frame csee-light-frame--bordered">
              <img
                src="/images/achrome/achrome-compare.webp"
                alt={t(
                  'Comparatif visuel traitement classique versus traitement Achrome sur verres blancs et verres teintés',
                  'Visual comparison of classic coating versus Achrome coating on clear lenses and tinted lenses'
                )}
                loading="lazy"
                decoding="async"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ── SECTION 3: CARACTÉRISTIQUES, PORTFOLIO GAMME & TESTS QUALITÉ ──── */}
      <section
        className="section-dark osve-section"
        data-header-theme="dark"
        aria-labelledby="achrome-specs-heading"
      >
        <div className="shell">
          <div className="csee-visual-stack">
            {/* Table 1: Caractéristiques & Avantages */}
            <div className="csee-matrix-card">
              <div className="csee-matrix-head">
                <span className="osve-panel-eyebrow">{t('Fiche technique Achrome®', 'Achrome® technical sheet')}</span>
                <h2 id="achrome-specs-heading" className="csee-matrix-title">
                  {t('Caractéristiques & avantages', 'Specifications & benefits')}
                </h2>
              </div>
              <div className="csee-table-wrap">
                <table className="csee-table">
                  <thead>
                    <tr>
                      <th scope="col" style={{ textAlign: 'left' }}>Achrome®</th>
                      <th scope="col" style={{ textAlign: 'left' }}>{t('Caractéristiques', 'Specifications')}</th>
                      <th scope="col" style={{ textAlign: 'left' }}>{t('Avantages', 'Benefits')}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {specRows.map((row, idx) => (
                      <tr key={idx}>
                        <th scope="row"><strong>{t(row.propFr, row.propEn)}</strong></th>
                        <td style={{ textAlign: 'left' }}>{t(row.caracFr, row.caracEn)}</td>
                        <td style={{ textAlign: 'left' }}>{t(row.advFr, row.advEn)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Table 2: Portfolio gamme Anti-reflet */}
            <div className="csee-matrix-card">
              <div className="csee-matrix-head">
                <span className="osve-panel-eyebrow">{t('Comparatif gamme', 'Portfolio comparison')}</span>
                <h3 className="csee-matrix-title">{t('Portfolio gamme Anti-reflet Ophtalmic', 'Ophtalmic Anti-Reflective Portfolio')}</h3>
              </div>
              <div className="csee-table-wrap">
                <table className="csee-table">
                  <thead>
                    <tr>
                      <th scope="col" style={{ textAlign: 'left' }}>{t('Traitement', 'Coating')}</th>
                      <th scope="col" style={{ color: 'var(--champagne)' }}>ACHROME®</th>
                      <th scope="col">SEACLEAR</th>
                      <th scope="col">BLUFENCE UV</th>
                      <th scope="col">PCC2</th>
                      <th scope="col">PHASIUM</th>
                    </tr>
                  </thead>
                  <tbody>
                    {portfolioRows.map((r, idx) => (
                      <tr key={idx}>
                        <th scope="row"><strong>{t(r.labelFr, r.labelEn)}</strong></th>
                        {r.vals.map((v, vi) => (
                          <td key={vi} className={vi === 0 ? 'is-colorsee-target' : ''}>{v}</td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="osve-warranty-text" style={{ marginTop: '1.15rem' }}>
                {t(
                  'Achrome® est disponible dans toutes nos gammes de verres de fabrication et sur tous les indices : 1.50, Trilogy, Poly, 1.60, 1.67 et 1.74. Non disponible en Origine France Garantie.',
                  'Achrome® is available across all custom-surfaced lens ranges and all indices: 1.50, Trilogy, Poly, 1.60, 1.67 and 1.74. Not available in Origine France Garantie.'
                )}
              </p>
            </div>

            {/* Quality Testing Lab Strip */}
            <div className="osve-warranty-box">
              <span className="osve-panel-eyebrow">{t('Qualité traitement', 'Coating quality control')}</span>
              <p className="osve-warranty-text">
                {t(
                  'Le traitement Achrome® est soumis à des tests de qualité rigoureux pour répondre aux normes les plus strictes en matière de résistance aux rayures, de transmission de la lumière, d’adhérence du revêtement et de clarté.',
                  'Achrome® undergoes rigorous quality testing to meet the strictest standards in scratch resistance, light transmission, coating adhesion and optical clarity.'
                )}
              </p>
              <div className="osve-surfacage-media">
                <img
                  src="/images/achrome/achrome-lab-tests.webp"
                  alt={t('Tests de qualité laboratoire du traitement anti-reflet Achrome', 'Laboratory quality control tests for Achrome anti-reflective coating')}
                  loading="lazy"
                  decoding="async"
                />
              </div>
            </div>
          </div>

          <p className="mind-ce-notice" style={{ marginTop: '2rem' }}>
            PLQ.ACHROME-09.2025-V1 · Ophtalmic Compagnie, Paris Nord 2, Villepinte.
          </p>
        </div>
      </section>
    </>
  );
}
