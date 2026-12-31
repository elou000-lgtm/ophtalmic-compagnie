import { useLocale } from '../i18n/LocaleContext';

const KINETIC_RANGE = [
  { name: 'Ophtalmic Kinetic HR+ 174', index: 'n 74' },
  { name: 'Ophtalmic Kinetic HR+ 167', index: 'n 67' },
  { name: 'Ophtalmic Kinetic HR+ 167 Cozylens', index: 'n 67' },
  { name: 'Ophtalmic Kinetic HR+ 167 Sunlite', index: 'n 67' },
  { name: 'Ophtalmic Kinetic HR+ 160', index: 'n 60' },
  { name: 'Ophtalmic Kinetic HR+ 160 Cozylens', index: 'n 60' },
  { name: 'Ophtalmic Kinetic HR+ 160 Transitions', index: 'n 60' },
  { name: 'Ophtalmic Kinetic HR+ 160 Sunlite', index: 'n 60' },
  { name: 'Ophtalmic Kinetic HR+ 160 PolarPlus', index: 'n 60' },
  { name: 'Ophtalmic Kinetic HR+ Poly', index: 'n 59' },
  { name: 'Ophtalmic Kinetic HR+ 154 Sunlite', index: 'n 54' },
  { name: 'Ophtalmic Kinetic HR+ 150', index: 'n 50' },
  { name: 'Ophtalmic Kinetic HR+ 150 UV 400', index: 'n 50' },
  { name: 'Ophtalmic Kinetic HR+ 150 Cozylens', index: 'n 50' },
  { name: 'Ophtalmic Kinetic HR+ 150 Transitions', index: 'n 50' },
  { name: 'Ophtalmic Kinetic HR+ 150 Acclimates', index: 'n 50' },
  { name: 'Ophtalmic Kinetic HR+ 150 PolarPlus', index: 'n 50' },
  { name: 'Ophtalmic Kinetic HR+ 150 Nupolar', index: 'n 50' },
  { name: 'Ophtalmic Kinetic HR+ Sun', index: 'n 50' },
];

