import { useState } from 'react';
import { COMPANY_INFO } from '../data/ophtalmic';

interface ContactPageProps {
  onNavigateTo: (selector: string) => void;
}

const PROFILES = [
  'Opticien',
  'Ophtalmologiste',
  'Pharmacien',
  'Porteur / Patient',
  'Presse & Partenariat',
] as const;

const DIRECT_POLES = [
  {
    num: '01',
    title: 'Accueil & Relations Clients',
    detail: '+33 1 49 90 75 00',
    href: 'tel:+33149907500',
    sub: 'ophtalmic@ophtalmic.fr',
    subHref: 'mailto:ophtalmic@ophtalmic.fr',
  },
  {
    num: '02',
    title: 'Commandes Professionnelles',
    detail: '0 820 777 510',
    href: 'tel:+33820777510',
    sub: 'commandes@ophtalmic.fr',
    subHref: 'mailto:commandes@ophtalmic.fr',
  },
  {
    num: '03',
    title: 'Recrutement & Carrières',
    detail: 'cv@ophtalmic.fr',
    href: 'mailto:cv@ophtalmic.fr',
    internalLabel: 'Voir nos offres →',
    internalRoute: '/recrutement',
  },
  {
    num: '04',
    title: 'Protection des Données (DPO)',
    detail: 'dpo@ophtalmic.fr',
    href: 'mailto:dpo@ophtalmic.fr',
    internalLabel: 'Mentions légales & RGPD →',
    internalRoute: '/mentions-legales',
  },
];

const PRO_PORTALS = [
  {
    num: '01',
    audience: 'Opticiens',
    title: 'E-SPACE Client',
    desc: 'Commandes de verres, lentilles, montures, solutions d’entretien et suivi logistique en temps réel.',
    href: 'https://www.ophtalmic-espace.fr',
  },
  {
    num: '02',
    audience: 'Ophtalmologistes',
    title: 'OPHTALWEB',
    desc: 'Commande de lentilles d’essai, calculateurs d’adaptation et documentation clinique dédiée.',
    href: 'https://www.ophtalweb.fr',
  },
  {
    num: '03',
    audience: 'Pharmaciens',
    title: 'E-PHARMA',
    desc: 'Accès direct aux gammes Ophtalmic Santé : solutions d’entretien Jazz, gouttes Hydrofeel et micronutrition.',
    href: 'https://epharma.ophtalmic.fr',
  },
];

const MAPS_URL =
  'https://www.google.com/maps/search/?api=1&query=Ophtalmic+Compagnie+33+rue+des+Vanesses+Villepinte';

