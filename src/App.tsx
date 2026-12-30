import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { Header } from './components/Header';
import { CinematicHero } from './components/CinematicHero';
import { BrandStatement } from './components/BrandStatement';
import { ExpertiseSection } from './components/ExpertiseSection';
import { ProductsShowcase } from './components/ProductsShowcase';
import { FrenchExpertise } from './components/FrenchExpertise';
import { LaboratoryFullSection } from './components/LaboratoryFullSection';
import { ResearchSection } from './components/ResearchSection';
import { RecentNewsSection } from './components/RecentNewsSection';
import { ProfessionalEcosystem } from './components/ProfessionalEcosystem';
import { FinalStatement } from './components/FinalStatement';
import { Footer } from './components/Footer';
import { OphtalboxModal } from './components/OphtalboxModal';
import { GlobalSearchModal } from './components/GlobalSearchModal';
import { VisualAdvisorSection } from './components/VisualAdvisorSection';
import { HomeVisualAdvisorTeaser } from './components/HomeVisualAdvisorTeaser';
import { CookieConsent } from './components/CookieConsent';
import { SitePreloader } from './components/SitePreloader';
import { ActualitesPage } from './pages/ActualitesPage';
import { ArticleDetailPage } from './pages/ArticleDetailPage';
import { LentillesPage } from './pages/LentillesPage';
import { LensDetailPage } from './pages/LensDetailPage';
import { VerresPage } from './pages/VerresPage';
import { VerreDetailPage } from './pages/VerreDetailPage';
import { ColorationsPage } from './pages/ColorationsPage';
import { DynamiOsmPage } from './pages/DynamiOsmPage';
import { HistoriquePage } from './pages/HistoriquePage';
import { ServicesPage } from './pages/ServicesPage';
import { MonturesPage } from './pages/MonturesPage';
import { MovitraPage } from './pages/MovitraPage';
import { RecrutementPage } from './pages/RecrutementPage';
import { FaqPage } from './pages/FaqPage';
import { MentionsLegalesPage } from './pages/MentionsLegalesPage';
import { SunshineActPage } from './pages/SunshineActPage';
import { EgaliteProfessionnellePage } from './pages/EgaliteProfessionnellePage';
import { InnovationPage } from './pages/InnovationPage';
import { SolutionsEntretienPage } from './pages/SolutionsEntretienPage';
import { ContactPage } from './pages/ContactPage';
import { SantePage } from './pages/SantePage';
import { MotDuPresidentPage } from './pages/MotDuPresidentPage';
import { OisPage } from './pages/OisPage';
import { RexonEyePage } from './pages/RexonEyePage';
import { MediasVideosPage } from './pages/MediasVideosPage';
import { OpticiensPartenairesPage } from './pages/OpticiensPartenairesPage';
import { AnnuaireOphtalmologistesPage } from './pages/AnnuaireOphtalmologistesPage';
import { ClearPlusPage } from './pages/ClearPlusPage';
import { getArticleBySlug } from './data/actualites';
import { getLensById } from './data/lentilles';
import { getVerreById } from './data/verres';
import { useLocale } from './i18n/LocaleContext';

gsap.registerPlugin(ScrollTrigger);

type AppRoute =
  | { page: 'home' }
  | { page: 'actualites' }
  | { page: 'article'; slug: string }
  | { page: 'lentilles' }
  | { page: 'lens'; id: string }
  | { page: 'verres' }
  | { page: 'verre'; id: string }
  | { page: 'historique' }
  | { page: 'services' }
  | { page: 'montures' }
  | { page: 'movitra' }
  | { page: 'recrutement' }
  | { page: 'faq' }
  | { page: 'mentions' }
  | { page: 'sunshine' }
  | { page: 'egalite' }
  | { page: 'innovation' }
  | { page: 'solutions' }
  | { page: 'contact' }
  | { page: 'sante' }
  | { page: 'president' }
  | { page: 'ois' }
  | { page: 'rexon-eye' }
  | { page: 'medias' }
  | { page: 'partenaires' }
  | { page: 'annuaire' }
  | { page: 'clearplus' }
  | { page: 'advisor' };

