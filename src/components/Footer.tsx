import { COMPANY_INFO, EXPERTISE_AREAS } from '../data/ophtalmic';

interface FooterProps {
  onNavigateTo: (selector: string) => void;
  onOpenOphtalbox: () => void;
}

export function Footer({ onNavigateTo, onOpenOphtalbox }: FooterProps) {
  return (
    <footer className="site-footer" data-header-theme="dark">
      <div className="shell">
        <div className="footer-top">
          {/* Company Info */}
          <div>
            <a
              href="#hero"
              aria-label="Ophtalmic Compagnie — Haut de page"
              onClick={(e) => {
                e.preventDefault();
                onNavigateTo('#hero');
              }}
            >
              <img
                src="/images/brand/ophtalmic-logo-white.png?v=2"
                alt="Ophtalmic Compagnie"
                className="footer-brand-logo"
                width={150}
                height={30}
                loading="lazy"
              />
            </a>

            <address className="footer-address">
              {COMPANY_INFO.addressLines.map((line) => (
                <div key={line}>{line}</div>
              ))}
              <a href={COMPANY_INFO.phoneHref} className="footer-phone">
                {COMPANY_INFO.phoneDisplay}
              </a>
            </address>
          </div>

          {/* Main Navigation */}
          <div>
            <h3 className="footer-col-title">Navigation</h3>
            <ul className="footer-links">
              <li>
                <a
                  href="/innovation"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigateTo('/innovation');
                  }}
                >
                  Innovation &amp; R&amp;D
                </a>
              </li>
              <li>
                <a
                  href="/actualites"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigateTo('/actualites');
                  }}
                >
                  Actualités
                </a>
              </li>
              <li>
                <a
                  href="/historique"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigateTo('/historique');
                  }}
                >
                  La Compagnie &amp; Historique
                </a>
              </li>
              <li>
                <a
                  href="/contact"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigateTo('/contact');
                  }}
                >
                  Contactez-nous
                </a>
              </li>
            </ul>
          </div>

          {/* Business Areas */}
          <div>
            <h3 className="footer-col-title">Nos métiers</h3>
            <ul className="footer-links">
              {EXPERTISE_AREAS.map((area) => (
                <li key={area.id}>
                  {area.href.startsWith('/') ? (
                    <a
                      href={area.href}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigateTo(area.href);
                      }}
                    >
                      {area.title}
                    </a>
                  ) : (
                    <a href={area.href} target="_blank" rel="noopener noreferrer">
                      {area.title}
                    </a>
                  )}
                </li>
              ))}
              <li>
                <a
                  href="/services"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigateTo('/services');
                  }}
                >
                  Ophtalmic Services
                </a>
              </li>
            </ul>
          </div>

          {/* Professional Portals */}
          <div>
            <h3 className="footer-col-title">Espaces pros</h3>
            <ul className="footer-links">
              <li>
                <a
                  href="https://www.ophtalmic-espace.fr"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  E-SPACE (Opticiens)
                </a>
              </li>
              <li>
                <a href="https://www.ophtalweb.fr" target="_blank" rel="noopener noreferrer">
                  OPHTALWEB (Ophtalmologistes)
                </a>
              </li>
              <li>
                <button type="button" onClick={onOpenOphtalbox}>
                  Ophtalbox
                </button>
              </li>
              <li>
                <a href="https://epharma.ophtalmic.fr" target="_blank" rel="noopener noreferrer">
                  E-PHARMA (Pharmaciens)
                </a>
              </li>
              <li>
                <a href="https://ophtalmic.elmg.net/" target="_blank" rel="noopener noreferrer">
                  Ophtalmic Academy
                </a>
              </li>
            </ul>
          </div>

          {/* Company & Recruitment */}
          <div>
            <h3 className="footer-col-title">La Compagnie</h3>
            <ul className="footer-links">
              <li>
                <a
                  href="/le-mot-du-president"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigateTo('/le-mot-du-president');
                  }}
                >
                  Le mot du Président
                </a>
              </li>
              <li>
                <a
                  href="/recrutement"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigateTo('/recrutement');
                  }}
                >
                  Recrutement
                </a>
              </li>
              <li>
                <a
                  href="/questions-frequentes"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigateTo('/questions-frequentes');
                  }}
                >
                  Questions fréquentes
                </a>
              </li>
              <li>
                <a
                  href="/medias-et-videos"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigateTo('/medias-et-videos');
                  }}
                >
                  Médias & Vidéos
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Dedicated Public Locators Strip (Opticiens partenaires + Annuaire Ophtalmologistes) */}
        <div className="footer-locators-bar">
          <span className="footer-locators-label">Trouver un professionnel</span>
          <div className="footer-locators-links">
            <a
              href="/opticiens-partenaires"
              className="footer-locator-link"
              onClick={(e) => {
                e.preventDefault();
                onNavigateTo('/opticiens-partenaires');
              }}
            >
              <span>Opticiens partenaires</span>
              <span className="footer-locator-arrow" aria-hidden="true">→</span>
            </a>
            <a
              href="/annuaire-ophtalmologistes"
              className="footer-locator-link"
              onClick={(e) => {
                e.preventDefault();
                onNavigateTo('/annuaire-ophtalmologistes');
              }}
            >
              <span>Annuaire Ophtalmologistes</span>
              <span className="footer-locator-arrow" aria-hidden="true">→</span>
            </a>
          </div>
        </div>

        <div className="footer-bottom">
          <div>
            <span>{COMPANY_INFO.copyright}</span>
          </div>

          <ul className="footer-legal-list">
            {COMPANY_INFO.legalLinks.map((item) => (
              <li key={item.label}>
                {item.href.startsWith('/') ? (
                  <a
                    href={item.href}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigateTo(item.href);
                    }}
                  >
                    {item.label}
                  </a>
                ) : (
                  <a href={item.href} target="_blank" rel="noopener noreferrer">
                    {item.label}
                  </a>
                )}
              </li>
            ))}
          </ul>

          <ul className="footer-social-list" aria-label="Réseaux sociaux">
            {COMPANY_INFO.socialLinks.map((item) => (
              <li key={item.label}>
                <a href={item.href} target="_blank" rel="noopener noreferrer">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