export function ContactPage({ onNavigateTo }: ContactPageProps) {
  const [profile, setProfile] = useState<(typeof PROFILES)[number]>('Opticien');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [rgpd, setRgpd] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim() || !rgpd) return;
    setSubmitted(true);
  };

  const resetForm = () => {
    setName('');
    setEmail('');
    setPhone('');
    setMessage('');
    setRgpd(false);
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
            Contactez-<em>nous.</em>
          </h1>
          <p className="contact-hero-lead">
            Nous nous tenons à votre disposition pour répondre à vos questions sur nos verres,
            lentilles de contact, solutions d’entretien et services dédiés aux professionnels de la
            vue.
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
                Siège social &amp; Laboratoire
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
                  Ouvrir l’itinéraire sur Google Maps ↗
                </a>
              </div>
            </div>

            <div className="contact-poles-list">
              {DIRECT_POLES.map((pole) => (
                <div key={pole.num} className="contact-pole-row">
                  <span className="contact-pole-num">{pole.num}</span>
                  <div className="contact-pole-body">
                    <span className="contact-pole-title">{pole.title}</span>
                    <a href={pole.href} className="contact-pole-val">
                      {pole.detail}
                    </a>
                    {pole.sub && pole.subHref && (
                      <a href={pole.subHref} className="contact-pole-sub">
                        {pole.sub}
                      </a>
                    )}
                    {pole.internalLabel && pole.internalRoute && (
                      <button
                        type="button"
                        className="contact-pole-sub"
                        onClick={() => onNavigateTo(pole.internalRoute!)}
                      >
                        {pole.internalLabel}
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>

            <div className="contact-faq-box">
              <span className="contact-faq-kicker">Des questions ?</span>
              <h3>Consultez notre Foire aux Questions.</h3>
              <p>
                Verres progressifs, lentilles de contact, entretien et santé visuelle : 43 réponses
                immédiates par thématique.
              </p>
              <button
                type="button"
                className="btn-lux btn-lux-ghost-dark"
                onClick={() => onNavigateTo('/questions-frequentes')}
              >
                Questions fréquentes →
              </button>
            </div>
          </aside>

          {/* Right Column: Luxury Contact Form */}
          <div className="contact-form-panel">
            <div className="contact-form-head">
              <div className="eyebrow eyebrow--light">
                <span className="eyebrow-rule" />
                Écrire à nos équipes
              </div>
              <h2 className="cartier-serif-editorial contact-form-title">
                Votre demande en <em>quelques lignes.</em>
              </h2>
              <p className="contact-form-sub">
                Vous avez des questions ou besoin d’informations supplémentaires sur nos produits ou
                services ? Écrivez-nous ci-dessous et nous vous répondrons dans les plus brefs
                délais.
              </p>
            </div>

            {submitted ? (
              <div className="contact-success-card" role="status" aria-live="polite">
                <span className="contact-success-kicker">Message préparé · {profile}</span>
                <h3 className="cartier-serif-editorial">Merci, {name}.</h3>
                <p>
                  Votre demande a bien été enregistrée pour notre équipe dédiée{' '}
                  <strong>({profile})</strong>. Vous pouvez également l’adresser directement par
                  messagerie à{' '}
                  <a href="mailto:ophtalmic@ophtalmic.fr">ophtalmic@ophtalmic.fr</a>.
                </p>
                <div className="contact-success-actions">
                  <button type="button" className="cta-luxury cta-luxury--dark" onClick={resetForm}>
                    <span>Envoyer un autre message</span>
                    <span className="cta-arrow" aria-hidden="true">→</span>
                  </button>
                  <a
                    href={`mailto:ophtalmic@ophtalmic.fr?subject=${encodeURIComponent(
                      `[Contact ${profile}] ${name}`
                    )}&body=${encodeURIComponent(message)}`}
                    className="btn-lux btn-lux-ghost-dark"
                  >
                    Ouvrir dans votre messagerie ↗
                  </a>
                </div>
              </div>
            ) : (
              <form className="contact-form" onSubmit={handleSubmit}>
                <div className="contact-field-group">
                  <span className="contact-field-label">Vous êtes</span>
                  <div className="contact-profile-pills" role="radiogroup" aria-label="Votre profil">
                    {PROFILES.map((item) => (
                      <button
                        key={item}
                        type="button"
                        role="radio"
                        aria-checked={profile === item}
                        className={`contact-profile-pill ${profile === item ? 'is-active' : ''}`}
                        onClick={() => setProfile(item)}
                      >
                        {item}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="contact-form-row">
                  <label className="contact-field">
                    <span className="contact-field-label">Nom &amp; Prénom *</span>
                    <input
                      type="text"
                      name="name"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Votre nom complet"
                    />
                  </label>

                  <label className="contact-field">
                    <span className="contact-field-label">Email *</span>
                    <input
                      type="email"
                      name="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="nom@domaine.fr"
                    />
                  </label>
                </div>

                <label className="contact-field">
                  <span className="contact-field-label">Téléphone (optionnel)</span>
                  <input
                    type="tel"
                    name="phone"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+33 6 00 00 00 00"
                  />
                </label>

                <label className="contact-field">
                  <span className="contact-field-label">Votre message *</span>
                  <textarea
                    name="message"
                    rows={6}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Précisez votre demande, produit ou référence…"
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
                    J’accepte que mes données soient traitées par Ophtalmic Compagnie pour répondre
                    à ma demande, conformément à la{' '}
                    <button
                      type="button"
                      className="contact-inline-link"
                      onClick={() => onNavigateTo('/mentions-legales')}
                    >
                      politique de protection des données (RGPD)
                    </button>
                    .
                  </span>
                </label>

                <div className="contact-submit-row">
                  <button type="submit" className="cta-luxury cta-luxury--dark">
                    <span>Envoyer le message</span>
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
              Espaces dédiés
            </div>
            <h2 className="cartier-serif-editorial contact-form-title">
              Accès direct aux plateformes <em>professionnelles.</em>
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
                  <span className="contact-portal-aud">{portal.audience}</span>
                </div>
                <h3>{portal.title}</h3>
                <p>{portal.desc}</p>
                <span className="contact-portal-cta">Accéder au portail ↗</span>
              </a>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