function readRoute(): AppRoute {
  const p = window.location.pathname.replace(/\/+$/, '') || '/';
  if (p === '/actualites') return { page: 'actualites' };
  if (p === '/lentilles-de-contact') return { page: 'lentilles' };
  if (p === '/verres-et-montures') return { page: 'verres' };
  if (p === '/historique') return { page: 'historique' };
  if (p === '/services') return { page: 'services' };
  if (p === '/montures') return { page: 'montures' };
  if (p === '/montures/movitra' || p === '/movitra') return { page: 'movitra' };
  if (p === '/recrutement') return { page: 'recrutement' };
  if (p === '/questions-frequentes') return { page: 'faq' };
  if (p === '/mentions-legales') return { page: 'mentions' };
  if (p === '/sunshine-act') return { page: 'sunshine' };
  if (p === '/egalite-professionnelle') return { page: 'egalite' };
  if (p === '/innovation') return { page: 'innovation' };
  if (p === '/solutions-dentretien') return { page: 'solutions' };
  if (p === '/contact') return { page: 'contact' };
  if (p === '/sante') return { page: 'sante' };
  if (p === '/le-mot-du-president') return { page: 'president' };
  if (p === '/instruments') return { page: 'ois' };
  if (p === '/instruments/rexon-eye' || p === '/rexon-eye') return { page: 'rexon-eye' };
  if (p === '/medias-et-videos') return { page: 'medias' };
  if (p === '/opticiens-partenaires') return { page: 'partenaires' };
  if (p === '/annuaire-ophtalmologistes') return { page: 'annuaire' };
  if (p === '/clearplus' || p === '/accessoires') return { page: 'clearplus' };
  if (p === '/trouver-ma-solution' || p === '/trouver-ma-solution-visuelle') return { page: 'advisor' };
  if (p.startsWith('/verres-et-montures/')) {
    const id = p.slice('/verres-et-montures/'.length);
    if (id && getVerreById(id)) {
      return { page: 'verre', id };
    }
    return { page: 'verres' };
  }
  if (p.startsWith('/lentilles-de-contact/')) {
    const id = p.slice('/lentilles-de-contact/'.length);
    if (id && getLensById(id)) {
      return { page: 'lens', id };
    }
    return { page: 'lentilles' };
  }
  if (p.startsWith('/actualites/')) {
    const slug = p.slice('/actualites/'.length);
    if (slug && getArticleBySlug(slug)) {
      return { page: 'article', slug };
    }
    return { page: 'actualites' };
  }
  return { page: 'home' };
}

function routeToPath(r: AppRoute): string {
  if (r.page === 'actualites') return '/actualites';
  if (r.page === 'lentilles') return '/lentilles-de-contact';
  if (r.page === 'lens') return `/lentilles-de-contact/${r.id}`;
  if (r.page === 'verres') return '/verres-et-montures';
  if (r.page === 'verre') return `/verres-et-montures/${r.id}`;
  if (r.page === 'historique') return '/historique';
  if (r.page === 'services') return '/services';
  if (r.page === 'montures') return '/montures';
  if (r.page === 'movitra') return '/montures/movitra';
  if (r.page === 'recrutement') return '/recrutement';
  if (r.page === 'faq') return '/questions-frequentes';
  if (r.page === 'mentions') return '/mentions-legales';
  if (r.page === 'sunshine') return '/sunshine-act';
  if (r.page === 'egalite') return '/egalite-professionnelle';
  if (r.page === 'innovation') return '/innovation';
  if (r.page === 'solutions') return '/solutions-dentretien';
  if (r.page === 'contact') return '/contact';
  if (r.page === 'sante') return '/sante';
  if (r.page === 'president') return '/le-mot-du-president';
  if (r.page === 'ois') return '/instruments';
  if (r.page === 'rexon-eye') return '/instruments/rexon-eye';
  if (r.page === 'medias') return '/medias-et-videos';
  if (r.page === 'partenaires') return '/opticiens-partenaires';
  if (r.page === 'annuaire') return '/annuaire-ophtalmologistes';
  if (r.page === 'clearplus') return '/clearplus';
  if (r.page === 'advisor') return '/trouver-ma-solution';
  if (r.page === 'article') return `/actualites/${r.slug}`;
  return '/';
}

