import { useLocale } from '../i18n/LocaleContext';

interface SunshineActPageProps {
  onNavigateTo: (selector: string) => void;
}

const TRANSPARENCY_URL = 'https://www.transparence.sante.gouv.fr/';

const DECLARATION_PILLARS = [
  {
    num: '01',
    kickerFr: 'Accords & partenariats',
    kickerEn: 'Agreements & Partnerships',
    titleFr: 'Conventions',
    titleEn: 'Agreements',
    descFr:
      'L’ensemble des conventions conclues entre Ophtalmic Compagnie et les acteurs de santé (formation continue, participation à des congrès scientifiques, études cliniques, interventions ou conseils d’experts) sont déclarées avec leur objet précis, leur date de signature et leur montant.',
    descEn:
      'All agreements concluded between Ophtalmic Compagnie and healthcare stakeholders (continuing education, participation in scientific congresses, clinical studies, speaking engagements, or expert advisory boards) are disclosed with their exact purpose, signature date, and amount.',
  },
  {
    num: '02',
    kickerFr: 'En nature ou en espèces',
    kickerEn: 'In Kind or Monetary',
    titleFr: 'Avantages',
    titleEn: 'Benefits',
    descFr:
      'Tout avantage direct ou indirect consenti aux professionnels de santé d’une valeur égale ou supérieure à 10 € TTC (repas, hébergement, transport, frais d’inscription à des manifestations professionnelles ou scientifiques) fait l’objet d’une publication systématique.',
    descEn:
      'Any direct or indirect benefit granted to healthcare professionals with a value of €10 (incl. VAT) or more (meals, accommodation, travel, registration fees for professional or scientific events) is systematically published.',
  },
  {
    num: '03',
    kickerFr: 'Prestations & expertises',
    kickerEn: 'Services & Expertise',
    titleFr: 'Rémunérations',
    titleEn: 'Remuneration',
    descFr:
      'Les rémunérations versées dans le cadre des conventions — dès lors que leur montant est égal ou supérieur à 10 € TTC — sont déclarées semestriellement sur la base publique unique gérée par le Ministère de la Santé et de la Prévention.',
    descEn:
      'Remuneration paid under agreements—whenever the amount equals or exceeds €10 (incl. VAT)—is reported twice a year on the single public database managed by the French Ministry of Health and Prevention.',
  },
];

