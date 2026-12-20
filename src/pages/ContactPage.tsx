import { useState } from 'react';
import { COMPANY_INFO } from '../data/ophtalmic';
import { useLocale } from '../i18n/LocaleContext';

interface ContactPageProps {
  onNavigateTo: (selector: string) => void;
}

const PROFILES = [
  { id: 'Opticien', fr: 'Opticien', en: 'Optician' },
  { id: 'Ophtalmologiste', fr: 'Ophtalmologiste', en: 'Ophthalmologist' },
  { id: 'Pharmacien', fr: 'Pharmacien', en: 'Pharmacist' },
  { id: 'Porteur / Patient', fr: 'Porteur / Patient', en: 'Wearer / Patient' },
  { id: 'Presse & Partenariat', fr: 'Presse & Partenariat', en: 'Press & Partnerships' },
] as const;

type ProfileId = (typeof PROFILES)[number]['id'];

const DIRECT_POLES = [
  {
    num: '01',
    titleFr: 'Accueil & Relations Clients',
    titleEn: 'Reception & Client Relations',
    detail: '+33 1 49 90 75 00',
    href: 'tel:+33149907500',
    sub: 'ophtalmic@ophtalmic.fr',
    subHref: 'mailto:ophtalmic@ophtalmic.fr',
  },
  {
    num: '02',
    titleFr: 'Commandes Professionnelles',
    titleEn: 'Professional Orders',
    detail: '0 820 777 510',
    href: 'tel:+33820777510',
    sub: 'commandes@ophtalmic.fr',
    subHref: 'mailto:commandes@ophtalmic.fr',
  },
  {
    num: '03',
    titleFr: 'Recrutement & Carrières',
    titleEn: 'Recruitment & Careers',
    detail: 'cv@ophtalmic.fr',
    href: 'mailto:cv@ophtalmic.fr',
    internalLabelFr: 'Voir nos offres →',
    internalLabelEn: 'View our openings →',
    internalRoute: '/recrutement',
  },
  {
    num: '04',
    titleFr: 'Protection des Données (DPO)',
    titleEn: 'Data Protection (DPO)',
    detail: 'dpo@ophtalmic.fr',
    href: 'mailto:dpo@ophtalmic.fr',
    internalLabelFr: 'Mentions légales & RGPD →',
    internalLabelEn: 'Legal Notice & GDPR →',
    internalRoute: '/mentions-legales',
  },
];

const PRO_PORTALS = [
  {
    num: '01',
    audienceFr: 'Opticiens',
    audienceEn: 'Opticians',
    title: 'E-SPACE',
    descFr:
      'Commandes de verres, lentilles, montures, solutions d’entretien et suivi logistique en temps réel.',
    descEn:
      'Orders for spectacle lenses, contact lenses, frames, lens care solutions, and real-time logistics tracking.',
    href: 'https://www.ophtalmic-espace.fr',
  },
  {
    num: '02',
    audienceFr: 'Ophtalmologistes',
    audienceEn: 'Ophthalmologists',
    title: 'OPHTALWEB',
    descFr:
      'Commande de lentilles d’essai, calculateurs d’adaptation et documentation clinique dédiée.',
    descEn:
      'Diagnostic trial lens orders, fitting calculators, and dedicated clinical documentation.',
    href: 'https://www.ophtalweb.fr',
  },
  {
    num: '03',
    audienceFr: 'Pharmaciens',
    audienceEn: 'Pharmacists',
    title: 'E-PHARMA',
    descFr:
      'Accès direct aux gammes Ophtalmic Santé : solutions d’entretien Jazz, gouttes Hydrofeel et micronutrition.',
    descEn:
      'Direct access to Ophtalmic Santé ranges: Jazz lens care solutions, Hydrofeel eye drops, and ocular micronutrition.',
    href: 'https://epharma.ophtalmic.fr',
  },
];

const MAPS_URL =
  'https://www.google.com/maps/search/?api=1&query=Ophtalmic+Compagnie+33+rue+des+Vanesses+Villepinte';

const CONTACT_RECIPIENT = 'eyal.a@optix-online.com';
const FORMSUBMIT_ENDPOINT = `https://formsubmit.co/ajax/${CONTACT_RECIPIENT}`;