export function KineticShowcaseSection() {
  const { t } = useLocale();

  const kpis = [
    {
      badge: t('Hauteur minimale', 'Minimum fitting height'),
      value: '17 mm',
      labelFr: '2 couloirs de progression (19 mm & 17 mm)',
      labelEn: '2 progression corridors (19 mm & 17 mm)',
      noteFr: 'Kinetic HR+ (19 mm) et Kinetic HR+ S (17 mm) pour s’adapter à chaque monture.',
      noteEn: 'Kinetic HR+ (19 mm) and Kinetic HR+ S (17 mm) to fit a wide range of frames.',
    },
    {
      badge: t('Design optimisé', 'Optimized design'),
      value: 'HR+',
      labelFr: 'Progressif Freeform atorique face arrière',
      labelEn: 'Back-surface atoric Freeform progressive',
      noteFr: 'Géométrie optimisée à la prescription, vision de loin dégagée et couloir VI élargi.',
      noteEn: 'Prescription-optimized geometry with wide distance vision and broadened intermediate corridor.',
    },
    {
      badge: t('Gamme complète', 'Full range'),
      value: '15',
      labelFr: 'Matériaux disponibles · Origine France Garantie',
      labelEn: 'Available materials · Origine France Garantie',
      noteFr: 'Du 1.50 au 1.74, Cozylens®, Transitions, PolarPlus, Nupolar & Sunlite (AFNOR Cert. 83956).',
      noteEn: 'From 1.50 to 1.74, Cozylens®, Transitions, PolarPlus, Nupolar & Sunlite (AFNOR Cert. 83956).',
    },
  ];

  return (
    <>
      {/* ── SECTION 1: LE PROGRESSIF DYNAMIQUE EN HAUTE RÉSOLUTION ────────── */}
      <section
        className="section-dark osve-section"
        data-header-theme="dark"
        aria-labelledby="kinetic-tech-heading"
      >
        <div className="shell">
          <div className="osve-head">
            <div>
              <p className="eyebrow">
                <span className="eyebrow-rule" />
                {t('Verre progressif Freeform optimisé · Kinetic HR+', 'Optimized Freeform progressive · Kinetic HR+')}
              </p>
              <h2 id="kinetic-tech-heading" className="cartier-serif-editorial osve-title">
                {t(
                  <>
                    Le progressif dynamique
                    <br />
                    <em>en Haute Résolution.</em>
                  </>,
                  <>
                    The dynamic progressive
                    <br />
                    <em>in High Resolution.</em>
                  </>
                )}
              </h2>
            </div>
            <div className="osve-constat-list">
              <p className="osve-constat-item">
                {t(
                  'Ophtalmic Kinetic HR+ est un verre progressif accessible au plus grand nombre. Sa géométrie Freeform atorique face arrière optimisée à la prescription offre des champs de vision de loin dégagés et une adaptation facile et rapide.',
                  'Ophtalmic Kinetic HR+ is an accessible Freeform progressive lens with back-surface atoric prescription optimization, delivering wide distance fields and fast, effortless adaptation.'
                )}
              </p>
              <p className="osve-constat-item">
                {t(
                  'Son couloir de progression élargi apporte un confort visuel et une ergonomie renforcés aux porteurs sollicitant beaucoup leur vision intermédiaire et les écrans.',
                  'Its broadened progression corridor provides enhanced visual comfort and ergonomics for wearers relying heavily on intermediate vision and digital screens.'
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
            <div className="osve-fatigue-media" style={{ aspectRatio: 'auto', alignSelf: 'center' }}>
              <img
                src="/images/kinetic/kinetic-portrait.webp?v=2"
                alt={t(
                  'Ophtalmic Kinetic HR+ — Verre progressif dynamique disponible en fabrication française Origine France Garantie',
                  'Ophtalmic Kinetic HR+ — Dynamic progressive lens available in Origine France Garantie French manufacturing'
                )}
                loading="lazy"
                decoding="async"
                style={{ height: 'auto' }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* ── SECTION 2: BÉNÉFICES & INFORMATIONS TECHNIQUES + SCHÉMA GRAVURES */}
      <section
        className="section-ivory osve-section"
        data-header-theme="light"
        aria-labelledby="kinetic-info-heading"
      >
        <div className="shell">
          <div className="osve-benefits-grid" style={{ marginBottom: 'clamp(1.75rem, 3vw, 2.5rem)' }}>
            <article className="osve-benefit-card">
              <span className="eyebrow eyebrow--light">{t('Design atorique face arrière', 'Back-surface atoric design')}</span>
              <h3 id="kinetic-info-heading" className="osve-benefit-title">
                {t('Le progressif dynamique & accessible', 'Dynamic & accessible progressive')}
              </h3>
              <ul className="osve-check-list">
                <li>{t('Design particulièrement dégagé en vision de loin et doux en périphérie', 'Wide distance vision with gentle peripheral softening')}</li>
                <li>{t('Vision dynamique performante et niveau réduit d’aberrations', 'High-performance dynamic vision with reduced aberrations')}</li>
                <li>{t('Confort visuel immédiat aux nouveaux comme aux anciens porteurs de progressifs', 'Immediate visual comfort for both first-time and experienced wearers')}</li>
                <li>{t('Simplicité d’adaptation et d’utilisation au quotidien', 'Effortless everyday adaptation and use')}</li>
              </ul>
            </article>

            <article className="osve-benefit-card">
              <span className="eyebrow eyebrow--light">{t('Couloir élargi', 'Broadened corridor')}</span>
              <h3 className="osve-benefit-title">{t('Performance renforcée en VI', 'Enhanced intermediate performance')}</h3>
              <ul className="osve-check-list">
                <li>{t('Vision plus large et plus stable en zone intermédiaire', 'Wider, more stable intermediate viewing zone')}</li>
                <li>{t('Meilleure ergonomie visuelle face à l’écran', 'Improved visual ergonomics at computer screens')}</li>
                <li>{t('2 hauteurs de montage : Kinetic HR+ (19 mm) et Kinetic HR+ S (17 mm)', '2 fitting heights: Kinetic HR+ (19 mm) and Kinetic HR+ S (17 mm)')}</li>
                <li>{t('Diamètre décentré ovalisé max 75/80 (option diamètre rond gratuite) · Disponible en pack', 'Max 75/80 ovalized decentered diameter (free round option) · Available in packs')}</li>
              </ul>
            </article>

            <article className="osve-benefit-card">
              <span className="eyebrow eyebrow--light">{t('Repérage & gravures', 'Markings & engravings')}</span>
              <h3 className="osve-benefit-title">{t('Schéma de montage', 'Mounting diagram')}</h3>
              <div className="osve-surfacage-media" style={{ background: '#ffffff', padding: '0.5rem' }}>
                <img
                  src="/images/kinetic/kinetic-gravures-schema.webp"
                  alt={t(
                    'Schéma technique de gravures et hauteurs de montage Ophtalmic Kinetic HR+ (34 mm, 4 mm, 13 ou 15 mm)',
                    'Ophtalmic Kinetic HR+ technical engraving and mounting diagram (34 mm, 4 mm, 13 or 15 mm)'
                  )}
                  loading="lazy"
                  decoding="async"
                />
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* ── SECTION 3: GAMME & GRAVURES (15 MATÉRIAUX) + GARANTIES ────────── */}
      <section
        className="section-dark osve-section"
        data-header-theme="dark"
        aria-labelledby="kinetic-range-heading"
      >
        <div className="shell">
          <div className="csee-visual-stack">
            <div className="csee-matrix-card">
              <div className="csee-matrix-head">
                <span className="osve-panel-eyebrow">{t('Gamme et gravures · 15 matériaux', 'Range & engravings · 15 materials')}</span>
                <h2 id="kinetic-range-heading" className="csee-matrix-title">
                  {t('Tableau complet Ophtalmic Kinetic HR+', 'Complete Ophtalmic Kinetic HR+ matrix')}
                </h2>
              </div>
              <div className="csee-table-wrap">
                <table className="csee-table">
                  <thead>
                    <tr>
                      <th scope="col" style={{ textAlign: 'left' }}>{t('Progressif optimisé', 'Optimized progressive')}</th>
                      <th scope="col">{t('Repérage axial', 'Axial marking')}</th>
                      <th scope="col">{t('Sigle nasal', 'Nasal engraving')}</th>
                      <th scope="col">{t('Sigle temporal (Add.)', 'Temporal (Add.)')}</th>
                      <th scope="col">{t('Indice', 'Index')}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {KINETIC_RANGE.map((row) => (
                      <tr key={row.name}>
                        <th scope="row"><strong>{row.name}</strong></th>
                        <td>O &nbsp; O</td>
                        <td>K {t('ou', 'or')} KS</td>
                        <td>250</td>
                        <td>{row.index}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="osve-warranty-box">
              <span className="osve-panel-eyebrow">{t('Carte porteur & garantie', 'Wearer Card & warranty')}</span>
              <ul className="osve-tech-list">
                <li>{t('Garantie d’adaptation de 3 mois', '3-month adaptation guarantee')}</li>
                <li>{t('Livrés avec une carte porteur digitale (ou physique sur les verres Origine France Garantie — AFNOR Cert. 83956) certifiant leur origine, les paramètres de l’équipement et les coordonnées de l’opticien', 'Delivered with a digital Wearer Card (or physical card for Origine France Garantie — AFNOR Cert. 83956) certifying origin, equipment parameters and optician details')}</li>
                <li>{t('Disponible avec tous traitements et avec l’antireflet Blufence UV en indices 1.50, 1.60 et 1.67', 'Available with all coatings and Blufence UV anti-reflective in indices 1.50, 1.60 and 1.67')}</li>
                <li>{t('Les traitements super antireflet PCC2, Gretalys et Blufence UV sont garantis 3 ans', 'Super anti-reflective coatings PCC2, Gretalys and Blufence UV carry a 3-year warranty')}</li>
              </ul>
            </div>
          </div>

          <p className="mind-ce-notice" style={{ marginTop: '2rem' }}>
            {t(
              'Les verres Ophtalmic Kinetic HR+ sont des dispositifs médicaux de classe I qui portent le marquage CE et qui sont destinés à corriger certaines amétropies et la presbytie. Dispositifs remboursables partiellement par les organismes d’assurance maladie lorsqu’ils sont délivrés suite à une prescription médicale valide. Fabricant : Ophtalmic Compagnie. PLA-KINETIC.2021-12.2020-V3.',
              'Ophtalmic Kinetic HR+ lenses are Class I CE-marked medical devices intended to correct refractive errors and presbyopia. Partially reimbursable by health insurance when dispensed with a valid medical prescription. Manufacturer: Ophtalmic Compagnie. PLA-KINETIC.2021-12.2020-V3.'
            )}
          </p>
        </div>
      </section>
    </>
  );
}
