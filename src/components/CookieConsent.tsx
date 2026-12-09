import { useEffect, useState } from 'react';
import { useLocale } from '../i18n/LocaleContext';

const STORAGE_KEY = 'ophtalmic_cookie_consent_v1';
const SIX_MONTHS_MS = 180 * 24 * 60 * 60 * 1000;

export interface CookieConsentState {
  version: 1;
  necessary: true;
  analytics: boolean;
  media: boolean;
  updatedAt: number;
  expiresAt: number;
}

function readStoredConsent(): CookieConsentState | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<CookieConsentState>;
    if (
      parsed.version !== 1 ||
      typeof parsed.expiresAt !== 'number' ||
      Date.now() > parsed.expiresAt
    ) {
      return null;
    }
    return {
      version: 1,
      necessary: true,
      analytics: Boolean(parsed.analytics),
      media: Boolean(parsed.media),
      updatedAt: typeof parsed.updatedAt === 'number' ? parsed.updatedAt : Date.now(),
      expiresAt: parsed.expiresAt,
    };
  } catch {
    return null;
  }
}

function saveConsent(analytics: boolean, media: boolean): CookieConsentState {
  const now = Date.now();
  const next: CookieConsentState = {
    version: 1,
    necessary: true,
    analytics,
    media,
    updatedAt: now,
    expiresAt: now + SIX_MONTHS_MS,
  };
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    // ignore storage quota errors
  }
  window.dispatchEvent(new CustomEvent('ophtalmic:cookie-consent', { detail: next }));
  return next;
}

interface CookieConsentProps {
  /** Delay banner reveal while homepage preloader is active */
  blocked?: boolean;
  /** External trigger counter to open the preferences modal from Footer */
  openPrefsSignal: number;
  onNavigateTo: (selector: string) => void;
}

