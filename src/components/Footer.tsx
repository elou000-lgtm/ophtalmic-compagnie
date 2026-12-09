import { getCompanyInfo, getExpertiseAreas } from '../data/ophtalmic';
import { useLocale } from '../i18n/LocaleContext';

interface FooterProps {
  onNavigateTo: (selector: string) => void;
  onOpenOphtalbox: () => void;
  onOpenCookies?: () => void;
}

export function Footer({
  onNavigateTo,
  onOpenOphtalbox: _onOpenOphtalbox,
  onOpenCookies,
}: FooterProps) {
  const { locale, t } = useLocale();
  const companyInfo = getCompanyInfo(locale);
  const expertiseAreas = getExpertiseAreas(locale);

  return (
    <footer className="site-footer" data-header-theme="dark">
      <div className="shell">
        <div className="footer-top">
          {/* Company Info */}
          <div>
            <a
              href="#hero"
              aria-label={t('Ophtalmic Compagnie — Haut de page', 'Ophtalmic Compagnie — Back to top')}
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
              {companyInfo.addressLines.map((line) => (
                <div key={line}>{line}</div>
              ))}
              <a href={companyInfo.phoneHref} className="footer-phone">
                {companyInfo.phoneDisplay}
              </a>
            </address>
          </div>

          {/* Main Navigation */}
          <div>
            <h3 className="footer-col-title">{t('Navigation', 'Navigation')}</h3>
            <ul className="footer-links">
              <li>
                <a
                  href="/innovation"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigateTo('/innovation');
                  }}
                >
                  {t('Innovation & R&D', 'Innovation & R&D')}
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
                  {t('Actualités', 'News')}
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
                  {t('La Compagnie & Historique', 'The Company & Heritage')}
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
                  {t('Contactez-nous', 'Contact Us')}
                </a>
              </li>
            </ul>
          </div>

          {/* Business Areas */}
          <div>
            <h3 className="footer-col-title">{t('Nos métiers', 'Our Expertise')}</h3>
            <ul className="footer-links">
              {expertiseAreas.map((area) => (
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
            <h3 className="footer-col-title">{t('Espaces pros', 'Pro Portals')}</h3>
            <ul className="footer-links">
              <li>
                <a
                  href="https://www.ophtalmic-espace.fr"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {t('E-SPACE (Opticiens)', 'E-SPACE (Opticians)')}
                </a>
              </li>
              <li>
                <a href="https://www.ophtalweb.fr" target="_blank" rel="noopener noreferrer">
                  {t('OPHTALWEB (Ophtalmologistes)', 'OPHTALWEB (Ophthalmologists)')}
                </a>
              </li>
              <li>
                <a href="https://epharma.ophtalmic.fr" target="_blank" rel="noopener noreferrer">
                  {t('E-PHARMA (Pharmaciens)', 'E-PHARMA (Pharmacists)')}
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
            <h3 className="footer-col-title">{t('La Compagnie', 'The Company')}</h3>
            <ul className="footer-links">
              <li>
                <a
                  href="/le-mot-du-president"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigateTo('/le-mot-du-president');
                  }}
                >
                  {t('Le mot du Président', "President's Message")}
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
                  {t('Recrutement', 'Careers')}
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
                  {t('Questions fréquentes', 'FAQ')}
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
                  {t('Médias & Vidéos', 'Media & Videos')}
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Dedicated Public Locators Strip (Opticiens partenaires + Annuaire Ophtalmologistes) */}
        <div className="footer-locators-bar">
          <span className="footer-locators-label">
            {t('Conseil & réseau optique', 'Guidance & Eye Care Network')}
          </span>
          <div className="footer-locators-links">
            <a
              href="/trouver-ma-solution"
              className="footer-locator-link footer-locator-link--guide"
              onClick={(e) => {
                e.preventDefault();
                onNavigateTo('/trouver-ma-solution');
              }}
            >
              <span>{t('Trouver ma solution visuelle', 'Find my visual solution')}</span>
              <span className="footer-locator-arrow" aria-hidden="true">→</span>
            </a>
            <a
              href="/opticiens-partenaires"
              className="footer-locator-link"
              onClick={(e) => {
                e.preventDefault();
                onNavigateTo('/opticiens-partenaires');
              }}
            >
              <span>{t('Opticiens partenaires', 'Partner Opticians')}</span>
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
              <span>{t('Annuaire Ophtalmologistes', 'Ophthalmologists Directory')}</span>
              <span className="footer-locator-arrow" aria-hidden="true">→</span>
            </a>
          </div>
        </div>

        <div className="footer-bottom">
          <div>
            <span>{companyInfo.copyright}</span>
          </div>

          <ul className="footer-legal-list">
            {companyInfo.legalLinks.map((item) => (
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
            {onOpenCookies && (
              <li>
                <button
                  type="button"
                  className="footer-cookie-btn"
                  onClick={onOpenCookies}
                >
                  {t('Gestion des cookies', 'Cookie settings')}
                </button>
              </li>
            )}
          </ul>

          <ul className="footer-social-list" aria-label={t('Réseaux sociaux', 'Social media')}>
            {companyInfo.socialLinks.map((item) => (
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
