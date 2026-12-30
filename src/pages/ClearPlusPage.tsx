import { useLocale } from '../i18n/LocaleContext';

interface ClearPlusPageProps {
  onNavigateTo: (selector: string) => void;
}

export function ClearPlusPage({ onNavigateTo }: ClearPlusPageProps) {
  const { t } = useLocale();

  const categories = [
    {
      num: '01',
      title: t('Sacs opticiens', 'Optical Shopping Bags'),
      tag: t('Kraft · Gris · Blanc · Noir', 'Kraft · Grey · White · Black'),
      image: '/images/clearplus/cat-01-sacs.webp',
      desc: t(
        'Des sacs papier élégants et résistants, déclinés en plusieurs teintes sobres, disponibles en version neutre ou personnalisés au nom de votre magasin.',
        'Refined, durable paper shopping bags in curated neutral shades, available unbranded or custom-printed with your store identity.'
      ),
    },
    {
      num: '02',
      title: t('Étuis à lunettes', 'Eyewear Cases'),
      tag: t('Rigides · Velours · Souples', 'Hard-Shell · Velvet · Soft'),
      image: '/images/clearplus/cat-02-etuis.webp',
      desc: t(
        'Des étuis protecteurs aux finitions soignées — toucher velours, coques rigides ou formats étuis-pochettes — pensés pour accompagner chaque équipement optique et solaire.',
        'Protective cases with refined finishes — velvet-touch, hard-shell, and slim pouch formats — crafted to accompany every optical and sun frame.'
      ),
    },
    {
      num: '03',
      title: t('Sprays nettoyants', 'Lens Cleaning Sprays'),
      tag: t('Flacons comptoir & poche', 'Countertop & Pocket Sprays'),
      image: '/images/clearplus/cat-03-sprays.webp?v=2',
      desc: t(
        'Des sprays nettoyants adaptés à tous les verres et traitements antireflets, proposés en flacons classiques ou en formats de poche colorés faciles à emporter.',
        'Cleaning sprays suitable for all ophthalmic lenses and anti-reflective coatings, offered in classic bottles and colorful pocket formats.'
      ),
    },
    {
      num: '04',
      title: t('Chiffonnettes & microfibres', 'Microfiber Cloths & Wipes'),
      tag: t('Unis · Imprimés · Personnalisables', 'Solid · Patterned · Custom'),
      image: '/images/clearplus/cat-04-microfibres.webp?v=2',
      desc: t(
        'Des chiffonnettes et essuie-verres en microfibre haute densité — unis, à motifs ou imprimés à vos couleurs — complétés par des lingettes individuelles prêtes à l’emploi.',
        'High-density microfiber cloths — solid, patterned, or custom-branded — complemented by individually wrapped ready-to-use lens wipes.'
      ),
    },
  ];

  const complementaryFamilies = [
    {
      num: '05',
      title: t('Chaînes à lunettes', 'Eyewear Chains'),
      tag: t('Cordons · Métal · Acétate', 'Cords · Metal · Acetate'),
      desc: t(
        'Des chaînes et cordons à lunettes élégants et confortables pour accompagner et sécuriser chaque monture optique ou solaire au quotidien.',
        'Refined, comfortable eyewear chains and cords designed to secure and elevate optical and sun frames every day.'
      ),
    },
    {
      num: '06',
      title: t('Rangement', 'Optical Storage'),
      tag: t('Plateaux · Boîtes & coffrets', 'Trays · Boxes & Organizers'),
      desc: t(
        'Des solutions de rangement pensées pour l’organisation en magasin et à l’atelier : plateaux, boîtes et coffrets dédiés à vos collections de montures.',
        'Practical storage solutions tailored for store and workshop organization: trays, boxes, and cases for your frame collections.'
      ),
    },
    {
      num: '07',
      title: t('Standers', 'Display Stands'),
      tag: t('Vitrine · Comptoir · Table de vente', 'Window · Counter · Merchandising'),
      desc: t(
        'Des standers et présentoirs au design épuré pour mettre en valeur vos montures en vitrine, sur table de vente ou au comptoir.',
        'Clean, architectural display stands crafted to showcase your frames in store windows, on dispensing tables, or at the counter.'
      ),
    },
  ];

  const scrollToRange = () => {
    document.getElementById('clearplus-accessoires')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="cp-page">
      {/* ── HERO ── */}
      <header className="cp-hero" data-header-theme="dark">
        <div className="cp-hero-glow" aria-hidden="true" />
        <div className="shell cp-hero-inner">
          <div className="cp-hero-topbar">
            <button
              type="button"
              className="article-back-btn"
              onClick={() => onNavigateTo('/')}
            >
              <span aria-hidden="true">←</span>
              <span>{t('Retour à l’accueil', 'Back to home')}</span>
            </button>
            <span className="cp-hero-kicker">
              {t('Ophtalmic Compagnie · Accessoires optiques', 'Ophtalmic Compagnie · Optical Accessories')}
            </span>
          </div>

          <div className="cp-hero-grid">
            <div className="cp-hero-copy">
              <img
                src="/images/clearplus/clearplus-logo-white.png"
                alt="Ophtalmic ClearPlus®"
                className="cp-hero-logo"
              />

              <h1 className="cartier-serif-editorial cp-hero-title">
                {t(
                  <>
                    Les accessoires complémentaires qui signent <em>votre magasin.</em>
                  </>,
                  <>
                    Complementary accessories that define <em>your practice.</em>
                  </>
                )}
              </h1>

              <p className="cp-hero-lead">
                {t(
                  'Au-delà des verres, des lentilles, des montures et de l’instrumentation, Ophtalmic Compagnie accompagne les professionnels de la vue avec Ophtalmic ClearPlus® : une offre complète d’accessoires et de matériel point de vente — sacs, étuis, sprays, chiffonnettes, chaînes à lunettes, rangement et standers — en version classique ou personnalisée à l’image de votre enseigne.',
                  'Beyond lenses, contact lenses, frames, and instrumentation, Ophtalmic Compagnie supports eye care professionals with Ophtalmic ClearPlus®: a complete range of accessories and point-of-sale essentials — bags, cases, sprays, microfiber cloths, eyewear chains, storage, and display stands — in classic neutral editions or custom-branded to reflect your store.'
                )}
              </p>

              <div className="cp-hero-actions">
                <a
                  href="https://www.ophtalmic-espace.fr/EspaceClient/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="cta-luxury"
                >
                  <span>{t('Commander sur E-SPACE', 'Order on E-SPACE')}</span>
                  <span className="cta-arrow" aria-hidden="true">↗</span>
                </a>

                <button
                  type="button"
                  className="news-action-ghost"
                  onClick={scrollToRange}
                >
                  <span>{t('Découvrir la gamme', 'Explore the range')}</span>
                  <span aria-hidden="true">↓</span>
                </button>
              </div>
            </div>

            <div className="cp-hero-visual">
              <img
                src="/images/clearplus/clearplus-hero.webp?v=3"
                alt={t(
                  'Collection d’accessoires optiques Ophtalmic ClearPlus : sac, étui, sprays nettoyants et microfibre',
                  'Ophtalmic ClearPlus optical accessories collection: bag, case, cleaning sprays and microfiber cloth'
                )}
                loading="eager"
                decoding="async"
              />
            </div>
          </div>
        </div>
      </header>

      {/* ── SECTION 1: LES 4 FAMILLES D'ACCESSOIRES ── */}
      <section
        id="clearplus-accessoires"
        className="section-white cp-section"
        data-header-theme="light"
      >
        <div className="shell">
          <div className="cp-section-head">
            <div className="eyebrow eyebrow--light">
              <span className="eyebrow-rule" />
              {t('01 · L’univers ClearPlus®', '01 · The ClearPlus® Universe')}
            </div>
            <h2 className="cartier-serif-editorial cp-section-title">
              {t(
                <>
                  Chaque détail compte au moment de la <em>remise en magasin.</em>
                </>,
                <>
                  Every detail matters at the moment of <em>dispensing.</em>
                </>
              )}
            </h2>
          </div>

          <div className="cp-cat-grid">
            {categories.map((cat) => (
              <article key={cat.num} className="cp-cat-card">
                <div className="cp-cat-media">
                  <img
                    src={cat.image}
                    alt={`${cat.title} — Ophtalmic ClearPlus®`}
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <div className="cp-cat-body">
                  <div className="cp-cat-top">
                    <span className="cp-cat-tag">{cat.tag}</span>
                  </div>
                  <h3 className="cp-cat-title">{cat.title}</h3>
                  <p className="cp-cat-desc">{cat.desc}</p>
                </div>
              </article>
            ))}
          </div>

          <div className="cp-extra-block">
            <div className="cp-extra-head">
              <span className="eyebrow eyebrow--light">
                <span className="eyebrow-rule" />
                {t('Et aussi pour équiper votre magasin', 'Also for Your Optical Store')}
              </span>
            </div>
            <div className="cp-extra-grid">
              {complementaryFamilies.map((item) => (
                <article key={item.num} className="cp-extra-card">
                  <div className="cp-cat-top">
                    <span className="cp-cat-tag">{item.tag}</span>
                  </div>
                  <h3 className="cp-extra-title">{item.title}</h3>
                  <p className="cp-cat-desc">{item.desc}</p>
                </article>
              ))}
            </div>
            <div className="cp-extra-cta-row">
              <a
                href="https://www.ophtalmic-espace.fr/EspaceClient/"
                target="_blank"
                rel="noopener noreferrer"
                className="cta-luxury cta-luxury--dark"
              >
                <span>{t('Découvrir toute la gamme sur E-SPACE', 'Explore the full range on E-SPACE')}</span>
                <span className="cta-arrow" aria-hidden="true">↗</span>
              </a>
              <button
                type="button"
                className="cp-dual-cta"
                onClick={() => onNavigateTo('/contact')}
              >
                <span>{t('Demander un devis personnalisé', 'Request a custom quote')}</span>
                <span aria-hidden="true">→</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ── SECTION 2: PERSONNALISABLE VS CLASSIQUE ── */}
      <section className="section-ivory cp-section" data-header-theme="light">
        <div className="shell">
          <div className="cp-section-head">
            <div className="eyebrow eyebrow--light">
              <span className="eyebrow-rule" />
              {t('02 · Deux approches sur mesure', '02 · Two Tailored Approaches')}
            </div>
            <h2 className="cartier-serif-editorial cp-section-title">
              {t(
                <>
                  Personnalisés à votre image ou <em>classiques &amp; prêts à équiper.</em>
                </>,
                <>
                  Custom-branded to your store or <em>classic &amp; ready to dispense.</em>
                </>
              )}
            </h2>
          </div>

          <div className="cp-dual-grid">
            <article className="cp-dual-card cp-dual-card--dark">
              <span className="eyebrow eyebrow--dark">
                {t('Identité point de vente', 'Store Identity')}
              </span>
              <h3 className="cp-dual-title">
                {t('Produits personnalisables', 'Customizable Products')}
              </h3>
              <p className="cp-dual-desc">
                {t(
                  'Faites rayonner votre enseigne au quotidien auprès de chaque porteur : sacs, étuis, microfibres et sprays imprimés avec votre logo et vos codes visuels, avec un accompagnement dédié pour la mise en page graphique.',
                  'Extend your store identity into every wearer’s daily routine: bags, cases, microfiber cloths, and sprays custom-printed with your logo and visual guidelines, backed by dedicated graphic layout support.'
                )}
              </p>
              <div className="cp-dual-media">
                <img
                  src="/images/clearplus/clearplus-personnalisation.webp?v=2"
                  alt={t(
                    'Exemple de personnalisation Ophtalmic ClearPlus : sac, étui velours, microfibre et spray marqués au logo de votre magasin avec nuancier de teintes',
                    'Ophtalmic ClearPlus customization example: bag, velvet case, microfiber cloth and spray custom-printed with your store logo alongside color swatches'
                  )}
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <button
                type="button"
                className="cp-dual-cta cp-dual-cta--light"
                onClick={() => onNavigateTo('/contact')}
              >
                <span>{t('Demander un accompagnement personnalisé', 'Request custom branding support')}</span>
                <span aria-hidden="true">→</span>
              </button>
            </article>

            <article className="cp-dual-card cp-dual-card--light">
              <span className="eyebrow eyebrow--light">
                {t('Disponibilité immédiate', 'Ready to Ship')}
              </span>
              <h3 className="cp-dual-title">
                {t('Produits classiques', 'Classic Products')}
              </h3>
              <p className="cp-dual-desc">
                {t(
                  'Une sélection d’accessoires unis et neutres, sans personnalisation, aux lignes épurées et durables — idéale pour compléter vos commandes optiques et répondre instantanément aux besoins quotidiens du magasin.',
                  'A curated selection of solid, unbranded neutral accessories with clean, timeless finishes — ideal for complementing optical orders and meeting daily store needs without delay.'
                )}
              </p>
              <a
                href="https://www.ophtalmic-espace.fr/EspaceClient/"
                target="_blank"
                rel="noopener noreferrer"
                className="cp-dual-cta"
              >
                <span>{t('Voir sur E-SPACE', 'Explore on E-SPACE')}</span>
                <span aria-hidden="true">↗</span>
              </a>
            </article>
          </div>
        </div>
      </section>

      {/* ── SECTION 3: PORTAILS PRO ── */}
      <section className="section-white lens-pro-band" data-header-theme="light">
        <div className="shell lens-pro-grid">
          <a
            href="https://www.ophtalmic-espace.fr/EspaceClient/"
            target="_blank"
            rel="noopener noreferrer"
            className="lens-pro-card"
          >
            <span className="eyebrow eyebrow--light">
              {t('01 · Opticiens', '01 · Opticians')}
            </span>
            <h3 className="lens-pro-title lens-pro-title--logo">
              <img
                src="/images/brand/espace-logo.png"
                alt="e·SPACE by Ophtalmic"
                className="lens-pro-logo lens-pro-logo--espace"
              />
            </h3>
            <p className="lens-pro-desc">
              {t(
                'Commandez vos accessoires Ophtalmic ClearPlus® en même temps que vos verres, lentilles et montures.',
                'Order your Ophtalmic ClearPlus® accessories alongside your ophthalmic lenses, contact lenses, and frames.'
              )}
            </p>
            <span className="lens-pro-cta">{t('Accéder au portail ↗', 'Access portal ↗')}</span>
          </a>

          <button
            type="button"
            className="lens-pro-card"
            onClick={() => onNavigateTo('/contact')}
          >
            <span className="eyebrow eyebrow--light">
              {t('02 · Sur mesure', '02 · Custom Branding')}
            </span>
            <h3 className="lens-pro-title">
              {t('Conseil & Devis', 'Advice & Quote')}
            </h3>
            <p className="lens-pro-desc">
              {t(
                'Échangez avec notre équipe commerciale pour concevoir vos accessoires personnalisés aux couleurs de votre magasin.',
                'Connect with our commercial team to design custom-branded accessories tailored to your optical store.'
              )}
            </p>
            <span className="lens-pro-cta">{t('Nous contacter →', 'Contact us →')}</span>
          </button>

          <a
            href="https://databox.ophtalmic-compagnie.fr/"
            target="_blank"
            rel="noopener noreferrer"
            className="lens-pro-card"
          >
            <span className="eyebrow eyebrow--light">
              {t('03 · Calculateur', '03 · Fitting calculator')}
            </span>
            <h3 className="lens-pro-title lens-pro-title--logo">
              <img
                src="/images/brand/databox-logo.png?v=2"
                alt="dataBOX"
                className="lens-pro-logo"
              />
            </h3>
            <p className="lens-pro-desc">
              {t(
                'Le puissant calculateur mis à disposition des professionnels de la vue pour simplifier l’adaptation et la commande de lentilles de contact.',
                'The powerful calculator made available to eye care professionals to simplify contact lens fitting and ordering.'
              )}
            </p>
            <span className="lens-pro-cta">{t('Ouvrir DATABOX ↗', 'Open DATABOX ↗')}</span>
          </a>
        </div>
      </section>
    </div>
  );
}
