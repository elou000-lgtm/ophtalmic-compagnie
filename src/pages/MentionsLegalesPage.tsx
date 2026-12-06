import { useLocale } from '../i18n/LocaleContext';

interface MentionsLegalesPageProps {
  onNavigateTo: (selector: string) => void;
}

const TOC_ITEMS = [
  { id: 'editeur', num: '01', labelFr: 'Éditeur & Hébergement', labelEn: 'Publisher & Hosting' },
  { id: 'propriete', num: '02', labelFr: 'Propriété intellectuelle', labelEn: 'Intellectual Property' },
  { id: 'rgpd', num: '03', labelFr: 'Données personnelles & RGPD', labelEn: 'Personal Data & GDPR' },
  { id: 'responsabilite', num: '04', labelFr: 'Responsabilité', labelEn: 'Liability' },
  { id: 'loi', num: '05', labelFr: 'Loi applicable', labelEn: 'Governing Law' },
];

export function MentionsLegalesPage({ onNavigateTo }: MentionsLegalesPageProps) {
  const { t } = useLocale();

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
          <div className="eyebrow">
            {t(
              'Informations réglementaires · Ophtalmic Compagnie',
              'Regulatory Information · Ophtalmic Compagnie'
            )}
          </div>
          <h1 className="display-hero legal-hero-title">
            {t('MENTIONS LÉGALES.', 'LEGAL NOTICE.')}
          </h1>
          <p className="legal-hero-sub">
            {t(
              'Informations légales, propriété intellectuelle, protection des données personnelles (RGPD) et conditions d’utilisation du site officiel d’Ophtalmic Compagnie.',
              'Legal information, intellectual property, personal data protection (GDPR), and terms of use for the official Ophtalmic Compagnie website.'
            )}
          </p>

          <nav
            className="legal-jump-nav"
            aria-label={t('Accès rapide aux sections', 'Quick section navigation')}
          >
            {TOC_ITEMS.map((item) => (
              <button
                key={item.id}
                type="button"
                className="legal-jump-pill"
                onClick={() => scrollToSection(item.id)}
              >
                <span className="legal-jump-num">{item.num}</span>
                <span>{t(item.labelFr, item.labelEn)}</span>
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
              <span className="legal-fact-kicker">{t('Raison sociale', 'Company Name')}</span>
              <div className="legal-fact-value">Ophtalmic Compagnie SA</div>
              <p className="legal-fact-meta">
                {t('Capital social de 1 260 000 euros', 'Share capital of €1,260,000')}
              </p>
            </div>

            <div className="legal-fact-card">
              <span className="legal-fact-kicker">{t('Identification', 'Registration')}</span>
              <div className="legal-fact-value">RCS Bobigny B 352 490 544</div>
              <p className="legal-fact-meta">
                {t(
                  'TVA intracommunautaire : FR 51 352490544',
                  'EU VAT Number: FR 51 352490544'
                )}
              </p>
            </div>

            <div className="legal-fact-card">
              <span className="legal-fact-kicker">
                {t('Directeur de la publication', 'Publication Director')}
              </span>
              <div className="legal-fact-value">Michel Zennou</div>
              <p className="legal-fact-meta">
                {t(
                  'Directeur Général — Ophtalmic Compagnie',
                  'Managing Director — Ophtalmic Compagnie'
                )}
              </p>
            </div>

            <div className="legal-fact-card">
              <span className="legal-fact-kicker">{t('Hébergement', 'Web Hosting')}</span>
              <div className="legal-fact-value">{t('Société OVH', 'OVH')}</div>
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
              <div className="legal-toc-title">{t('Sommaire', 'Contents')}</div>
              <ul className="legal-toc-list">
                {TOC_ITEMS.map((item) => (
                  <li key={item.id}>
                    <button
                      type="button"
                      className="legal-toc-link"
                      onClick={() => scrollToSection(item.id)}
                    >
                      <span className="legal-toc-num">{item.num}</span>
                      <span>{t(item.labelFr, item.labelEn)}</span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div className="legal-docs-box">
              <div className="legal-toc-title">
                {t('Documents & contacts', 'Documents & Contacts')}
              </div>
              <ul className="legal-docs-list">
                <li>
                  <a
                    href="https://www.ophtalmic-compagnie.fr/PDF/OC/CharteProtectionDonnees"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {t(
                      'Charte de Protection des Données (PDF) ↗',
                      'Data Protection Charter (PDF) ↗'
                    )}
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.ophtalmic-compagnie.fr/PDF/OC/CookiesInfosRGPD"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {t(
                      'Informations Cookies & RGPD (PDF) ↗',
                      'Cookies & GDPR Information (PDF) ↗'
                    )}
                  </a>
                </li>
                <li>
                  <a href="mailto:dpo@ophtalmic.fr">
                    {t(
                      'Contacter le DPO — dpo@ophtalmic.fr',
                      'Contact the DPO — dpo@ophtalmic.fr'
                    )}
                  </a>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigateTo('/sunshine-act')}
                  >
                    {t('Transparence — Sunshine Act →', 'Transparency — Sunshine Act →')}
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
                <h2 className="legal-article-title">{t('Éditeur', 'Publisher')}</h2>
              </div>

              <p>
                {t('Le site ', 'The website ')}
                <strong>www.ophtalmic-compagnie.fr</strong>
                {t(
                  ' (ci-après « Le Site Web ») est édité par :',
                  ' (hereinafter “the Website”) is published by:'
                )}
              </p>

              <div className="legal-callout">
                <p>
                  <strong>Ophtalmic Compagnie SA</strong>{' '}
                  {t(
                    'au capital social de 1.260.000 euros',
                    'with a share capital of €1,260,000'
                  )}
                  <br />
                  {t('TVA : FR 51 352490544', 'VAT: FR 51 352490544')}
                  <br />
                  Bâtiment Eddington, 33 rue des Vanesses, CS 55306 Villepinte
                  <br />
                  95 940 ROISSY CDG Cedex
                  <br />
                  {t('Tél : ', 'Tel: ')}
                  <a href="tel:+33149907500">01 49 90 75 00</a>
                  <br />
                  {t('Email : ', 'Email: ')}
                  <a href="mailto:ophtalmic@ophtalmic.fr">ophtalmic@ophtalmic.fr</a>
                </p>
                <p style={{ marginTop: '0.85rem' }}>
                  <strong>{t('Directeur de la publication :', 'Publication Director:')}</strong>{' '}
                  {t(
                    'Michel ZENNOU — DG Ophtalmic Compagnie',
                    'Michel ZENNOU — Managing Director, Ophtalmic Compagnie'
                  )}
                  <br />
                  <strong>{t('Hébergeur :', 'Hosting Provider:')}</strong>{' '}
                  {t(
                    'Société OVH — 140, quai du Sartel, 59100 ROUBAIX FRANCE',
                    'OVH — 140, quai du Sartel, 59100 ROUBAIX, FRANCE'
                  )}
                </p>
              </div>

              <p>
                {t(
                  'Ce Site Web a pour objectif de présenter les produits et services proposés par la société Ophtalmic Compagnie. Ce Site Web propose également des liens d’accès directs (par identifiants et codes personnels) aux différentes plateformes de commandes d’Ophtalmic Compagnie. Lorsque l’Utilisateur du Site Web se connecte à ces sites de commandes, seules les conditions générales d’utilisation et de vente spécifiques à ces plateformes sont en vigueur.',
                  'This Website is intended to present the products and services offered by Ophtalmic Compagnie. It also provides direct access links (via personal credentials and access codes) to Ophtalmic Compagnie’s ordering platforms. When a Website User logs into these ordering portals, only the specific terms of use and terms of sale applicable to those platforms shall govern.'
                )}
              </p>

              <p>
                {t(
                  'Les informations contenues sur le Site Web ont un caractère strictement informatif et non contractuel, elles n’emportent aucun engagement juridique ni accord contractuel de la part d’Ophtalmic Compagnie qui se réserve par ailleurs le droit d’effectuer sans préavis des modifications dans le site ou d’en suspendre l’activité.',
                  'The information contained on this Website is provided strictly for informational purposes and is non-contractual. It creates no legal obligation or contractual commitment on the part of Ophtalmic Compagnie, which further reserves the right to modify the Website or suspend its operation at any time without prior notice.'
                )}
              </p>
            </article>

            {/* 02 Propriété intellectuelle */}
            <article id="propriete" className="legal-article">
              <div className="legal-article-head">
                <span className="legal-article-num">02</span>
                <h2 className="legal-article-title">
                  {t('Propriété intellectuelle', 'Intellectual Property')}
                </h2>
              </div>

              <p>
                {t(
                  'La structure du site www.Ophtalmic-Compagnie.fr ainsi que l’ensemble des textes, images et logos qui le constituent sont la propriété exclusive d’Ophtalmic Compagnie, ou ont fait l’objet d’une cession partielle de droit ou d’une autorisation de publication par leurs auteurs.',
                  'The structure of www.Ophtalmic-Compagnie.fr, together with all texts, images, and logos featured therein, is the exclusive property of Ophtalmic Compagnie, or is subject to a partial assignment of rights or publication authorisation granted by its respective authors.'
                )}
              </p>

              <p>
                {t(
                  'Conformément aux articles L.111-1 et L.123-1 du Code de la propriété intellectuelle, toute reproduction, modification, adaptation, traduction, utilisation commerciale, totale ou partielle, publication, concession sous licence, transfert ou vente, quel que soit le moyen, de tout ou partie du Site Web est strictement interdit, sauf autorisation expresse, écrite et soumise au préalable à Ophtalmic Compagnie.',
                  'In accordance with Articles L.111-1 and L.123-1 of the French Intellectual Property Code, any reproduction, modification, adaptation, translation, commercial use—in whole or in part—publication, licensing, transfer, or sale, by any means whatsoever, of all or part of the Website is strictly prohibited without the express prior written authorisation of Ophtalmic Compagnie.'
                )}
              </p>
            </article>

            {/* 03 Protection des données personnelles */}
            <article id="rgpd" className="legal-article">
              <div className="legal-article-head">
                <span className="legal-article-num">03</span>
                <h2 className="legal-article-title">
                  {t('Protection des données personnelles', 'Personal Data Protection')}
                </h2>
              </div>

              <p>
                {t(
                  'Ophtalmic Compagnie collecte certaines données à caractère personnel dans le strict respect des exigences de la CNIL et du Règlement Général sur la Protection des Données (RGPD UE 2016/679). Des données sont également enregistrées via les cookies, visant à optimiser la navigation sur le Site Web et mesurer l’audience (',
                  'Ophtalmic Compagnie collects certain personal data in strict compliance with the requirements of the French Data Protection Authority (CNIL) and the General Data Protection Regulation (EU GDPR 2016/679). Data is also collected via cookies in order to optimise browsing on the Website and measure audience traffic ('
                )}
                <a
                  href="https://www.ophtalmic-compagnie.fr/PDF/OC/CookiesInfosRGPD"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {t('en savoir plus sur les cookies ↗', 'learn more about cookies ↗')}
                </a>
                ).
              </p>

              <p>
                {t(
                  'L’enregistrement de données à caractère personnel est nécessaire pour :',
                  'The collection of personal data is necessary to:'
                )}
              </p>
              <ul className="legal-bullet-list">
                <li>
                  {t(
                    'Mesurer l’audience et les visites sur nos sites web',
                    'Measure audience traffic and visits across our websites'
                  )}
                </li>
                <li>
                  {t(
                    'Répondre aux messages adressés via le formulaire de contact',
                    'Respond to enquiries submitted via the contact form'
                  )}
                </li>
              </ul>

              <p>
                {t(
                  'Conformément au règlement général sur la protection des données (RGPD n° 2016/679), les données à caractère personnel sont réservées à Ophtalmic Compagnie RCS Bobigny B 352 490 544 et sa filiale située hors de l’Union Européenne, dans un pays faisant l’objet d’une décision d’adéquation de l’UE.',
                  'In accordance with the General Data Protection Regulation (GDPR No. 2016/679), personal data is intended exclusively for Ophtalmic Compagnie (RCS Bobigny B 352 490 544) and its subsidiary located outside the European Union in a country benefiting from an EU adequacy decision.'
                )}
              </p>

              <div className="legal-subgrid">
                <div className="legal-subcard">
                  <h3>{t('La durée de conservation', 'Data Retention Period')}</h3>
                  <p>
                    {t(
                      'Les Données Personnelles collectées sont conservées uniquement pendant la durée nécessaire à leur traitement : ',
                      'Collected Personal Data is retained only for the period strictly necessary for its processing: '
                    )}
                    <strong>{t('six mois', 'six months')}</strong>
                    {t(' en ce qui concerne les cookies, et ', ' for cookies, and ')}
                    <strong>{t('3 ans', '3 years')}</strong>
                    {t(
                      ' en ce qui concerne vos messages ou votre inscription à la newsletter Ophtalmic.',
                      ' for your messages or your subscription to the Ophtalmic newsletter.'
                    )}
                  </p>
                </div>

                <div className="legal-subcard">
                  <h3>{t('Le droit d’accès & DPO', 'Right of Access & DPO')}</h3>
                  <p>
                    {t(
                      'Les Utilisateurs du Site Web et personnes concernées peuvent exercer leur droit d’accès, de rectification, d’effacement, d’opposition, de limitation du traitement et à la portabilité des données en adressant une demande par email au responsable de la protection des données d’Ophtalmic Compagnie — ',
                      'Website Users and data subjects may exercise their rights of access, rectification, erasure, objection, restriction of processing, and data portability by sending an email request to Ophtalmic Compagnie’s Data Protection Officer — '
                    )}
                    <a href="mailto:dpo@ophtalmic.fr">dpo@ophtalmic.fr</a>
                    {t(
                      ' — en prenant soin de joindre une copie recto verso de leur pièce d’identité scannée en pièce jointe.',
                      ' — attaching a scanned copy of both sides of their proof of identity.'
                    )}
                  </p>
                </div>
              </div>

              <p>
                {t(
                  'Pour plus d’informations sur la politique de confidentialité d’Ophtalmic Compagnie, consultez l’intégralité de notre ',
                  'For further information on Ophtalmic Compagnie’s privacy policy, please read our full '
                )}
                <a
                  href="https://www.ophtalmic-compagnie.fr/PDF/OC/CharteProtectionDonnees"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {t(
                    'Charte de Protection des Données Personnelles ↗',
                    'Personal Data Protection Charter ↗'
                  )}
                </a>
                .
              </p>

              <p>
                {t(
                  'Le responsable de la protection des données (Data Protection Officer) au sein de la société Ophtalmic Compagnie se tient à la disposition des Utilisateurs et clients pour toute question sur les technologies et procédures déployées afin de protéger l’ensemble des données transmises et enregistrées via internet, le tout en accord avec les exigences de la CNIL et de l’Union Européenne.',
                  'Ophtalmic Compagnie’s Data Protection Officer (DPO) is available to Users and clients for any questions regarding the technologies and procedures implemented to safeguard all data transmitted and stored online, in full compliance with CNIL and European Union requirements.'
                )}
              </p>

              <p>
                {t(
                  'Le cas échéant, les utilisateurs du Site Web et les personnes concernées ont la possibilité d’introduire une réclamation auprès de la Commission Nationale Informatique et Libertés (CNIL), par voie postale ou par voie électronique sur le site ',
                  'Where applicable, Website Users and data subjects have the right to lodge a complaint with the French Data Protection Authority (CNIL), by post or online at '
                )}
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
                <h2 className="legal-article-title">{t('Responsabilité', 'Liability')}</h2>
              </div>

              <p>
                {t(
                  'Ophtalmic Compagnie rappelle que le contenu du Site Web peut comporter des inexactitudes techniques, erreurs typographiques ou omissions, et que ce contenu peut être modifié ou mis à jour sans préavis. Ophtalmic Compagnie tient à jour le Site Web, mais ne peut cependant garantir à tout moment l’exhaustivité des informations qui y sont diffusées. Ophtalmic Compagnie ne peut être tenue pour responsable des éventuelles conséquences dommageables de leur utilisation par les internautes.',
                  'Ophtalmic Compagnie notes that the content of the Website may contain technical inaccuracies, typographical errors, or omissions, and may be modified or updated without prior notice. While Ophtalmic Compagnie strives to keep the Website up to date, it cannot guarantee the completeness of the information published at all times and shall not be held liable for any adverse consequences resulting from its use by visitors.'
                )}
              </p>

              <p>
                {t(
                  'L’Utilisateur est responsable de l’installation, de l’exploitation et de la maintenance des équipements techniques nécessaires pour accéder au Site Web ainsi que de leur protection contre toute forme de contamination par des virus ou tout autre logiciel ou code malveillant. Ophtalmic Compagnie ne garantit aucune compatibilité d’aucune sorte avec une quelconque version de navigateur ou configuration du terminal de l’Utilisateur.',
                  'The User is solely responsible for installing, operating, and maintaining the technical equipment required to access the Website, as well as protecting it against any contamination by viruses or other malicious software or code. Ophtalmic Compagnie makes no guarantee of compatibility with any particular browser version or User device configuration.'
                )}
              </p>
            </article>

            {/* 05 Loi applicable */}
            <article id="loi" className="legal-article">
              <div className="legal-article-head">
                <span className="legal-article-num">05</span>
                <h2 className="legal-article-title">{t('Loi applicable', 'Governing Law')}</h2>
              </div>

              <p>
                {t(
                  'Les mentions légales du site www.ophtalmic-compagnie.fr sont soumises au droit français. En cas de litige s’y rapportant, à défaut d’arrangement à l’amiable, les tribunaux français du ressort du défendeur seront seuls compétents pour statuer sur ce litige.',
                  'This legal notice for www.ophtalmic-compagnie.fr is governed by French law. In the event of any dispute relating hereto, failing an amicable settlement, the French courts within the jurisdiction of the defendant shall have sole jurisdiction.'
                )}
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* ── BOTTOM BAND ── */}
      <section className="section-dark faq-help-band" data-header-theme="dark">
        <div className="shell faq-help-inner">
          <div>
            <div className="eyebrow">
              {t('Transparence & conformité', 'Transparency & Compliance')}
            </div>
            <h2 className="display-section" style={{ color: '#FFFFFF', marginTop: '0.6rem' }}>
              {t(
                'Consulter nos engagements réglementaires.',
                'Explore our regulatory commitments.'
              )}
            </h2>
          </div>
          <div className="faq-help-actions">
            <button
              type="button"
              className="btn-lux btn-lux-light"
              onClick={() => onNavigateTo('/sunshine-act')}
            >
              {t('Transparence — Sunshine Act →', 'Transparency — Sunshine Act →')}
            </button>
            <button
              type="button"
              className="btn-lux btn-lux-ghost-light"
              onClick={() => onNavigateTo('/questions-frequentes')}
            >
              {t('Questions fréquentes →', 'Frequently Asked Questions →')}
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