export function ContactPage({ onNavigateTo }: ContactPageProps) {
  const { isEn, t } = useLocale();
  const [profile, setProfile] = useState<ProfileId>('Opticien');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [rgpd, setRgpd] = useState(false);
  const [honeypot, setHoneypot] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const selectedProfile = PROFILES.find((item) => item.id === profile) ?? PROFILES[0];
  const profileLabel = t(selectedProfile.fr, selectedProfile.en);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting || !name.trim() || !email.trim() || !message.trim() || !rgpd) return;
    if (honeypot) {
      setSubmitted(true);
      return;
    }

    setSubmitting(true);
    setErrorMsg(null);

    try {
      const response = await fetch(FORMSUBMIT_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          _subject: `[Ophtalmic Contact · ${profileLabel}] ${name.trim()}`,
          _replyto: email.trim(),
          _template: 'table',
          _captcha: 'false',
          _honey: honeypot,
          Profil: profileLabel,
          Nom: name.trim(),
          Email: email.trim(),
          Téléphone: phone.trim() || 'Non renseigné',
          Message: message.trim(),
        }),
      });

      const data = await response.json().catch(() => ({}));
      if (!response.ok || data.success === 'false' || data.success === false) {
        throw new Error(data.message || 'Send failed');
      }

      setSubmitted(true);
    } catch {
      setErrorMsg(
        t(
          'Une erreur est survenue lors de l’envoi. Veuillez réessayer ou nous écrire directement à eyal.a@optix-online.com.',
          'An error occurred while sending your message. Please try again or email us directly at eyal.a@optix-online.com.'
        )
      );
    } finally {
      setSubmitting(false);
    }
  };

  const resetForm = () => {
    setName('');
    setEmail('');
    setPhone('');
    setMessage('');
    setRgpd(false);
    setErrorMsg(null);
    setSubmitted(false);
  };

  return (
    <div className="contact-page">
      {/* ── SECTION 1: ARCHITECTURAL HERO ── */}
      <header className="section-dark contact-hero" data-header-theme="dark">
        <div className="contact-hero-media" aria-hidden="true">
          <img src="/images/master/historique-hq-hero.webp?v=2" alt="" />
          <div className="contact-hero-scrim" />
        </div>

        <div className="shell contact-hero-inner">
          <div className="eyebrow">
            <span className="eyebrow-rule" />
            Ophtalmic Compagnie · Paris Nord II — Villepinte
          </div>
          <h1 className="cartier-serif-display contact-hero-title">
            {isEn ? (
              <>
                Contact <em>us.</em>
              </>
            ) : (
              <>
                Contactez-<em>nous.</em>
              </>
            )}
          </h1>
          <p className="contact-hero-lead">
            {t(
              'Nous nous tenons à votre disposition pour répondre à vos questions sur nos verres, lentilles de contact, solutions d’entretien et services dédiés aux professionnels de la vue.',
              'We are at your disposal to answer your questions regarding our spectacle lenses, contact lenses, lens care solutions, and services dedicated to eye care professionals.'
            )}
          </p>
        </div>
      </header>

      {/* ── SECTION 2: SPLIT DIRECTORY + INTERACTIVE CONTACT FORM ── */}
      <section className="section-white contact-main-section" data-header-theme="light">
        <div className="shell contact-main-grid">
          {/* Left Column: Headquarters & Direct Contacts */}
          <aside className="contact-directory">
            <div className="contact-hq-card">
              <div className="eyebrow eyebrow--light">
                <span className="eyebrow-rule" />
                {t('Siège social & Laboratoire', 'Headquarters & Laboratory')}
              </div>
              <h2 className="cartier-serif-editorial contact-dir-title">Ophtalmic Compagnie</h2>
              <address className="contact-address">
                {COMPANY_INFO.addressLines.map((line) => (
                  <div key={line}>{line}</div>
                ))}
              </address>

              <div className="contact-hq-links">
                <a href={COMPANY_INFO.phoneHref} className="contact-phone-big">
                  {COMPANY_INFO.phoneDisplay}
                </a>
                <a
                  href={MAPS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-map-link"
                >
                  {t('Ouvrir l’itinéraire sur Google Maps ↗', 'Open directions in Google Maps ↗')}
                </a>
              </div>
            </div>

            <div className="contact-poles-list">
              {DIRECT_POLES.map((pole) => (
                <div key={pole.num} className="contact-pole-row">
                  <span className="contact-pole-num">{pole.num}</span>
                  <div className="contact-pole-body">
                    <span className="contact-pole-title">{t(pole.titleFr, pole.titleEn)}</span>
                    <a href={pole.href} className="contact-pole-val">
                      {pole.detail}
                    </a>
                    {pole.sub && pole.subHref && (
                      <a href={pole.subHref} className="contact-pole-sub">
                        {pole.sub}
                      </a>
                    )}
                    {pole.internalLabelFr && pole.internalLabelEn && pole.internalRoute && (
                      <button
                        type="button"
                        className="contact-pole-sub"
                        onClick={() => onNavigateTo(pole.internalRoute!)}
                      >
                        {t(pole.internalLabelFr, pole.internalLabelEn)}
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>

            <div className="contact-faq-box">
              <span className="contact-faq-kicker">{t('Des questions ?', 'Have questions?')}</span>
              <h3>
                {t(
                  'Consultez notre Foire aux Questions.',
                  'Browse our Frequently Asked Questions.'
                )}
              </h3>
              <p>
                {t(
                  'Verres progressifs, lentilles de contact, entretien et santé visuelle : 43 réponses immédiates par thématique.',
                  'Progressive lenses, contact lenses, lens care, and visual health: 43 immediate answers organised by topic.'
                )}
              </p>
              <button
                type="button"
                className="btn-lux btn-lux-ghost-dark"
                onClick={() => onNavigateTo('/questions-frequentes')}
              >
                {t('Questions fréquentes →', 'Frequently asked questions →')}
              </button>
            </div>
          </aside>

          {/* Right Column: Luxury Contact Form */}
          <div className="contact-form-panel">
            <div className="contact-form-head">
              <div className="eyebrow eyebrow--light">
                <span className="eyebrow-rule" />
                {t('Écrire à nos équipes', 'Write to our teams')}
              </div>
              <h2 className="cartier-serif-editorial contact-form-title">
                {isEn ? (
                  <>
                    Your enquiry in <em>a few lines.</em>
                  </>
                ) : (
                  <>
                    Votre demande en <em>quelques lignes.</em>
                  </>
                )}
              </h2>
              <p className="contact-form-sub">
                {t(
                  'Vous avez des questions ou besoin d’informations supplémentaires sur nos produits ou services ? Écrivez-nous ci-dessous et nous vous répondrons dans les plus brefs délais.',
                  'Do you have questions or require further information on our products or services? Write to us below and our team will respond promptly.'
                )}
              </p>
            </div>

            {submitted ? (
              <div className="contact-success-card" role="status" aria-live="polite">
                <span className="contact-success-kicker">
                  {t('Message envoyé', 'Message sent')} · {profileLabel}
                </span>
                <h3 className="cartier-serif-editorial">
                  {t('Merci', 'Thank you')}, {name}.
                </h3>
                <p>
                  {isEn ? (
                    <>
                      Your enquiry has been successfully sent to our dedicated team{' '}
                      <strong>({profileLabel})</strong>. We will get back to you promptly at{' '}
                      <strong>{email}</strong>.
                    </>
                  ) : (
                    <>
                      Votre demande a bien été transmise à notre équipe dédiée{' '}
                      <strong>({profileLabel})</strong>. Nous vous répondrons dans les plus brefs
                      délais à l’adresse <strong>{email}</strong>.
                    </>
                  )}
                </p>
                <div className="contact-success-actions">
                  <button type="button" className="cta-luxury cta-luxury--dark" onClick={resetForm}>
                    <span>{t('Envoyer un autre message', 'Send another message')}</span>
                    <span className="cta-arrow" aria-hidden="true">→</span>
                  </button>
                  <a
                    href={`mailto:${CONTACT_RECIPIENT}?subject=${encodeURIComponent(
                      `[Contact ${profileLabel}] ${name}`
                    )}&body=${encodeURIComponent(message)}`}
                    className="btn-lux btn-lux-ghost-dark"
                  >
                    {t('Ouvrir dans votre messagerie ↗', 'Open in your email client ↗')}
                  </a>
                </div>
              </div>
            ) : (
              <form className="contact-form" onSubmit={handleSubmit}>
                <input
                  type="text"
                  name="_honey"
                  value={honeypot}
                  onChange={(e) => setHoneypot(e.target.value)}
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden="true"
                  style={{ position: 'absolute', left: '-9999px', opacity: 0, pointerEvents: 'none' }}
                />
                <div className="contact-field-group">
                  <span className="contact-field-label">{t('Vous êtes', 'You are')}</span>
                  <div
                    className="contact-profile-pills"
                    role="radiogroup"
                    aria-label={t('Votre profil', 'Your profile')}
                  >
                    {PROFILES.map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        role="radio"
                        aria-checked={profile === item.id}
                        className={`contact-profile-pill ${profile === item.id ? 'is-active' : ''}`}
                        onClick={() => setProfile(item.id)}
                      >
                        {t(item.fr, item.en)}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="contact-form-row">
                  <label className="contact-field">
                    <span className="contact-field-label">
                      {t('Nom & Prénom *', 'Full Name *')}
                    </span>
                    <input
                      type="text"
                      name="name"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder={t('Votre nom complet', 'Your full name')}
                    />
                  </label>

                  <label className="contact-field">
                    <span className="contact-field-label">{t('Email *', 'Email *')}</span>
                    <input
                      type="email"
                      name="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder={t('nom@domaine.fr', 'name@domain.com')}
                    />
                  </label>
                </div>

                <label className="contact-field">
                  <span className="contact-field-label">
                    {t('Téléphone (optionnel)', 'Telephone (optional)')}
                  </span>
                  <input
                    type="tel"
                    name="phone"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+33 6 00 00 00 00"
                  />
                </label>

                <label className="contact-field">
                  <span className="contact-field-label">
                    {t('Votre message *', 'Your message *')}
                  </span>
                  <textarea
                    name="message"
                    rows={6}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder={t(
                      'Précisez votre demande, produit ou référence…',
                      'Please specify your enquiry, product, or reference…'
                    )}
                  />
                </label>

                <label className="contact-rgpd">
                  <input
                    type="checkbox"
                    checked={rgpd}
                    onChange={(e) => setRgpd(e.target.checked)}
                    required
                  />
                  <span>
                    {isEn ? (
                      <>
                        I agree that my personal data may be processed by Ophtalmic Compagnie to
                        respond to my enquiry, in accordance with the{' '}
                        <button
                          type="button"
                          className="contact-inline-link"
                          onClick={() => onNavigateTo('/mentions-legales')}
                        >
                          data protection policy (GDPR)
                        </button>
                        .
                      </>
                    ) : (
                      <>
                        J’accepte que mes données soient traitées par Ophtalmic Compagnie pour
                        répondre à ma demande, conformément à la{' '}
                        <button
                          type="button"
                          className="contact-inline-link"
                          onClick={() => onNavigateTo('/mentions-legales')}
                        >
                          politique de protection des données (RGPD)
                        </button>
                        .
                      </>
                    )}
                  </span>
                </label>

                {errorMsg && (
                  <p
                    role="alert"
                    style={{
                      margin: 0,
                      padding: '0.85rem 1rem',
                      border: '1px solid rgba(185, 28, 28, 0.35)',
                      background: 'rgba(185, 28, 28, 0.06)',
                      color: '#991b1b',
                      fontSize: '0.86rem',
                      lineHeight: 1.5,
                    }}
                  >
                    {errorMsg}
                  </p>
                )}

                <div className="contact-submit-row">
                  <button
                    type="submit"
                    className="cta-luxury cta-luxury--dark"
                    disabled={submitting}
                    style={submitting ? { opacity: 0.65, cursor: 'wait' } : undefined}
                  >
                    <span>
                      {submitting
                        ? t('Envoi en cours…', 'Sending…')
                        : t('Envoyer le message', 'Send message')}
                    </span>
                    <span className="cta-arrow" aria-hidden="true">→</span>
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* ── SECTION 3: 3 PROFESSIONAL PORTALS ── */}
      <section className="section-ivory contact-portals-section" data-header-theme="light">
        <div className="shell">
          <div className="contact-portals-head">
            <div className="eyebrow eyebrow--light">
              <span className="eyebrow-rule" />
              {t('Espaces dédiés', 'Dedicated Portals')}
            </div>
            <h2 className="cartier-serif-editorial contact-form-title">
              {isEn ? (
                <>
                  Direct access to our <em>professional platforms.</em>
                </>
              ) : (
                <>
                  Accès direct aux plateformes <em>professionnelles.</em>
                </>
              )}
            </h2>
          </div>

          <div className="contact-portals-grid">
            {PRO_PORTALS.map((portal) => (
              <a
                key={portal.num}
                href={portal.href}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-portal-card"
              >
                <div className="contact-portal-top">
                  <span className="contact-portal-num">{portal.num}</span>
                  <span className="contact-portal-aud">
                    {t(portal.audienceFr, portal.audienceEn)}
                  </span>
                </div>
                <h3>{portal.title}</h3>
                <p>{t(portal.descFr, portal.descEn)}</p>
                <span className="contact-portal-cta">
                  {t('Accéder au portail ↗', 'Access portal ↗')}
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