export function SunshineActPage({ onNavigateTo }: SunshineActPageProps) {
  const { t } = useLocale();

  return (
    <div className="legal-page">
      {/* ── HERO ── */}
      <header className="section-dark legal-hero" data-header-theme="dark">
        <div className="shell legal-hero-inner">
          <div className="eyebrow">
            {t(
              'Transparence & Éthique · Loi Bertrand',
              'Transparency & Ethics · French Bertrand Law'
            )}
          </div>
          <h1 className="display-hero legal-hero-title">SUNSHINE ACT.</h1>
          <p className="legal-hero-sub">
            {t(
              'Conformément à l’article L.1453-1 du Code de la Santé Publique, Ophtalmic Compagnie publie l’ensemble de ses liens d’intérêts avec les professionnels et établissements de santé sur le portail public unique ',
              'In accordance with Article L.1453-1 of the French Public Health Code, Ophtalmic Compagnie discloses all of its ties of interest with healthcare professionals and healthcare institutions on the single public portal '
            )}
            <strong>Transparence-Santé</strong>.
          </p>

          <div className="legal-hero-actions">
            <a
              href={TRANSPARENCY_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-lux btn-lux-light"
            >
              {t(
                'Accéder à la base Transparence-Santé ↗',
                'Access the Transparence-Santé Database ↗'
              )}
            </a>
            <button
              type="button"
              className="btn-lux btn-lux-ghost-light"
              onClick={() => onNavigateTo('/mentions-legales')}
            >
              {t('Mentions légales →', 'Legal Notice →')}
            </button>
          </div>
        </div>
      </header>

      {/* ── OFFICIAL LOOKUP IDENTIFIERS ── */}
      <section className="section-ivory legal-facts-section" data-header-theme="light">
        <div className="shell">
          <div className="legal-facts-grid">
            <div className="legal-fact-card">
              <span className="legal-fact-kicker">
                {t('Entreprise déclarante', 'Reporting Entity')}
              </span>
              <div className="legal-fact-value">Ophtalmic Compagnie SA</div>
              <p className="legal-fact-meta">
                {t(
                  'Nom à rechercher sur transparence.sante.gouv.fr',
                  'Name to search on transparence.sante.gouv.fr'
                )}
              </p>
            </div>

            <div className="legal-fact-card">
              <span className="legal-fact-kicker">{t('Numéro SIREN', 'SIREN Number')}</span>
              <div className="legal-fact-value">352 490 544</div>
              <p className="legal-fact-meta">RCS Bobigny B 352 490 544 · Villepinte</p>
            </div>

            <div className="legal-fact-card">
              <span className="legal-fact-kicker">
                {t('Cadre réglementaire', 'Regulatory Framework')}
              </span>
              <div className="legal-fact-value">Art. L.1453-1 CSP</div>
              <p className="legal-fact-meta">
                {t(
                  'Loi n° 2011-2012 · Décrets 2013-414 & 2016-1939',
                  'Law No. 2011-2012 · Decrees 2013-414 & 2016-1939'
                )}
              </p>
            </div>

            <div className="legal-fact-card">
              <span className="legal-fact-kicker">
                {t('Portail ministériel', 'Ministerial Portal')}
              </span>
              <div className="legal-fact-value">Transparence-Santé</div>
              <p className="legal-fact-meta">
                {t(
                  'Base publique officielle du Ministère de la Santé',
                  'Official public database of the French Ministry of Health'
                )}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── 3 PILLARS OF DISCLOSURE ── */}
      <section className="section-white legal-pillars-section" data-header-theme="light">
        <div className="shell">
          <div className="legal-section-intro">
            <div className="eyebrow">
              {t('Périmètre des déclarations', 'Scope of Disclosures')}
            </div>
            <h2 className="display-section" style={{ marginTop: '0.6rem' }}>
              {t(
                'Trois catégories d’informations rendues publiques.',
                'Three categories of publicly disclosed information.'
              )}
            </h2>
            <p className="legal-intro-copy">
              {t(
                'Le dispositif français « Sunshine Act » vise à garantir la transparence des relations entre les entreprises produisant ou commercialisant des produits à finalité sanitaire (dispositifs médicaux optiques, lentilles de contact, solutions ophtalmiques) et l’ensemble des acteurs du secteur de la santé.',
                'The French “Sunshine Act” framework ensures transparency in relationships between companies manufacturing or marketing healthcare products (optical medical devices, contact lenses, ophthalmic solutions) and all stakeholders across the healthcare sector.'
              )}
            </p>
          </div>

          <div className="legal-pillars-grid">
            {DECLARATION_PILLARS.map((pillar) => (
              <article key={pillar.num} className="legal-pillar-card">
                <div className="legal-pillar-top">
                  <span className="legal-pillar-num">{pillar.num}</span>
                  <span className="legal-pillar-kicker">
                    {t(pillar.kickerFr, pillar.kickerEn)}
                  </span>
                </div>
                <h3 className="legal-pillar-title">{t(pillar.titleFr, pillar.titleEn)}</h3>
                <p className="legal-pillar-desc">{t(pillar.descFr, pillar.descEn)}</p>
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
              <div className="legal-toc-title">
                {t('Comment consulter nos déclarations ?', 'How to consult our disclosures?')}
              </div>
              <ol className="legal-steps-list">
                <li>
                  {t('Rendez-vous sur le portail public ', 'Visit the public portal ')}
                  <a href={TRANSPARENCY_URL} target="_blank" rel="noopener noreferrer">
                    transparence.sante.gouv.fr ↗
                  </a>
                </li>
                <li>
                  {t('Ouvrez l’onglet ', 'Open the tab ')}
                  <strong>
                    {t('Recherche avancée / Entreprises', 'Recherche avancée / Entreprises (Advanced Search / Companies)')}
                  </strong>
                  .
                </li>
                <li>
                  {t('Saisissez ', 'Enter ')}
                  <strong>Ophtalmic Compagnie</strong>
                  {t(' ou le SIREN ', ' or SIREN number ')}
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
                {t('Ouvrir le portail public ↗', 'Open the Public Portal ↗')}
              </a>
            </div>
          </aside>

          <div className="legal-content">
            <article className="legal-article">
              <div className="legal-article-head">
                <span className="legal-article-num">01</span>
                <h2 className="legal-article-title">
                  {t(
                    'Acteurs concernés par la transparence',
                    'Stakeholders Covered by Transparency Rules'
                  )}
                </h2>
              </div>
              <p>
                {t(
                  'Les obligations de transparence s’appliquent à l’ensemble des relations entretenues par Ophtalmic Compagnie avec les acteurs du parcours de soins visuels en France :',
                  'Transparency obligations apply to all relationships maintained by Ophtalmic Compagnie with stakeholders across the visual care pathway in France:'
                )}
              </p>
              <ul className="legal-bullet-list">
                <li>
                  {t(
                    'Les professionnels de santé : ophtalmologistes, orthoptistes, pharmaciens, opticiens-lunetiers et étudiants se destinant à ces professions',
                    'Healthcare professionals: ophthalmologists, orthoptists, pharmacists, dispensing opticians, and students training for these professions'
                  )}
                </li>
                <li>
                  {t(
                    'Les associations de professionnels de santé, sociétés savantes et associations d’étudiants',
                    'Healthcare professional associations, learned societies, and student associations'
                  )}
                </li>
                <li>
                  {t(
                    'Les établissements de santé, fondations, organismes de formation continue et sociétés de conseil intervenant dans le secteur de la santé',
                    'Healthcare institutions, foundations, continuing education organisations, and consulting firms operating in the healthcare sector'
                  )}
                </li>
                <li>
                  {t(
                    'Les associations d’usagers du système de santé et les éditeurs de presse médicale ou de logiciels d’aide à la prescription',
                    'Patient advocacy organisations, medical press publishers, and prescription-support software publishers'
                  )}
                </li>
              </ul>
            </article>

            <article className="legal-article">
              <div className="legal-article-head">
                <span className="legal-article-num">02</span>
                <h2 className="legal-article-title">
                  {t(
                    'Calendrier de publication & conservation',
                    'Publication Schedule & Retention'
                  )}
                </h2>
              </div>
              <p>
                {t(
                  'Les déclarations sont transmises semestriellement par Ophtalmic Compagnie au Ministère chargé de la Santé :',
                  'Disclosures are submitted semi-annually by Ophtalmic Compagnie to the French Ministry of Health:'
                )}
              </p>
              <div className="legal-subgrid">
                <div className="legal-subcard">
                  <h3>{t('1er semestre (Janvier — Juin)', 'First Half (January — June)')}</h3>
                  <p>
                    {t(
                      'Déclarations transmises au plus tard le ',
                      'Disclosures submitted no later than '
                    )}
                    <strong>{t('1er septembre', '1 September')}</strong>
                    {t(
                      ' et rendues publiques sur la base Transparence-Santé au plus tard le ',
                      ' and published on the Transparence-Santé database no later than '
                    )}
                    <strong>{t('1er octobre', '1 October')}</strong>
                    {t(' de la même année.', ' of the same year.')}
                  </p>
                </div>
                <div className="legal-subcard">
                  <h3>{t('2nd semestre (Juillet — Décembre)', 'Second Half (July — December)')}</h3>
                  <p>
                    {t(
                      'Déclarations transmises au plus tard le ',
                      'Disclosures submitted no later than '
                    )}
                    <strong>{t('1er mars', '1 March')}</strong>
                    {t(
                      ' et rendues publiques sur la base Transparence-Santé au plus tard le ',
                      ' and published on the Transparence-Santé database no later than '
                    )}
                    <strong>{t('1er avril', '1 April')}</strong>
                    {t(' de l’année suivante.', ' of the following year.')}
                  </p>
                </div>
              </div>
              <p>
                {t(
                  'Conformément à la réglementation en vigueur, les informations publiées sur le portail public demeurent accessibles pendant une durée de ',
                  'In accordance with applicable regulations, information published on the public portal remains accessible for a period of '
                )}
                <strong>{t('cinq ans', 'five years')}</strong>
                {t(' à compter de leur mise en ligne.', ' from its date of publication.')}
              </p>
            </article>

            <article className="legal-article">
              <div className="legal-article-head">
                <span className="legal-article-num">03</span>
                <h2 className="legal-article-title">
                  {t(
                    'Droits des personnes & contact conformité',
                    'Individual Rights & Compliance Contact'
                  )}
                </h2>
              </div>
              <p>
                {t(
                  'La publication des liens d’intérêts sur le portail Transparence-Santé répondant à une obligation légale d’intérêt public, le droit d’opposition ne s’applique pas à ce traitement. Toutefois, toute personne concernée dispose d’un droit d’accès et de rectification des données la concernant.',
                  'As the disclosure of ties of interest on the Transparence-Santé portal fulfils a statutory obligation of public interest, the right to object does not apply to this processing. However, every data subject retains the right of access to and rectification of data concerning them.'
                )}
              </p>
              <p>
                {t(
                  'Pour toute demande de rectification ou question relative aux déclarations de transparence d’Ophtalmic Compagnie, vous pouvez contacter notre Délégué à la Protection des Données à l’adresse ',
                  'For any rectification request or enquiry regarding Ophtalmic Compagnie’s transparency disclosures, please contact our Data Protection Officer at '
                )}
                <a href="mailto:dpo@ophtalmic.fr">dpo@ophtalmic.fr</a>
                {t(' ou notre siège social à ', ' or our head office at ')}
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
            <div className="eyebrow">
              {t('Base publique officielle', 'Official Public Database')}
            </div>
            <h2 className="display-section" style={{ color: '#FFFFFF', marginTop: '0.6rem' }}>
              {t(
                'Consulter les déclarations d’Ophtalmic Compagnie.',
                'Consult Ophtalmic Compagnie’s disclosures.'
              )}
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
              {t('Mentions légales →', 'Legal Notice →')}
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
