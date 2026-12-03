interface SunshineActPageProps {
  onNavigateTo: (selector: string) => void;
}

const TRANSPARENCY_URL = 'https://www.transparence.sante.gouv.fr/';

const DECLARATION_PILLARS = [
  {
    num: '01',
    kicker: 'Accords & partenariats',
    title: 'Conventions',
    desc: 'L’ensemble des conventions conclues entre Ophtalmic Compagnie et les acteurs de santé (formation continue, participation à des congrès scientifiques, études cliniques, interventions ou conseils d’experts) sont déclarées avec leur objet précis, leur date de signature et leur montant.',
  },
  {
    num: '02',
    kicker: 'En nature ou en espèces',
    title: 'Avantages',
    desc: 'Tout avantage direct ou indirect consenti aux professionnels de santé d’une valeur égale ou supérieure à 10 € TTC (repas, hébergement, transport, frais d’inscription à des manifestations professionnelles ou scientifiques) fait l’objet d’une publication systématique.',
  },
  {
    num: '03',
    kicker: 'Prestations & expertises',
    title: 'Rémunérations',
    desc: 'Les rémunérations versées dans le cadre des conventions — dès lors que leur montant est égal ou supérieur à 10 € TTC — sont déclarées semestriellement sur la base publique unique gérée par le Ministère de la Santé et de la Prévention.',
  },
];

