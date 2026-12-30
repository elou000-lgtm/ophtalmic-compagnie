import { useState } from 'react';
import { getRecrutementData } from '../data/recrutement';
import { useLocale } from '../i18n/LocaleContext';

interface RecrutementPageProps {
  onNavigateTo: (selector: string) => void;
}

export function RecrutementPage({ onNavigateTo }: RecrutementPageProps) {
  const { locale, t } = useLocale();
  const { culturePillars, jobOffers } = getRecrutementData(locale);

  const [openJobId, setOpenJobId] = useState<string>('');

  return (
    <div className="rec-page">
      {/* ── MONUMENTAL OPENING HERO ───────────────────────────────────────── */}
      <header className="section-dark hist-hero" data-header-theme="dark">
        <div className="hist-hero-media" aria-hidden="true">
          <img
            src="/images/master/recrutement-hero.jpg"
            alt={t(
              'Échange collaboratif au sein des équipes Ophtalmic Compagnie',
              'Collaborative exchange among Ophtalmic Compagnie teams'
            )}
            className="hist-hero-bg-img"
            style={{ objectPosition: 'center 22%' }}
            loading="eager"
            decoding="async"
          />
          <div className="hist-hero-scrim" />
        </div>

        <div className="shell hist-hero-content">
          <div className="hist-hero-bottom">
            <div className="hist-hero-titles">
              <h1 className="display-hero hist-hero-h1">
                {t('REJOINDRE', 'JOIN')}
                <br />
                {t('L’EXCELLENCE.', 'EXCELLENCE.')}
              </h1>
              <p className="hist-hero-lead">
                {t(
                  'Vous souhaitez intégrer notre équipe ? Acteur central du secteur de l’optique depuis 40 ans, Ophtalmic Compagnie s’est construite autour de valeurs humaines fortes.',
                  'Looking to join our team? A central force in the optical industry for 40 years, Ophtalmic Compagnie has been built around strong human values.'
                )}
              </p>
            </div>
          </div>
        </div>
      </header>

      {/* ── EMPLOYER SPIRIT & 4 CULTURE PILLARS ───────────────────────────── */}
      <section
        className="section-ivory rec-culture-section"
        data-header-theme="light"
        aria-labelledby="rec-culture-heading"
      >
        <div className="shell">
          <div className="srv-intro-grid">
            <div>
              <p className="eyebrow eyebrow--light" style={{ marginBottom: '1.25rem' }}>
                <span className="eyebrow-rule" />
                {t('Notre état d’esprit', 'Our mindset')}
              </p>
              <h2 id="rec-culture-heading" className="srv-section-title">
                {t('Venir au bureau ', 'Coming to work ')}
                <em>{t('avec le sourire.', 'with a smile.')}</em>
              </h2>
            </div>

            <div className="srv-intro-copy">
              <p>
                {t(
                  'Notre leitmotiv est simple : que vous veniez au bureau avec le sourire. Nous attachons autant d’importance aux compétences professionnelles qu’aux qualités humaines et à l’envie de contribuer à un environnement de travail convivial et collaboratif.',
                  'Our guiding principle is simple: that you come to work with a smile. We place as much importance on human qualities and the desire to foster a warm, collaborative workplace as we do on professional expertise.'
                )}
              </p>
              <p>
                {t(
                  'Vous êtes intéressé(e) par le dynamisme de notre entreprise et de son secteur ? Découvrez nos postes ouverts ou adressez-nous votre candidature spontanée.',
                  'Inspired by the energy of our company and the optical industry? Explore our current openings or send us a speculative application.'
                )}
              </p>
            </div>
          </div>

          <div className="rec-culture-grid">
            {culturePillars.map((pillar, i) => (
              <div
                key={pillar.index}
                className={`hist-figure-card ${i === 0 ? 'hist-figure-card--featured' : ''}`}
              >
                <span className="hist-figure-idx">{pillar.index}</span>
                <span className="hist-figure-val">{pillar.value}</span>
                <div>
                  <h3 className="rec-pillar-title">{pillar.title}</h3>
                  <p className="hist-figure-label">{pillar.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── OFFICIAL OPEN POSITIONS (INTERACTIVE ACCORDION CARDS) ─────────── */}
      <section
        id="offres"
        className="section-white rec-offers-section"
        data-header-theme="light"
        aria-labelledby="rec-offers-heading"
      >
        <div className="shell">
          <div className="rec-offers-head">
            <div>
              <p className="eyebrow eyebrow--light" style={{ marginBottom: '1rem' }}>
                <span className="eyebrow-rule" />
                {t('Opportunités actuelles', 'Current opportunities')}
              </p>
              <h2 id="rec-offers-heading" className="srv-section-title">
                {t('Nos offres ', 'Open ')}
                <em>{t('d’emploi.', 'positions.')}</em>
              </h2>
            </div>

            <span className="rec-offers-count">
              {String(jobOffers.length).padStart(2, '0')}{' '}
              {t(
                jobOffers.length > 1 ? 'postes à pourvoir' : 'poste à pourvoir',
                jobOffers.length === 1 ? 'open position' : 'open positions'
              )}
            </span>
          </div>

          <div className="rec-jobs-list">
            {jobOffers.map((job) => {
              const isOpen = openJobId === job.id;
              return (
                <article key={job.id} className={`rec-job-card ${isOpen ? 'is-open' : ''}`}>
                  <button
                    type="button"
                    className="rec-job-trigger"
                    aria-expanded={isOpen}
                    onClick={() => setOpenJobId(isOpen ? '' : job.id)}
                  >
                    <div className="rec-job-trigger-left">
                      <span className="rec-job-num">{job.index}</span>
                      <div>
                        <div className="rec-job-badges">
                          <span>{job.contract}</span>
                          <span>{job.location}</span>
                          {job.updated && <span>{job.updated}</span>}
                        </div>
                        <h3 className="rec-job-title">{job.title}</h3>
                      </div>
                    </div>

                    <span className="rec-job-toggle" aria-hidden="true">
                      {isOpen ? '−' : '+'}
                    </span>
                  </button>

                  {isOpen && (
                    <div className="rec-job-body">
                      <p className="rec-job-intro">{job.intro}</p>

                      <div className="rec-job-sections-grid">
                        {job.sections.map((sec, sIdx) => (
                          <div key={sIdx} className="rec-job-block">
                            <h4>{sec.heading}</h4>
                            <ul>
                              {sec.items.map((item, iIdx) => (
                                <li key={iIdx}>{item}</li>
                              ))}
                            </ul>
                          </div>
                        ))}
                      </div>

                      <div className="rec-job-footer">
                        <p className="rec-job-note">{job.applyNote}</p>
                        <a
                          href={`mailto:${job.email}?subject=${encodeURIComponent(job.emailSubject)}`}
                          className="dynami-primary-cta"
                        >
                          <span>
                            {t('Postuler', 'Apply')} ({job.email})
                          </span>
                          <span aria-hidden="true">↗</span>
                        </a>
                      </div>
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── CANDIDATURE SPONTANÉE (DARK ARCHITECTURAL BAND) ───────────────── */}
      <section
        className="section-dark rec-spontaneous-section"
        data-header-theme="dark"
        aria-labelledby="rec-spontaneous-heading"
      >
        <div className="shell rec-spontaneous-grid">
          <div className="rec-spontaneous-copy">
            <p className="eyebrow">
              <span className="eyebrow-rule" />
              {t('Candidature spontanée', 'Speculative application')}
            </p>
            <h2 id="rec-spontaneous-heading" className="srv-chapter-title">
              {t('Vous ne trouvez pas encore ', 'Haven’t found ')}
              <em>{t('votre poste idéal ?', 'your ideal role yet?')}</em>
            </h2>
            <p className="srv-chapter-lead">
              {t(
                'N’hésitez pas à nous faire parvenir votre CV ainsi qu’une lettre de motivation avec en objet : ',
                'Feel free to send your CV and cover letter with the subject line: '
              )}
              <strong>
                {t('« Poste recherché / Nom Prénom »', '“Desired Position / Full Name”')}
              </strong>
              {t(
                ' à notre Direction des Ressources Humaines.',
                ' to our Human Resources Department.'
              )}
            </p>

            <div className="rec-spontaneous-actions">
              <a
                href={`mailto:drh@ophtalmic.fr?subject=${encodeURIComponent(
                  t('Poste recherché / Nom Prénom', 'Desired Position / Full Name')
                )}`}
                className="cta-luxury"
              >
                <span>{t('Écrire à drh@ophtalmic.fr', 'Email drh@ophtalmic.fr')}</span>
                <span className="cta-arrow" aria-hidden="true">↗</span>
              </a>

              <button
                type="button"
                className="news-action-ghost"
                onClick={() => onNavigateTo('/historique')}
              >
                <span>
                  {t('Découvrir nos 40 ans d’histoire', 'Discover our 40-year heritage')}
                </span>
                <span aria-hidden="true">→</span>
              </button>
            </div>
          </div>

          <div className="rec-contact-cards">
            <a
              href={`mailto:drh@ophtalmic.fr?subject=${encodeURIComponent(
                t('Poste recherché / Nom Prénom', 'Desired Position / Full Name')
              )}`}
              className="rec-contact-card"
            >
              <span className="rec-contact-kicker">
                {t('Candidature spontanée', 'Speculative application')}
              </span>
              <span className="rec-contact-email">drh@ophtalmic.fr</span>
              <span className="rec-contact-hint">
                {t(
                  'Objet : « Poste recherché / Nom Prénom »',
                  'Subject: “Desired Position / Full Name”'
                )}
              </span>
            </a>

            <a href="mailto:cv@ophtalmic.fr" className="rec-contact-card">
              <span className="rec-contact-kicker">
                {t('Réponse à une offre publiée', 'Applying to an open role')}
              </span>
              <span className="rec-contact-email">cv@ophtalmic.fr</span>
              <span className="rec-contact-hint">
                {t(
                  'CV + lettre de motivation avec référence du poste',
                  'CV + cover letter quoting the position title'
                )}
              </span>
            </a>

            <div className="rec-contact-card rec-contact-card--static">
              <span className="rec-contact-kicker">
                {t('Siège & Laboratoire', 'Headquarters & Laboratory')}
              </span>
              <span className="rec-contact-email">Villepinte · Paris Nord 2</span>
              <span className="rec-contact-hint">33 Rue des Vanesses · 95940 Roissy CDG Cedex</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
