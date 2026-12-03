interface MentionsLegalesPageProps {
  onNavigateTo: (selector: string) => void;
}

const TOC_ITEMS = [
  { id: 'editeur', num: '01', label: 'Éditeur & Hébergement' },
  { id: 'propriete', num: '02', label: 'Propriété intellectuelle' },
  { id: 'rgpd', num: '03', label: 'Données personnelles & RGPD' },
  { id: 'responsabilite', num: '04', label: 'Responsabilité' },
  { id: 'loi', num: '05', label: 'Loi applicable' },
];

export function MentionsLegalesPage({ onNavigateTo }: MentionsLegalesPageProps) {
  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="legal-page">
      {/* ── HERO ── */}
      <header className="section-dark legal-hero" data-header-theme="dark">
        <div className="shell legal-hero-inner">
          <div className="eyebrow">Informations réglementaires · Ophtalmic Compagnie</div>
          <h1 className="display-hero legal-hero-title">MENTIONS LÉGALES.</h1>
          <p className="legal-hero-sub">
            Informations légales, propriété intellectuelle, protection des données personnelles
            (RGPD) et conditions d’utilisation du site officiel d’Ophtalmic Compagnie.
          </p>

          <nav className="legal-jump-nav" aria-label="Accès rapide aux sections">
            {TOC_ITEMS.map((item) => (
              <button
                key={item.id}
                type="button"
                className="legal-jump-pill"
                onClick={() => scrollToSection(item.id)}
              >
                <span className="legal-jump-num">{item.num}</span>
                <span>{item.label}</span>
              </button>
            ))}
          </nav>
        </div>
      </header>

      {/* ── IDENTITY SUMMARY STRIP ── */}
      <section className="section-ivory legal-facts-section" data-header-theme="light">
        <div className="shell">
          <div className="legal-facts-grid">
            <div className="legal-fact-card">
              <span className="legal-fact-kicker">Raison sociale</span>
              <div className="legal-fact-value">Ophtalmic Compagnie SA</div>
              <p className="legal-fact-meta">Capital social de 1 260 000 euros</p>
            </div>

            <div className="legal-fact-card">
              <span className="legal-fact-kicker">Identification</span>
              <div className="legal-fact-value">RCS Bobigny B 352 490 544</div>
              <p className="legal-fact-meta">TVA intracommunautaire : FR 51 352490544</p>
            </div>

            <div className="legal-fact-card">
              <span className="legal-fact-kicker">Directeur de la publication</span>
              <div className="legal-fact-value">Michel Zennou</div>
              <p className="legal-fact-meta">Directeur Général — Ophtalmic Compagnie</p>
            </div>

            <div className="legal-fact-card">
              <span className="legal-fact-kicker">Hébergement</span>
              <div className="legal-fact-value">Société OVH</div>
              <p className="legal-fact-meta">140, quai du Sartel · 59100 Roubaix, France</p>
            </div>
          </div>
        </div>
      </section>

      {/* ── STRUCTURED LEGAL CLAUSES ── */}
      <section className="section-white legal-body-section" data-header-theme="light">
        <div className="shell legal-layout">
          {/* Sticky Sidebar */}
          <aside className="legal-sidebar">
            <div className="legal-toc">
              <div className="legal-toc-title">Sommaire</div>
              <ul className="legal-toc-list">
                {TOC_ITEMS.map((item) => (
                  <li key={item.id}>
                    <button
                      type="button"
                      className="legal-toc-link"
                      onClick={() => scrollToSection(item.id)}
                    >
                      <span className="legal-toc-num">{item.num}</span>
                      <span>{item.label}</span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div className="legal-docs-box">
              <div className="legal-toc-title">Documents &amp; contacts</div>
              <ul className="legal-docs-list">
                <li>
                  <a
                    href="https://www.ophtalmic-compagnie.fr/PDF/OC/CharteProtectionDonnees"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Charte de Protection des Données (PDF) ↗
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.ophtalmic-compagnie.fr/PDF/OC/CookiesInfosRGPD"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Informations Cookies &amp; RGPD (PDF) ↗
                  </a>
                </li>
                <li>
                  <a href="mailto:dpo@ophtalmic.fr">Contacter le DPO — dpo@ophtalmic.fr</a>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigateTo('/sunshine-act')}
                  >
                    Transparence — Sunshine Act →
                  </button>
                </li>
              </ul>
            </div>
          </aside>

          {/* Legal Clauses */}
          <div className="legal-content">
            {/* 01 Éditeur */}
            <article id="editeur" className="legal-article">
              <div className="legal-article-head">
                <span className="legal-article-num">01</span>
                <h2 className="legal-article-title">Éditeur</h2>
              </div>

              <p>
                Le site <strong>www.ophtalmic-compagnie.fr</strong> (ci-après « Le Site Web ») est
                édité par :
              </p>

              <div className="legal-callout">
                <p>
                  <strong>Ophtalmic Compagnie SA</strong> au capital social de 1.260.000 euros
                  <br />
                  TVA : FR 51 352490544
                  <br />
                  Bâtiment Eddington, 33 rue des Vanesses, CS 55306 Villepinte
                  <br />
                  95 940 ROISSY CDG Cedex
                  <br />
                  Tél : <a href="tel:+33149907500">01 49 90 75 00</a>
                  <br />
                  Email : <a href="mailto:ophtalmic@ophtalmic.fr">ophtalmic@ophtalmic.fr</a>
                </p>
                <p style={{ marginTop: '0.85rem' }}>
                  <strong>Directeur de la publication :</strong> Michel ZENNOU — DG Ophtalmic
                  Compagnie
                  <br />
                  <strong>Hébergeur :</strong> Société OVH — 140, quai du Sartel, 59100 ROUBAIX
                  FRANCE
                </p>
              </div>

              <p>
                Ce Site Web a pour objectif de présenter les produits et services proposés par la
                société Ophtalmic Compagnie. Ce Site Web propose également des liens d’accès directs
                (par identifiants et codes personnels) aux différentes plateformes de commandes
                d’Ophtalmic Compagnie. Lorsque l’Utilisateur du Site Web se connecte à ces sites de
                commandes, seules les conditions générales d’utilisation et de vente spécifiques à
                ces plateformes sont en vigueur.
              </p>

              <p>
                Les informations contenues sur le Site Web ont un caractère strictement informatif
                et non contractuel, elles n’emportent aucun engagement juridique ni accord
                contractuel de la part d’Ophtalmic Compagnie qui se réserve par ailleurs le droit
                d’effectuer sans préavis des modifications dans le site ou d’en suspendre
                l’activité.
              </p>
            </article>

            {/* 02 Propriété intellectuelle */}
            <article id="propriete" className="legal-article">
              <div className="legal-article-head">
                <span className="legal-article-num">02</span>
                <h2 className="legal-article-title">Propriété intellectuelle</h2>
              </div>

              <p>
                La structure du site www.Ophtalmic-Compagnie.fr ainsi que l’ensemble des textes,
                images et logos qui le constituent sont la propriété exclusive d’Ophtalmic
                Compagnie, ou ont fait l’objet d’une cession partielle de droit ou d’une
                autorisation de publication par leurs auteurs.
              </p>

              <p>
                Conformément aux articles L.111-1 et L.123-1 du Code de la propriété intellectuelle,
                toute reproduction, modification, adaptation, traduction, utilisation commerciale,
                totale ou partielle, publication, concession sous licence, transfert ou vente, quel
                que soit le moyen, de tout ou partie du Site Web est strictement interdit, sauf
                autorisation expresse, écrite et soumise au préalable à Ophtalmic Compagnie.
              </p>
            </article>

            {/* 03 Protection des données personnelles */}
            <article id="rgpd" className="legal-article">
              <div className="legal-article-head">
                <span className="legal-article-num">03</span>
                <h2 className="legal-article-title">Protection des données personnelles</h2>
              </div>

              <p>
                Ophtalmic Compagnie collecte certaines données à caractère personnel dans le strict
                respect des exigences de la CNIL et du Règlement Général sur la Protection des
                Données (RGPD UE 2016/679). Des données sont également enregistrées via les cookies,
                visant à optimiser la navigation sur le Site Web et mesurer l’audience (
                <a
                  href="https://www.ophtalmic-compagnie.fr/PDF/OC/CookiesInfosRGPD"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  en savoir plus sur les cookies ↗
                </a>
                ).
              </p>

              <p>L’enregistrement de données à caractère personnel est nécessaire pour :</p>
              <ul className="legal-bullet-list">
                <li>Mesurer l’audience et les visites sur nos sites web</li>
                <li>Répondre aux messages adressés via le formulaire de contact</li>
              </ul>

              <p>
                Conformément au règlement général sur la protection des données (RGPD n° 2016/679),
                les données à caractère personnel sont réservées à Ophtalmic Compagnie RCS Bobigny B
                352 490 544 et sa filiale située hors de l’Union Européenne, dans un pays faisant
                l’objet d’une décision d’adéquation de l’UE.
              </p>

              <div className="legal-subgrid">
                <div className="legal-subcard">
                  <h3>La durée de conservation</h3>
                  <p>
                    Les Données Personnelles collectées sont conservées uniquement pendant la durée
                    nécessaire à leur traitement : <strong>six mois</strong> en ce qui concerne les
                    cookies, et <strong>3 ans</strong> en ce qui concerne vos messages ou votre
                    inscription à la newsletter Ophtalmic.
                  </p>
                </div>

                <div className="legal-subcard">
                  <h3>Le droit d’accès &amp; DPO</h3>
                  <p>
                    Les Utilisateurs du Site Web et personnes concernées peuvent exercer leur droit
                    d’accès, de rectification, d’effacement, d’opposition, de limitation du
                    traitement et à la portabilité des données en adressant une demande par email au
                    responsable de la protection des données d’Ophtalmic Compagnie —{' '}
                    <a href="mailto:dpo@ophtalmic.fr">dpo@ophtalmic.fr</a> — en prenant soin de
                    joindre une copie recto verso de leur pièce d’identité scannée en pièce jointe.
                  </p>
                </div>
              </div>

              <p>
                Pour plus d’informations sur la politique de confidentialité d’Ophtalmic Compagnie,
                consultez l’intégralité de notre{' '}
                <a
                  href="https://www.ophtalmic-compagnie.fr/PDF/OC/CharteProtectionDonnees"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Charte de Protection des Données Personnelles ↗
                </a>
                .
              </p>

              <p>
                Le responsable de la protection des données (Data Protection Officer) au sein de la
                société Ophtalmic Compagnie se tient à la disposition des Utilisateurs et clients
                pour toute question sur les technologies et procédures déployées afin de protéger
                l’ensemble des données transmises et enregistrées via internet, le tout en accord
                avec les exigences de la CNIL et de l’Union Européenne.
              </p>

              <p>
                Le cas échéant, les utilisateurs du Site Web et les personnes concernées ont la
                possibilité d’introduire une réclamation auprès de la Commission Nationale
                Informatique et Libertés (CNIL), par voie postale ou par voie électronique sur le
                site{' '}
                <a href="https://www.cnil.fr/" target="_blank" rel="noopener noreferrer">
                  www.cnil.fr ↗
                </a>
                .
              </p>
            </article>

            {/* 04 Responsabilité */}
            <article id="responsabilite" className="legal-article">
              <div className="legal-article-head">
                <span className="legal-article-num">04</span>
                <h2 className="legal-article-title">Responsabilité</h2>
              </div>

              <p>
                Ophtalmic Compagnie rappelle que le contenu du Site Web peut comporter des
                inexactitudes techniques, erreurs typographiques ou omissions, et que ce contenu
                peut être modifié ou mis à jour sans préavis. Ophtalmic Compagnie tient à jour le
                Site Web, mais ne peut cependant garantir à tout moment l’exhaustivité des
                informations qui y sont diffusées. Ophtalmic Compagnie ne peut être tenue pour
                responsable des éventuelles conséquences dommageables de leur utilisation par les
                internautes.
              </p>

              <p>
                L’Utilisateur est responsable de l’installation, de l’exploitation et de la
                maintenance des équipements techniques nécessaires pour accéder au Site Web ainsi que
                de leur protection contre toute forme de contamination par des virus ou tout autre
                logiciel ou code malveillant. Ophtalmic Compagnie ne garantit aucune compatibilité
                d’aucune sorte avec une quelconque version de navigateur ou configuration du
                terminal de l’Utilisateur.
              </p>
            </article>

            {/* 05 Loi applicable */}
            <article id="loi" className="legal-article">
              <div className="legal-article-head">
                <span className="legal-article-num">05</span>
                <h2 className="legal-article-title">Loi applicable</h2>
              </div>

              <p>
                Les mentions légales du site www.ophtalmic-compagnie.fr sont soumises au droit
                français. En cas de litige s’y rapportant, à défaut d’arrangement à l’amiable, les
                tribunaux français du ressort du défendeur seront seuls compétents pour statuer sur
                ce litige.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* ── BOTTOM BAND ── */}
      <section className="section-dark faq-help-band" data-header-theme="dark">
        <div className="shell faq-help-inner">
          <div>
            <div className="eyebrow">Transparence &amp; conformité</div>
            <h2 className="display-section" style={{ color: '#FFFFFF', marginTop: '0.6rem' }}>
              Consulter nos engagements réglementaires.
            </h2>
          </div>
          <div className="faq-help-actions">
            <button
              type="button"
              className="btn-lux btn-lux-light"
              onClick={() => onNavigateTo('/sunshine-act')}
            >
              Transparence — Sunshine Act →
            </button>
            <button
              type="button"
              className="btn-lux btn-lux-ghost-light"
              onClick={() => onNavigateTo('/questions-frequentes')}
            >
              Questions fréquentes →
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