export function SunshineActPage({ onNavigateTo }: SunshineActPageProps) {
  return (
    <div className="legal-page">
      {/* ── HERO ── */}
      <header className="section-dark legal-hero" data-header-theme="dark">
        <div className="shell legal-hero-inner">
          <div className="eyebrow">Transparence &amp; Éthique · Loi Bertrand</div>
          <h1 className="display-hero legal-hero-title">SUNSHINE ACT.</h1>
          <p className="legal-hero-sub">
            Conformément à l’article L.1453-1 du Code de la Santé Publique, Ophtalmic Compagnie
            publie l’ensemble de ses liens d’intérêts avec les professionnels et établissements de
            santé sur le portail public unique <strong>Transparence-Santé</strong>.
          </p>

          <div className="legal-hero-actions">
            <a
              href={TRANSPARENCY_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-lux btn-lux-light"
            >
              Accéder à la base Transparence-Santé ↗
            </a>
            <button
              type="button"
              className="btn-lux btn-lux-ghost-light"
              onClick={() => onNavigateTo('/mentions-legales')}
            >
              Mentions légales →
            </button>
          </div>
        </div>
      </header>

      {/* ── OFFICIAL LOOKUP IDENTIFIERS ── */}
      <section className="section-ivory legal-facts-section" data-header-theme="light">
        <div className="shell">
          <div className="legal-facts-grid">
            <div className="legal-fact-card">
              <span className="legal-fact-kicker">Entreprise déclarante</span>
              <div className="legal-fact-value">Ophtalmic Compagnie SA</div>
              <p className="legal-fact-meta">Nom à rechercher sur transparence.sante.gouv.fr</p>
            </div>

            <div className="legal-fact-card">
              <span className="legal-fact-kicker">Numéro SIREN</span>
              <div className="legal-fact-value">352 490 544</div>
              <p className="legal-fact-meta">RCS Bobigny B 352 490 544 · Villepinte</p>
            </div>

            <div className="legal-fact-card">
              <span className="legal-fact-kicker">Cadre réglementaire</span>
              <div className="legal-fact-value">Art. L.1453-1 CSP</div>
              <p className="legal-fact-meta">Loi n° 2011-2012 · Décrets 2013-414 &amp; 2016-1939</p>
            </div>

            <div className="legal-fact-card">
              <span className="legal-fact-kicker">Portail ministériel</span>
              <div className="legal-fact-value">Transparence-Santé</div>
              <p className="legal-fact-meta">Base publique officielle du Ministère de la Santé</p>
            </div>
          </div>
        </div>
      </section>

      {/* ── 3 PILLARS OF DISCLOSURE ── */}
      <section className="section-white legal-pillars-section" data-header-theme="light">
        <div className="shell">
          <div className="legal-section-intro">
            <div className="eyebrow">Périmètre des déclarations</div>
            <h2 className="display-section" style={{ marginTop: '0.6rem' }}>
              Trois catégories d’informations rendues publiques.
            </h2>
            <p className="legal-intro-copy">
              Le dispositif français « Sunshine Act » vise à garantir la transparence des relations
              entre les entreprises produisant ou commercialisant des produits à finalité sanitaire
              (dispositifs médicaux optiques, lentilles de contact, solutions ophtalmiques) et
              l’ensemble des acteurs du secteur de la santé.
            </p>
          </div>

          <div className="legal-pillars-grid">
            {DECLARATION_PILLARS.map((pillar) => (
              <article key={pillar.num} className="legal-pillar-card">
                <div className="legal-pillar-top">
                  <span className="legal-pillar-num">{pillar.num}</span>
                  <span className="legal-pillar-kicker">{pillar.kicker}</span>
                </div>
                <h3 className="legal-pillar-title">{pillar.title}</h3>
                <p className="legal-pillar-desc">{pillar.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ── REGULATORY DETAILS & HOW TO SEARCH ── */}
      <section className="section-ivory legal-body-section" data-header-theme="light">
        <div className="shell legal-layout">
          <aside className="legal-sidebar">
            <div className="legal-docs-box">
              <div className="legal-toc-title">Comment consulter nos déclarations ?</div>
              <ol className="legal-steps-list">
                <li>
                  Rendez-vous sur le portail public{' '}
                  <a href={TRANSPARENCY_URL} target="_blank" rel="noopener noreferrer">
                    transparence.sante.gouv.fr ↗
                  </a>
                </li>
                <li>
                  Ouvrez l’onglet <strong>Recherche avancée / Entreprises</strong>.
                </li>
                <li>
                  Saisissez <strong>Ophtalmic Compagnie</strong> ou le SIREN{' '}
                  <strong>352 490 544</strong>.
                </li>
              </ol>

              <a
                href={TRANSPARENCY_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-lux btn-lux-dark"
                style={{ width: '100%', justifyContent: 'center', marginTop: '1.25rem' }}
              >
                Ouvrir le portail public ↗
              </a>
            </div>
          </aside>

          <div className="legal-content">
            <article className="legal-article">
              <div className="legal-article-head">
                <span className="legal-article-num">01</span>
                <h2 className="legal-article-title">Acteurs concernés par la transparence</h2>
              </div>
              <p>
                Les obligations de transparence s’appliquent à l’ensemble des relations entretenues
                par Ophtalmic Compagnie avec les acteurs du parcours de soins visuels en France :
              </p>
              <ul className="legal-bullet-list">
                <li>
                  Les professionnels de santé : ophtalmologistes, orthoptistes, pharmaciens,
                  opticiens-lunetiers et étudiants se destinant à ces professions
                </li>
                <li>
                  Les associations de professionnels de santé, sociétés savantes et associations
                  d’étudiants
                </li>
                <li>
                  Les établissements de santé, fondations, organismes de formation continue et
                  sociétés de conseil intervenant dans le secteur de la santé
                </li>
                <li>
                  Les associations d’usagers du système de santé et les éditeurs de presse médicale
                  ou de logiciels d’aide à la prescription
                </li>
              </ul>
            </article>

            <article className="legal-article">
              <div className="legal-article-head">
                <span className="legal-article-num">02</span>
                <h2 className="legal-article-title">Calendrier de publication &amp; conservation</h2>
              </div>
              <p>
                Les déclarations sont transmises semestriellement par Ophtalmic Compagnie au
                Ministère chargé de la Santé :
              </p>
              <div className="legal-subgrid">
                <div className="legal-subcard">
                  <h3>1er semestre (Janvier — Juin)</h3>
                  <p>
                    Déclarations transmises au plus tard le <strong>1er septembre</strong> et
                    rendues publiques sur la base Transparence-Santé au plus tard le{' '}
                    <strong>1er octobre</strong> de la même année.
                  </p>
                </div>
                <div className="legal-subcard">
                  <h3>2nd semestre (Juillet — Décembre)</h3>
                  <p>
                    Déclarations transmises au plus tard le <strong>1er mars</strong> et rendues
                    publiques sur la base Transparence-Santé au plus tard le{' '}
                    <strong>1er avril</strong> de l’année suivante.
                  </p>
                </div>
              </div>
              <p>
                Conformément à la réglementation en vigueur, les informations publiées sur le
                portail public demeurent accessibles pendant une durée de <strong>cinq ans</strong>{' '}
                à compter de leur mise en ligne.
              </p>
            </article>

            <article className="legal-article">
              <div className="legal-article-head">
                <span className="legal-article-num">03</span>
                <h2 className="legal-article-title">Droits des personnes &amp; contact conformité</h2>
              </div>
              <p>
                La publication des liens d’intérêts sur le portail Transparence-Santé répondant à
                une obligation légale d’intérêt public, le droit d’opposition ne s’applique pas à ce
                traitement. Toutefois, toute personne concernée dispose d’un droit d’accès et de
                rectification des données la concernant.
              </p>
              <p>
                Pour toute demande de rectification ou question relative aux déclarations de
                transparence d’Ophtalmic Compagnie, vous pouvez contacter notre Délégué à la
                Protection des Données à l’adresse{' '}
                <a href="mailto:dpo@ophtalmic.fr">dpo@ophtalmic.fr</a> ou notre siège social à{' '}
                <a href="mailto:ophtalmic@ophtalmic.fr">ophtalmic@ophtalmic.fr</a>.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* ── BOTTOM BAND ── */}
      <section className="section-dark faq-help-band" data-header-theme="dark">
        <div className="shell faq-help-inner">
          <div>
            <div className="eyebrow">Base publique officielle</div>
            <h2 className="display-section" style={{ color: '#FFFFFF', marginTop: '0.6rem' }}>
              Consulter les déclarations d’Ophtalmic Compagnie.
            </h2>
          </div>
          <div className="faq-help-actions">
            <a
              href={TRANSPARENCY_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-lux btn-lux-light"
            >
              Transparence-Santé ↗
            </a>
            <button
              type="button"
              className="btn-lux btn-lux-ghost-light"
              onClick={() => onNavigateTo('/mentions-legales')}
            >
              Mentions légales →
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