export function App() {
  const { locale, t } = useLocale();
  const lenisRef = useRef<Lenis | null>(null);
  const lenisTickRef = useRef<((time: number) => void) | null>(null);
  const isPopNavRef = useRef(false);
  const pendingHashRef = useRef<string | null>(null);
  const transitionTimersRef = useRef<number[]>([]);

  const destroyLenis = useCallback(() => {
    if (lenisTickRef.current) {
      gsap.ticker.remove(lenisTickRef.current);
      lenisTickRef.current = null;
    }
    if (lenisRef.current) {
      lenisRef.current.destroy();
      lenisRef.current = null;
    }
  }, []);
  const [ophtalboxOpen, setOphtalboxOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [cookiePrefsSignal, setCookiePrefsSignal] = useState(0);
  const [advisorKey, setAdvisorKey] = useState(0);
  const [routeNonce, setRouteNonce] = useState(0);
  const [routeVeilActive, setRouteVeilActive] = useState(false);
  const [route, setRoute] = useState<AppRoute>(() => readRoute());
  const [showHomePreloader, setShowHomePreloader] = useState(() => readRoute().page === 'home');

  useEffect(() => {
    const onGlobalKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((v) => !v);
      }
    };
    window.addEventListener('keydown', onGlobalKey);
    return () => window.removeEventListener('keydown', onGlobalKey);
  }, []);

  useEffect(() => {
    document.title =
      locale === 'en'
        ? 'Ophtalmic Compagnie — French Optical Craftsmanship & Contactology'
        : 'Ophtalmic Compagnie — Haute Optique & Contactologie Française';
  }, [locale]);

  useEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }
    const onPop = (e: PopStateEvent) => {
      isPopNavRef.current = true;
      const savedY =
        typeof (e.state as { scrollY?: unknown } | null)?.scrollY === 'number'
          ? (e.state as { scrollY: number }).scrollY
          : 0;
      ScrollTrigger.getAll().forEach((st) => st.kill(true));
      setRoute(readRoute());
      const restore = () => {
        ScrollTrigger.refresh();
        if (lenisRef.current) {
          lenisRef.current.scrollTo(savedY, { immediate: true });
        } else {
          window.scrollTo({ top: savedY, behavior: 'auto' });
        }
      };
      window.setTimeout(restore, 180);
      window.setTimeout(restore, 440);
    };
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  // Initialize a fresh Lenis instance per route (after useLayoutEffect has snapped scrollY to 0)
  // so wheel inertia or scroll offsets from the previous page can NEVER bleed into the new page.
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    destroyLenis();

    const lenis = new Lenis({
      duration: 1.25,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.4,
      stopInertiaOnNavigate: true,
    });
    lenisRef.current = lenis;

    lenis.on('scroll', ScrollTrigger.update);

    const onTick = (time: number) => {
      lenis.raf(time * 1000);
    };
    lenisTickRef.current = onTick;
    gsap.ticker.add(onTick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      destroyLenis();
    };
  }, [route, advisorKey, destroyLenis]);

  // Restrained, intentional editorial scroll reveals for sections after Hero
  useEffect(() => {
    if (route.page !== 'home') return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      // Subtle editorial text rises
      gsap.utils.toArray<HTMLElement>('.reveal-fade').forEach((el) => {
        gsap.fromTo(
          el,
          { y: 24, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.95,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 95%',
              once: true,
              fastScrollEnd: true,
            },
          }
        );
      });

      // Architectural image mask reveals & gentle depth zoom
      gsap.utils.toArray<HTMLElement>('.reveal-media').forEach((frame) => {
        const img = frame.querySelector('img');
        gsap.fromTo(
          frame,
          { clipPath: 'inset(8% 0% 0% 0%)', opacity: 0.25 },
          {
            clipPath: 'inset(0% 0% 0% 0%)',
            opacity: 1,
            duration: 1.25,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: frame,
              start: 'top 86%',
              once: true,
            },
          }
        );

        if (img) {
          gsap.fromTo(
            img,
            { scale: 1.09 },
            {
              scale: 1.0,
              duration: 1.5,
              ease: 'power2.out',
              scrollTrigger: {
                trigger: frame,
                start: 'top 90%',
                end: 'bottom 20%',
                scrub: 0.9,
              },
            }
          );
        }
      });
    });

    // Ensure ScrollTrigger recalculates cleanly once fonts and layout settle
    const refreshTimer = window.setTimeout(() => ScrollTrigger.refresh(), 300);

    return () => {
      window.clearTimeout(refreshTimer);
      ctx.revert();
    };
  }, [route]);

  // Guarantee scrollY === 0 synchronously BEFORE child useEffects (GSAP ScrollTrigger heroes) mount
  useLayoutEffect(() => {
    if (isPopNavRef.current) {
      isPopNavRef.current = false;
      return;
    }
    const forceTop = () => {
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior });
      document.documentElement.scrollTop = 0;
      document.body.scrollTop = 0;
      if (lenisRef.current) {
        lenisRef.current.resize();
        lenisRef.current.scrollTo(0, { immediate: true, force: true });
      }
    };
    forceTop();
    // If navigating directly to a hash anchor (e.g. /sante#sante-diagnostic),
    // do NOT schedule delayed forceTop timers that would snap the page back to 0!
    if (pendingHashRef.current) {
      return;
    }
    const raf1 = window.requestAnimationFrame(forceTop);
    const t50 = window.setTimeout(forceTop, 50);
    const t200 = window.setTimeout(forceTop, 200);
    return () => {
      window.cancelAnimationFrame(raf1);
      window.clearTimeout(t50);
      window.clearTimeout(t200);
    };
  }, [route, advisorKey]);

  const navigateRoute = useCallback((nextRoute: AppRoute, hashAfter?: string) => {
    // Clear any in-flight route transition timers
    transitionTimersRef.current.forEach((id) => window.clearTimeout(id));
    transitionTimersRef.current = [];
    pendingHashRef.current = hashAfter ?? null;

    // Immediately kill any active Lenis inertia / scroll tween and blur focused link
    destroyLenis();
    if (document.activeElement instanceof HTMLElement) {
      document.activeElement.blur();
    }

    const performSwap = () => {
      // Capture current scroll position BEFORE killing GSAP pin-spacers so Back restores exact spot
      const currentScrollY = window.scrollY;
      try {
        window.history.replaceState(
          { ...(window.history.state || {}), scrollY: currentScrollY },
          '',
          window.location.pathname + window.location.search + window.location.hash
        );
      } catch {
        // ignore history errors
      }

      // Revert GSAP pin-spacers cleanly before React unmounts pinned sections
      ScrollTrigger.getAll().forEach((st) => st.kill(true));

      // Reset scroll position BEFORE mounting the next route so GSAP scrub heroes start at progress 0
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior });
      document.documentElement.scrollTop = 0;
      document.body.scrollTop = 0;

      const nextPath = routeToPath(nextRoute);
      const nextUrl = hashAfter ? `${nextPath}${hashAfter}` : nextPath;
      if (window.location.pathname + window.location.hash !== nextUrl) {
        window.history.pushState({ scrollY: 0 }, '', nextUrl);
      }
      if (nextRoute.page === 'advisor') {
        setAdvisorKey((k) => k + 1);
      }
      isPopNavRef.current = false;
      setRouteNonce((n) => n + 1);
      setRoute(nextRoute);

      const jumpToHashInstant = () => {
        if (!hashAfter) return false;
        const el = document.querySelector<HTMLElement>(hashAfter);
        if (!el) return false;
        const offset = hashAfter === '#sante-diagnostic' ? 0 : -72;
        const targetTop = Math.max(0, Math.round(el.getBoundingClientRect().top + window.scrollY + offset));
        window.scrollTo({ top: targetTop, left: 0, behavior: 'instant' as ScrollBehavior });
        document.documentElement.scrollTop = targetTop;
        document.body.scrollTop = targetTop;
        if (lenisRef.current) {
          lenisRef.current.resize();
          lenisRef.current.scrollTo(targetTop, { immediate: true, force: true });
        }
        window.dispatchEvent(new Event('scroll'));
        return true;
      };

      const tRefresh = window.setTimeout(() => {
        if (!hashAfter) {
          window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior });
          document.documentElement.scrollTop = 0;
          document.body.scrollTop = 0;
        } else {
          jumpToHashInstant();
        }
        lenisRef.current?.resize();
        ScrollTrigger.refresh();
      }, 90);
      transitionTimersRef.current.push(tRefresh);

      if (hashAfter) {
        const tHash = window.setTimeout(() => {
          ScrollTrigger.refresh();
          jumpToHashInstant();
        }, 170);
        const tHashSettle = window.setTimeout(() => {
          ScrollTrigger.refresh();
          jumpToHashInstant();
          pendingHashRef.current = null;
        }, 320);
        transitionTimersRef.current.push(tHash, tHashSettle);
      }
    };

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      performSwap();
      return;
    }

    setRouteVeilActive(true);
    const tSwap = window.setTimeout(() => {
      performSwap();
      const tReveal = window.setTimeout(() => {
        setRouteVeilActive(false);
      }, hashAfter ? 185 : 45);
      transitionTimersRef.current.push(tReveal);
    }, 130);
    transitionTimersRef.current.push(tSwap);
  }, [destroyLenis]);

  const handleNavigateTo = useCallback(
    (rawSelector: string) => {
      let selector = rawSelector;
      let hashAfter: string | undefined;
      if (rawSelector.startsWith('/') && rawSelector.includes('#')) {
        const hashIdx = rawSelector.indexOf('#');
        selector = rawSelector.slice(0, hashIdx) || '/';
        hashAfter = rawSelector.slice(hashIdx);
      }

      if (selector === '/actualites') {
        navigateRoute({ page: 'actualites' }, hashAfter);
        return;
      }

      if (selector === '/lentilles-de-contact') {
        navigateRoute({ page: 'lentilles' }, hashAfter);
        return;
      }

      if (selector.startsWith('/lentilles-de-contact/')) {
        const id = selector.slice('/lentilles-de-contact/'.length);
        navigateRoute({ page: 'lens', id }, hashAfter);
        return;
      }

      if (selector === '/verres-et-montures') {
        navigateRoute({ page: 'verres' }, hashAfter);
        return;
      }

      if (selector === '/historique') {
        navigateRoute({ page: 'historique' }, hashAfter);
        return;
      }

      if (selector === '/services') {
        navigateRoute({ page: 'services' }, hashAfter);
        return;
      }

      if (selector === '/montures') {
        navigateRoute({ page: 'montures' }, hashAfter);
        return;
      }

      if (selector === '/recrutement') {
        navigateRoute({ page: 'recrutement' }, hashAfter);
        return;
      }

      if (selector === '/montures/movitra' || selector === '/movitra') {
        navigateRoute({ page: 'movitra' }, hashAfter);
        return;
      }

      if (selector === '/questions-frequentes') {
        navigateRoute({ page: 'faq' }, hashAfter);
        return;
      }

      if (selector === '/mentions-legales') {
        navigateRoute({ page: 'mentions' }, hashAfter);
        return;
      }

      if (selector === '/sunshine-act') {
        navigateRoute({ page: 'sunshine' }, hashAfter);
        return;
      }

      if (selector === '/egalite-professionnelle') {
        navigateRoute({ page: 'egalite' }, hashAfter);
        return;
      }

      if (selector === '/innovation') {
        navigateRoute({ page: 'innovation' }, hashAfter);
        return;
      }

      if (selector === '/solutions-dentretien') {
        navigateRoute({ page: 'solutions' }, hashAfter);
        return;
      }

      if (selector === '/contact') {
        navigateRoute({ page: 'contact' }, hashAfter);
        return;
      }

      if (selector === '/sante') {
        navigateRoute({ page: 'sante' }, hashAfter);
        return;
      }

      if (selector === '/clearplus' || selector === '/accessoires') {
        navigateRoute({ page: 'clearplus' }, hashAfter);
        return;
      }

      if (selector === '/le-mot-du-president') {
        navigateRoute({ page: 'president' }, hashAfter);
        return;
      }

      if (selector === '/instruments') {
        navigateRoute({ page: 'ois' }, hashAfter);
        return;
      }

      if (selector === '/instruments/rexon-eye' || selector === '/rexon-eye') {
        navigateRoute({ page: 'rexon-eye' }, hashAfter);
        return;
      }

      if (selector === '/medias-et-videos') {
        navigateRoute({ page: 'medias' }, hashAfter);
        return;
      }

      if (selector === '/opticiens-partenaires') {
        navigateRoute({ page: 'partenaires' }, hashAfter);
        return;
      }

      if (selector === '/annuaire-ophtalmologistes') {
        navigateRoute({ page: 'annuaire' }, hashAfter);
        return;
      }

      if (selector === '/trouver-ma-solution' || selector === '/trouver-ma-solution-visuelle') {
        navigateRoute({ page: 'advisor' }, hashAfter);
        return;
      }

      if (selector.startsWith('/verres-et-montures/')) {
        const id = selector.slice('/verres-et-montures/'.length);
        navigateRoute({ page: 'verre', id }, hashAfter);
        return;
      }

      if (selector.startsWith('/actualites/')) {
        const slug = selector.slice('/actualites/'.length);
        navigateRoute({ page: 'article', slug }, hashAfter);
        return;
      }

      if (selector === '/' || selector === '#hero') {
        if (route.page !== 'home') {
          navigateRoute({ page: 'home' });
          return;
        }
        if (lenisRef.current) {
          lenisRef.current.scrollTo(0, { duration: 1.4 });
        } else {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
        return;
      }

      if (route.page !== 'home') {
        navigateRoute({ page: 'home' }, selector);
        return;
      }

      const target = document.querySelector<HTMLElement>(selector);
      if (!target) return;

      if (lenisRef.current) {
        lenisRef.current.scrollTo(target, { offset: -64, duration: 1.45 });
      } else {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    },
    [route, navigateRoute]
  );

  const activeArticle = route.page === 'article' ? getArticleBySlug(route.slug, locale) : undefined;
  const activeLens = route.page === 'lens' ? getLensById(route.id, locale) : undefined;
  const activeVerre = route.page === 'verre' ? getVerreById(route.id, locale) : undefined;

  return (
    <>
      {showHomePreloader && route.page === 'home' && (
        <SitePreloader onDone={() => setShowHomePreloader(false)} />
      )}
      <a href="#main-content" className="sr-only">
        {t('Aller au contenu principal', 'Skip to main content')}
      </a>

      <Header
        routeKey={`${routeToPath(route)}-${routeNonce}`}
        onNavigateTo={handleNavigateTo}
        onOpenOphtalbox={() => setOphtalboxOpen(true)}
        onOpenSearch={() => setSearchOpen(true)}
      />

      <main id="main-content" key={`${routeToPath(route)}-${routeNonce}`}>
        {route.page === 'article' && activeArticle ? (
          <ArticleDetailPage
            article={activeArticle}
            onNavigateBack={() => navigateRoute({ page: 'actualites' })}
            onOpenArticle={(slug) => navigateRoute({ page: 'article', slug })}
            onNavigateTo={handleNavigateTo}
          />
        ) : route.page === 'actualites' ? (
          <ActualitesPage
            onOpenArticle={(slug) => navigateRoute({ page: 'article', slug })}
          />
        ) : route.page === 'lens' && activeLens ? (
          <LensDetailPage
            product={activeLens.product}
            family={activeLens.family}
            onNavigateBack={() => navigateRoute({ page: 'lentilles' })}
            onOpenLens={(id) => navigateRoute({ page: 'lens', id })}
            onOpenOphtalbox={() => setOphtalboxOpen(true)}
            onOpenLocator={() => navigateRoute({ page: 'partenaires' })}
          />
        ) : route.page === 'lentilles' ? (
          <LentillesPage
            onOpenOphtalbox={() => setOphtalboxOpen(true)}
            onOpenLens={(id) => navigateRoute({ page: 'lens', id })}
          />
        ) : route.page === 'verre' && route.id === 'dynami-osm' ? (
          <DynamiOsmPage
            onNavigateBack={() => navigateRoute({ page: 'verres' })}
            onOpenOphtalbox={() => setOphtalboxOpen(true)}
          />
        ) : route.page === 'verre' && route.id === 'colorations' ? (
          <ColorationsPage
            onNavigateBack={() => navigateRoute({ page: 'verres' })}
            onOpenVerre={(id) => navigateRoute({ page: 'verre', id })}
          />
        ) : route.page === 'verre' && activeVerre ? (
          <VerreDetailPage
            product={activeVerre.product}
            family={activeVerre.family}
            onNavigateBack={() => navigateRoute({ page: 'verres' })}
            onOpenVerre={(id) => navigateRoute({ page: 'verre', id })}
            onOpenOphtalbox={() => setOphtalboxOpen(true)}
          />
        ) : route.page === 'verres' ? (
          <VerresPage
            onOpenOphtalbox={() => setOphtalboxOpen(true)}
            onOpenVerre={(id) => navigateRoute({ page: 'verre', id })}
            onNavigateTo={handleNavigateTo}
          />
        ) : route.page === 'historique' ? (
          <HistoriquePage onNavigateTo={handleNavigateTo} />
        ) : route.page === 'services' ? (
          <ServicesPage
            onOpenOphtalbox={() => setOphtalboxOpen(true)}
            onNavigateTo={handleNavigateTo}
          />
        ) : route.page === 'montures' ? (
          <MonturesPage
            onOpenOphtalbox={() => setOphtalboxOpen(true)}
            onNavigateTo={handleNavigateTo}
          />
        ) : route.page === 'movitra' ? (
          <MovitraPage onNavigateTo={handleNavigateTo} />
        ) : route.page === 'recrutement' ? (
          <RecrutementPage onNavigateTo={handleNavigateTo} />
        ) : route.page === 'faq' ? (
          <FaqPage onNavigateTo={handleNavigateTo} />
        ) : route.page === 'mentions' ? (
          <MentionsLegalesPage onNavigateTo={handleNavigateTo} />
        ) : route.page === 'sunshine' ? (
          <SunshineActPage onNavigateTo={handleNavigateTo} />
        ) : route.page === 'egalite' ? (
          <EgaliteProfessionnellePage onNavigateTo={handleNavigateTo} />
        ) : route.page === 'innovation' ? (
          <InnovationPage
            onNavigateTo={handleNavigateTo}
            onOpenOphtalbox={() => setOphtalboxOpen(true)}
          />
        ) : route.page === 'solutions' ? (
          <SolutionsEntretienPage onNavigateTo={handleNavigateTo} />
        ) : route.page === 'contact' ? (
          <ContactPage onNavigateTo={handleNavigateTo} />
        ) : route.page === 'sante' ? (
          <SantePage onNavigateTo={handleNavigateTo} />
        ) : route.page === 'president' ? (
          <MotDuPresidentPage onNavigateTo={handleNavigateTo} />
        ) : route.page === 'ois' ? (
          <OisPage onNavigateTo={handleNavigateTo} />
        ) : route.page === 'rexon-eye' ? (
          <RexonEyePage onNavigateTo={handleNavigateTo} />
        ) : route.page === 'medias' ? (
          <MediasVideosPage onNavigateTo={handleNavigateTo} />
        ) : route.page === 'partenaires' ? (
          <OpticiensPartenairesPage onNavigateTo={handleNavigateTo} />
        ) : route.page === 'annuaire' ? (
          <AnnuaireOphtalmologistesPage onNavigateTo={handleNavigateTo} />
        ) : route.page === 'clearplus' ? (
          <ClearPlusPage onNavigateTo={handleNavigateTo} />
        ) : route.page === 'advisor' ? (
          <VisualAdvisorSection key={advisorKey} onNavigateTo={handleNavigateTo} standalone />
        ) : (
          <>
            <CinematicHero onNavigateTo={handleNavigateTo} />
            <BrandStatement />
            <ExpertiseSection onNavigateTo={handleNavigateTo} />
            <ProductsShowcase onNavigateTo={handleNavigateTo} />
            <FrenchExpertise onNavigateTo={handleNavigateTo} />
            <LaboratoryFullSection />
            <ResearchSection onNavigateTo={handleNavigateTo} />
            <RecentNewsSection
              onOpenArticle={(slug) => navigateRoute({ page: 'article', slug })}
              onNavigateTo={handleNavigateTo}
            />
            <ProfessionalEcosystem
              onOpenOphtalbox={() => setOphtalboxOpen(true)}
              onNavigateTo={handleNavigateTo}
            />
            <HomeVisualAdvisorTeaser onNavigateTo={handleNavigateTo} />
            <FinalStatement onNavigateTo={handleNavigateTo} />
          </>
        )}
      </main>

      <Footer
        key={routeToPath(route)}
        onNavigateTo={handleNavigateTo}
        onOpenOphtalbox={() => setOphtalboxOpen(true)}
        onOpenCookies={() => setCookiePrefsSignal((n) => n + 1)}
      />

      <OphtalboxModal open={ophtalboxOpen} onClose={() => setOphtalboxOpen(false)} />
      <GlobalSearchModal
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        onNavigateTo={handleNavigateTo}
      />
      <CookieConsent
        blocked
        openPrefsSignal={cookiePrefsSignal}
        onNavigateTo={handleNavigateTo}
      />

      <div
        className={`route-transition-veil ${routeVeilActive ? 'is-active' : ''}`}
        aria-hidden="true"
      />
    </>
  );
}

export default App;
