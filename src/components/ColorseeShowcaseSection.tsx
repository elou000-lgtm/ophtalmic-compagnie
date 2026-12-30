import { useLocale } from '../i18n/LocaleContext';
import { IshiharaTestSection } from './IshiharaTestSection';

interface ColorseeShowcaseSectionProps {
  onNavigateTo?: (selector: string) => void;
}

export function ColorseeShowcaseSection({ onNavigateTo }: ColorseeShowcaseSectionProps) {
  const { t } = useLocale();

  const adaptationTips = [
    {
      num: '01',
      fr: 'Les verres Ophtalmic Colorsee® sont spécifiquement conçus pour améliorer la perception des couleurs chez les daltoniens protanomal et deutéranomal, et ne sont pas recommandés pour d’autres types de daltonisme.',
      en: 'Ophtalmic Colorsee® lenses are specifically designed to enhance color perception for protanomalous and deuteranomalous wearers, and are not recommended for other types of color vision deficiency.',
    },
    {
      num: '02',
      fr: 'L’adaptation aux verres Ophtalmic Colorsee® peut nécessiter jusqu’à 15 jours.',
      en: 'Adapting to Ophtalmic Colorsee® lenses may take up to 15 days.',
    },
    {
      num: '03',
      fr: 'Pour de meilleurs résultats, il est conseillé de porter les verres Ophtalmic Colorsee® aussi souvent que possible pendant la journée afin de favoriser l’adaptation, sans les retirer occasionnellement.',
      en: 'For optimal results, wear Ophtalmic Colorsee® lenses as consistently as possible throughout the day to support adaptation rather than removing them intermittently.',
    },
    {
      num: '04',
      fr: 'Les verres Ophtalmic Colorsee® pouvant avoir un impact sur la vision de nuit, il est conseillé de les porter exclusivement pendant la journée.',
      en: 'Because Ophtalmic Colorsee® lenses may affect night vision, they are recommended for daytime wear only.',
    },
  ];

  return (
    <>
      {/* ── SECTION 1: QU'EST-CE QUE LE DALTONISME & VISION DALTONIEN ─────── */}
      <section
        className="section-dark osve-section"
        data-header-theme="dark"
        aria-labelledby="csee-daltonisme-heading"
      >
        <div className="shell">
          <div className="osve-ref-banner">
            <img
              src="/images/colorsee/bannertop.webp"
              alt={t(
                'Ophtalmic Colorsee — Verres pour daltoniens, améliore la vision des couleurs',
                'Ophtalmic Colorsee — Color-blindness lenses improving color perception'
              )}
              loading="lazy"
              decoding="async"
            />
          </div>

          <div className="osve-head">
            <div>
              <p className="eyebrow">
                <span className="eyebrow-rule" />
                {t('Comprendre le daltonisme · 8 % des hommes, 0,45 % des femmes*', 'Understanding color blindness · 8% of men, 0.45% of women*')}
              </p>
              <h2 id="csee-daltonisme-heading" className="cartier-serif-editorial osve-title">
                {t(
                  <>
                    Améliorer la vision des couleurs <em>pour les daltoniens.</em>
                  </>,
                  <>
                    Enhancing color perception <em>for color-blind wearers.</em>
                  </>
                )}
              </h2>
            </div>
            <div className="osve-constat-list">
              <p className="osve-constat-item">
                {t(
                  'Le daltonisme est une dyschromatopsie : un trouble de la vision des couleurs lié à une déficience ou à l’absence d’un ou plusieurs des trois types de cônes (rouge, vert, bleu). On distingue trois groupes : les dichromates, les trichromates anormaux et les achromates.',
                  'Color blindness (dyschromatopsia) arises when one or more of the eye’s three cone types (red, green, blue) are deficient or absent — categorized into dichromats, anomalous trichromats and achromats.'
                )}
              </p>
              <p className="osve-constat-item">
                {t(
                  'Les verres Ophtalmic Colorsee® ciblent les deux formes les plus fréquentes : protanomal et deutéranomal. Le test d’Ishihara (38 planches colorées) permet d’identifier le type et le degré du trouble afin de proposer la solution la plus adaptée.',
                  'Ophtalmic Colorsee® lenses target the two most common forms: protanomaly and deuteranomaly. The 38-plate Ishihara test identifies the type and degree of deficiency to recommend the right lens.'
                )}
              </p>
            </div>
          </div>

          <div className="csee-visual-stack">
            <div className="csee-light-frame">
              <img
                src="/images/colorsee/tableau_daltonisme.webp"
                alt={t('Tableau des différents types de daltonisme', 'Chart of color vision deficiency types')}
                loading="lazy"
                decoding="async"
                style={{ maxWidth: '760px', marginInline: 'auto' }}
              />
            </div>
            <div className="csee-light-frame">
              <img
                src="/images/colorsee/vision_daltonisme.webp"
                alt={t('Comparaison de la vision normale, protanomale et deutéranomale', 'Comparison of normal, protanomalous and deuteranomalous vision')}
                loading="lazy"
                decoding="async"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ── INTERACTIVE ISHIHARA TEST ─────────────────────────────────────── */}
      <IshiharaTestSection onNavigateTo={onNavigateTo} />

      {/* ── SECTION 2: LA SOLUTION COLORSEE (4 VERRES & TRAITEMENTS) ──────── */}
      <section
        className="section-ivory osve-section"
        data-header-theme="light"
        aria-labelledby="csee-solution-heading"
      >
        <div className="shell">
          <div className="csee-split-grid">
            <div className="csee-split-copy">
              <p className="eyebrow eyebrow--light">
                <span className="eyebrow-rule" />
                {t('La solution Ophtalmic Colorsee®', 'The Ophtalmic Colorsee® solution')}
              </p>
              <h2 id="csee-solution-heading" className="cartier-serif-editorial osve-title osve-title--light">
                {t(
                  <>
                    2 versions, 2 teintes : <em>intérieur et extérieur.</em>
                  </>,
                  <>
                    2 versions, 2 tints: <em>indoor and outdoor.</em>
                  </>
                )}
              </h2>
              <p className="cp-cat-desc">
                {t(
                  'Disponibles en verres de stock plan, en clips, ainsi qu’en verres de fabrication unifocal et progressif, les verres Ophtalmic Colorsee® se déclinent en version intérieur et extérieur (2 teintes chacune).',
                  'Available as plano stock lenses, clip-ons, and custom-surfaced single-vision and progressive lenses, Ophtalmic Colorsee® comes in both indoor and outdoor versions (2 tints each).'
                )}
              </p>
              <ul className="osve-check-list">
                <li>{t('Traitement durci améliorant la résistance aux rayures', 'Hard coating improving scratch resistance')}</li>
                <li>{t('Traitement antireflets oléophobe et hydrophobe intégré', 'Integrated oleophobic and hydrophobic anti-reflective coating')}</li>
                <li>{t('Protection complète contre les UV — bloque 100 % des UVA et UVB', 'Complete UV protection — blocks 100% of UVA and UVB')}</li>
                <li>{t('Garantie d’adaptation de 3 mois sur Ophtalmic Colorsee-P', '3-month adaptation guarantee on Ophtalmic Colorsee-P')}</li>
              </ul>
            </div>

            <div className="csee-light-frame csee-light-frame--bordered">
              <img
                src="/images/colorsee/4verres.webp"
                alt={t('Les 4 verres Ophtalmic Colorsee : versions intérieur et extérieur en 2 teintes', 'The 4 Ophtalmic Colorsee lenses: indoor and outdoor versions in 2 tints')}
                loading="lazy"
                decoding="async"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ── SECTION 3: COMMENT FONCTIONNENT LES VERRES COLORSEE ───────────── */}
      <section
        className="section-white osve-section"
        data-header-theme="light"
        aria-labelledby="csee-how-heading"
      >
        <div className="shell">
          <div className="osve-benefits-head">
            <p className="eyebrow eyebrow--light">
              <span className="eyebrow-rule" />
              {t('Principe optique · Filtration sélective', 'Optical principle · Selective wavelength filtering')}
            </p>
            <h2 id="csee-how-heading" className="cartier-serif-editorial osve-title osve-title--light">
              {t(
                <>
                  Comment fonctionnent <em>les verres Colorsee® ?</em>
                </>,
                <>
                  How do <em>Colorsee® lenses work?</em>
                </>
              )}
            </h2>
          </div>

          <div className="blufence-duo-grid" style={{ marginBottom: 'clamp(1.5rem, 3vw, 2.5rem)' }}>
            <article className="blufence-duo-card">
              <div className="blufence-duo-media">
                <img
                  src="/images/colorsee/nano.webp"
                  alt={t('Sensibilité spectrale des cônes S (bleu), M (vert) et L (rouge)', 'Spectral sensitivity of S (blue), M (green) and L (red) retinal cones')}
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <h3 className="blufence-duo-title">{t('Les trois types de cônes (S, M, L)', 'The three cone types (S, M, L)')}</h3>
              <p className="blufence-duo-desc">
                {t(
                  'La rétine possède trois familles de cônes sensibles respectivement à la lumière bleue (S), verte (M) et rouge (L). Chez les personnes protanomales ou deutéranomales, le chevauchement excessif des cônes verts et rouges crée une confusion entre ces teintes.',
                  'The retina contains three cone types tuned to blue (S), green (M) and red (L) light. In protanomaly and deuteranomaly, excessive overlap between green and red cone sensitivity causes confusion between those hues.'
                )}
              </p>
            </article>

            <article className="blufence-duo-card">
              <div className="blufence-duo-media">
                <img
                  src="/images/colorsee/sun.webp"
                  alt={t('Spectre solaire et perception des couleurs par la rétine', 'Sunlight spectrum and retinal color perception')}
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <h3 className="blufence-duo-title">{t('Réflexion spectrale & couleur perçue', 'Spectral reflection & perceived color')}</h3>
              <p className="blufence-duo-desc">
                {t(
                  'Un objet jaune absorbe la partie bleue du spectre solaire et réfléchit une combinaison de rouge et de vert, stimulant conjointement les cônes M et L dans la rétine.',
                  'A yellow object absorbs the blue part of sunlight and reflects a combination of red and green, stimulating both M and L cones simultaneously.'
                )}
              </p>
            </article>
          </div>

          <div className="blufence-duo-grid">
            <article className="blufence-duo-card">
              <div className="blufence-duo-media">
                <img
                  src="/images/colorsee/fraise.webp"
                  alt={t('Vision d’une fraise sans Colorsee : stimulation simultanée des cônes vert et rouge', 'Viewing a strawberry without Colorsee: overlapping green and red cone stimulation')}
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <h3 className="blufence-duo-title">{t('Sans Colorsee®', 'Without Colorsee®')}</h3>
              <p className="blufence-duo-desc">
                {t(
                  'Face à une fraise rouge, les cônes verts et rouges d’un porteur protanomal ou deutéranomal sont stimulés simultanément : la fraise peut alors être perçue jaune ou terne.',
                  'When viewing a red strawberry, both green and red cones fire simultaneously in protanomalous or deuteranomalous eyes, making the strawberry appear yellow or muted.'
                )}
              </p>
            </article>

            <article className="blufence-duo-card">
              <div className="blufence-duo-media">
                <img
                  src="/images/colorsee/fraise2.webp"
                  alt={t('Vision d’une fraise avec Colorsee : filtration sélective et contraste accentué', 'Viewing a strawberry with Colorsee: selective filtering and enhanced contrast')}
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <h3 className="blufence-duo-title">{t('Avec Colorsee®', 'With Colorsee®')}</h3>
              <p className="blufence-duo-desc">
                {t(
                  'Colorsee® filtre sélectivement les longueurs d’onde situées dans la zone de chevauchement, accentuant le contraste entre les teintes pour discerner des nuances jusque-là imperceptibles.',
                  'Colorsee® selectively filters wavelengths in the overlap zone, sharpening color contrast so wearers can distinguish nuances that were previously indistinguishable.'
                )}
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* ── SECTION 4: 4 CONSEILS D'ADAPTATION & COFFRET + NOTICE CE ─────── */}
      <section
        className="section-dark osve-section"
        data-header-theme="dark"
        aria-labelledby="csee-tips-heading"
      >
        <div className="shell">
          <div className="osve-cozy-banner">
            <div className="osve-cozy-copy">
              <p className="eyebrow">
                <span className="eyebrow-rule" />
                {t('Conseils d’adaptation', 'Adaptation guidelines')}
              </p>
              <h2 id="csee-tips-heading" className="cartier-serif-editorial osve-cozy-title">
                {t(
                  <>
                    Bien réussir son adaptation
                    <br />
                    <em>aux verres Colorsee®.</em>
                  </>,
                  <>
                    Getting the most out of
                    <br />
                    <em>Colorsee® lenses.</em>
                  </>
                )}
              </h2>
              <div className="csee-tips-list">
                {adaptationTips.map((tip) => (
                  <div key={tip.num} className="csee-tip-row">
                    <span className="csee-tip-num">{tip.num}</span>
                    <p className="csee-tip-text">{t(tip.fr, tip.en)}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="osve-warranty-box">
              <span className="osve-panel-eyebrow">
                {t('Coffret d’essai & accompagnement opticien', 'Trial kit & optician support')}
              </span>
              <div className="osve-card-media">
                <img
                  src="/images/colorsee/boite.webp"
                  alt={t('Coffret Ophtalmic Colorsee pour essais en magasin', 'Ophtalmic Colorsee in-store trial kit')}
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <p className="osve-warranty-text">
                {t(
                  'Demandez conseil à un opticien partenaire Ophtalmic Colorsee® pour réaliser un test d’Ishihara et essayer les teintes intérieur et extérieur adaptées à votre profil.',
                  'Consult an Ophtalmic Colorsee® partner optician to take an Ishihara test and try the indoor and outdoor tints suited to your profile.'
                )}
              </p>
            </div>
          </div>

          <p className="mind-ce-notice" style={{ marginTop: '2.25rem' }}>
            {t(
              'Les verres Ophtalmic ColorSee sont des dispositifs médicaux de classe I qui portent le marquage CE et qui sont destinés à corriger certaines amétropies et la presbytie. Dispositifs remboursables partiellement par les organismes d’assurance maladie lorsqu’ils sont délivrés suite à une prescription médicale valide. Fabricant : Ophtalmic Compagnie.',
              'Ophtalmic ColorSee lenses are Class I CE-marked medical devices intended to correct refractive errors and presbyopia. Partially reimbursable by health insurance when dispensed with a valid medical prescription. Manufacturer: Ophtalmic Compagnie.'
            )}
          </p>
        </div>
      </section>
    </>
  );
}