export function CookieConsent({
  blocked = false,
  openPrefsSignal,
  onNavigateTo,
}: CookieConsentProps) {
  const { t } = useLocale();
  const [consent, setConsent] = useState<CookieConsentState | null>(() => readStoredConsent());
  const [showPrefs, setShowPrefs] = useState(false);
  const [analytics, setAnalytics] = useState<boolean>(() => consent?.analytics ?? false);
  const [media, setMedia] = useState<boolean>(() => consent?.media ?? false);

  // Open preferences modal when triggered from Footer "Gestion des cookies"
  useEffect(() => {
    if (openPrefsSignal === 0) return;
    const stored = readStoredConsent();
    setAnalytics(stored?.analytics ?? false);
    setMedia(stored?.media ?? false);
    setShowPrefs(true);
  }, [openPrefsSignal]);

  // Close preferences modal on ESC
  useEffect(() => {
    if (!showPrefs) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setShowPrefs(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [showPrefs]);

  const handleAcceptAll = () => {
    const saved = saveConsent(true, true);
    setConsent(saved);
    setAnalytics(true);
    setMedia(true);
    setShowPrefs(false);
  };

  const handleRejectAll = () => {
    const saved = saveConsent(false, false);
    setConsent(saved);
    setAnalytics(false);
    setMedia(false);
    setShowPrefs(false);
  };

  const handleSaveCustom = () => {
    const saved = saveConsent(analytics, media);
    setConsent(saved);
    setShowPrefs(false);
  };

  const showBanner = !blocked && consent === null && !showPrefs;

  return (
    <>
      {/* ── FLOATING CNIL-COMPLIANT BOTTOM BANNER ── */}
      {showBanner && (
        <aside
          className="cookie-banner"
          role="dialog"
          aria-live="polite"
          aria-label={t('Gestion des cookies', 'Cookie preferences')}
        >
          <div className="cookie-banner-inner">
            <div className="cookie-banner-copy">
              <p className="cookie-banner-kicker">
                {t('Ophtalmic Compagnie · Confidentialité', 'Ophtalmic Compagnie · Privacy')}
              </p>
              <p className="cookie-banner-text">
                {t(
                  'Nous utilisons des cookies afin d’assurer le bon fonctionnement du site, mesurer son audience et vous proposer des contenus adaptés. Vous pouvez accepter, refuser ou personnaliser vos choix à tout moment.',
                  'We use cookies to ensure the proper functioning of the site, measure audience statistics, and offer tailored content. You may accept, decline, or customize your preferences at any time.'
                )}{' '}
                <button
                  type="button"
                  className="cookie-inline-link"
                  onClick={() => onNavigateTo('/mentions-legales')}
                >
                  {t('En savoir plus', 'Learn more')}
                </button>
              </p>
            </div>

            <div className="cookie-banner-actions">
              <button
                type="button"
                className="cookie-btn cookie-btn--ghost"
                onClick={() => setShowPrefs(true)}
              >
                {t('Personnaliser', 'Customize')}
              </button>
              <button
                type="button"
                className="cookie-btn cookie-btn--outline"
                onClick={handleRejectAll}
              >
                {t('Tout refuser', 'Decline all')}
              </button>
              <button
                type="button"
                className="cookie-btn cookie-btn--primary"
                onClick={handleAcceptAll}
              >
                {t('Tout accepter', 'Accept all')}
              </button>
            </div>
          </div>
        </aside>
      )}

      {/* ── GRANULAR COOKIE PREFERENCES MODAL ── */}
      {showPrefs && (
        <div
          className="cookie-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="cookie-modal-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) setShowPrefs(false);
          }}
        >
          <div className="cookie-modal-panel" data-lenis-prevent>
            <div className="cookie-modal-head">
              <div>
                <p className="cookie-banner-kicker" style={{ marginBottom: '0.45rem' }}>
                  {t('Protection des données · RGPD & CNIL', 'Data protection · GDPR')}
                </p>
                <h2 id="cookie-modal-title" className="cookie-modal-title">
                  {t('Paramètres des cookies', 'Cookie preferences')}
                </h2>
              </div>
              <button
                type="button"
                className="cookie-modal-close"
                aria-label={t('Fermer', 'Close')}
                onClick={() => setShowPrefs(false)}
              >
                ×
              </button>
            </div>

            <p className="cookie-modal-intro">
              {t(
                'Choisissez les catégories de cookies que vous autorisez sur ophtalmic-compagnie.fr. Vos préférences sont conservées pendant 6 mois et restent modifiables à tout moment depuis le pied de page.',
                'Choose which cookie categories you allow on ophtalmic-compagnie.fr. Your preferences are stored for 6 months and can be updated at any time from the footer.'
              )}
            </p>

            <div className="cookie-cat-list">
              {/* Strictly Necessary */}
              <div className="cookie-cat-row">
                <div className="cookie-cat-info">
                  <div className="cookie-cat-title-row">
                    <h3 className="cookie-cat-name">
                      {t('Cookies strictement nécessaires', 'Strictly necessary cookies')}
                    </h3>
                    <span className="cookie-cat-badge">
                      {t('Toujours actifs', 'Always active')}
                    </span>
                  </div>
                  <p className="cookie-cat-desc">
                    {t(
                      'Indispensables à la navigation, à la sécurité du site et à la mémorisation de votre choix de langue (FR/EN) ainsi que de vos préférences cookies.',
                      'Essential for site navigation, security, and remembering your language preference (FR/EN) as well as your cookie choices.'
                    )}
                  </p>
                </div>
                <div className="cookie-toggle is-locked is-on" aria-disabled="true">
                  <span className="cookie-toggle-thumb" />
                </div>
              </div>

              {/* Analytics */}
              <div className="cookie-cat-row">
                <div className="cookie-cat-info">
                  <h3 className="cookie-cat-name">
                    {t('Mesure d’audience & statistiques', 'Analytics & audience measurement')}
                  </h3>
                  <p className="cookie-cat-desc">
                    {t(
                      'Nous aident à comprendre la fréquentation des pages et à améliorer l’ergonomie du site, de manière agrégée et respectueuse de votre vie privée.',
                      'Help us understand page visits and refine site ergonomics in an aggregated, privacy-respecting manner.'
                    )}
                  </p>
                </div>
                <button
                  type="button"
                  role="switch"
                  aria-checked={analytics}
                  aria-label={t('Mesure d’audience & statistiques', 'Analytics & audience measurement')}
                  className={`cookie-toggle ${analytics ? 'is-on' : ''}`}
                  onClick={() => setAnalytics((v) => !v)}
                >
                  <span className="cookie-toggle-thumb" />
                </button>
              </div>

              {/* Media & Maps */}
              <div className="cookie-cat-row">
                <div className="cookie-cat-info">
                  <h3 className="cookie-cat-name">
                    {t('Contenus enrichis & cartes interactives', 'Rich media & interactive maps')}
                  </h3>
                  <p className="cookie-cat-desc">
                    {t(
                      'Permettent d’afficher nos cartes interactives (opticiens partenaires, annuaire ophtalmologistes) et contenus vidéo intégrés.',
                      'Enable interactive maps (partner opticians, ophthalmologist directory) and embedded video content.'
                    )}
                  </p>
                </div>
                <button
                  type="button"
                  role="switch"
                  aria-checked={media}
                  aria-label={t('Contenus enrichis & cartes interactives', 'Rich media & interactive maps')}
                  className={`cookie-toggle ${media ? 'is-on' : ''}`}
                  onClick={() => setMedia((v) => !v)}
                >
                  <span className="cookie-toggle-thumb" />
                </button>
              </div>
            </div>

            <div className="cookie-modal-foot">
              <button
                type="button"
                className="cookie-inline-link"
                onClick={() => {
                  setShowPrefs(false);
                  onNavigateTo('/mentions-legales');
                }}
              >
                {t('Consulter les mentions légales', 'View legal notice')}
              </button>

              <div className="cookie-modal-actions">
                <button
                  type="button"
                  className="cookie-btn cookie-btn--outline"
                  onClick={handleRejectAll}
                >
                  {t('Tout refuser', 'Decline all')}
                </button>
                <button
                  type="button"
                  className="cookie-btn cookie-btn--ghost"
                  onClick={handleSaveCustom}
                >
                  {t('Enregistrer mes choix', 'Save choices')}
                </button>
                <button
                  type="button"
                  className="cookie-btn cookie-btn--primary"
                  onClick={handleAcceptAll}
                >
                  {t('Tout accepter', 'Accept all')}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
