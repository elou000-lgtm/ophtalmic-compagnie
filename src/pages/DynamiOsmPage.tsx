import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { siteUrl } from '../data/ophtalmic';

function formatTimecode(sec: number): string {
  if (!Number.isFinite(sec) || sec < 0) return '0:00';
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${m}:${String(s).padStart(2, '0')}`;
}

gsap.registerPlugin(ScrollTrigger);

interface DynamiOsmPageProps {
  onNavigateBack: () => void;
  onOpenOphtalbox: () => void;
}

const MARQUEE_ITEMS = [
  'Analyse VR en 3 minutes',
  'Vision Naturelle',
  'Algorithme Dynami OSM',
  'Fabrication Française',
  'Garantie 6 mois',
  'Vision Binoculaire Renforcée',
  'Champs Élargis',
  'Origine France Garantie',
];

const HERO_NODES = [
  { num: '01', tag: 'MESURE', label: 'Analyse de la dynamique oculaire' },
  { num: '02', tag: 'CALCUL', label: 'Algorithme OSM' },
  { num: '03', tag: 'RÉSULTAT', label: 'Verre progressif entièrement personnalisé' },
];

const CREATE_POINTS = [
  'Une nouvelle génération de verres sur mesure',
  'Analyse en simultané les mouvements des yeux et de la tête',
  'Pour une perception naturelle qui respecte votre manière unique d’observer votre monde',
];

const AVANTAGES = [
  {
    num: '01',
    title: 'Vision Naturelle',
    desc: 'Respecte la singularité de votre regard pour un confort immédiat.',
  },
  {
    num: '02',
    title: 'Précision 3D',
    desc: 'Renforce la vision binoculaire et offre une perception des reliefs précise.',
  },
  {
    num: '03',
    title: 'Champs Élargis',
    desc: 'Optimisation fluide pour élargir les champs de vision naturels.',
  },
  {
    num: '04',
    title: 'Mesure 3 min',
    desc: 'Analyse objective et rapide via casque VR immersif.',
  },
];

export function DynamiOsmPage(_props: DynamiOsmPageProps) {
  const scrollSectionRef = useRef<HTMLElement>(null);
  const techVideoRef = useRef<HTMLVideoElement>(null);
  const techTitleRef = useRef<HTMLDivElement>(null);

  // Bespoke cinema player state for Dynami-Silm.mp4
  const filmWrapRef = useRef<HTMLDivElement>(null);
  const filmVideoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(86);

  const togglePlay = () => {
    const v = filmVideoRef.current;
    if (!v) return;
    if (v.paused) {
      void v.play();
    } else {
      v.pause();
    }
  };

  const toggleMute = () => {
    const v = filmVideoRef.current;
    if (!v) return;
    v.muted = !v.muted;
    setIsMuted(v.muted);
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const v = filmVideoRef.current;
    if (!v) return;
    const next = Number(e.target.value);
    v.currentTime = next;
    setCurrentTime(next);
  };

  const toggleFullscreen = () => {
    const wrap = filmWrapRef.current;
    if (!wrap) return;
    if (document.fullscreenElement) {
      void document.exitFullscreen();
    } else {
      void wrap.requestFullscreen?.();
    }
  };

  // Scroll-scrubbed video playback for Section 4 (Technologie Scroll Video)
  useEffect(() => {
    const section = scrollSectionRef.current;
    const video = techVideoRef.current;
    const title = techTitleRef.current;
    if (!section || !video) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      if (title) title.style.opacity = '1';
      return;
    }

    let trigger: ScrollTrigger | null = null;
    let rafId = 0;
    let targetTime = 0;
    let isSeeking = false;

    const applySeek = () => {
      rafId = 0;
      if (!video || !video.duration || Number.isNaN(video.duration)) return;
      if (Math.abs(video.currentTime - targetTime) > 0.025 && !isSeeking) {
        isSeeking = true;
        try {
          video.currentTime = targetTime;
        } catch {
          isSeeking = false;
        }
      }
    };

    const onSeeked = () => {
      isSeeking = false;
      if (Math.abs(video.currentTime - targetTime) > 0.04 && !rafId) {
        rafId = window.requestAnimationFrame(applySeek);
      }
    };

    const setupTrigger = () => {
      if (trigger) trigger.kill();
      const dur = video.duration || 4;
      trigger = ScrollTrigger.create({
        trigger: section,
        start: 'top top',
        end: 'bottom bottom',
        scrub: 0.35,
        onUpdate: (self) => {
          const p = self.progress;
          targetTime = Math.min(dur - 0.05, Math.max(0, p * dur));
          if (!rafId) {
            rafId = window.requestAnimationFrame(applySeek);
          }
          if (title) {
            const reveal = Math.min(1, Math.max(0, (p - 0.55) / 0.35));
            title.style.opacity = String(reveal);
            title.style.transform = `translateY(${(1 - reveal) * 28}px)`;
          }
        },
      });
    };

    video.addEventListener('seeked', onSeeked);
    if (video.readyState >= 1) {
      setupTrigger();
    } else {
      video.addEventListener('loadedmetadata', setupTrigger, { once: true });
    }

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      video.removeEventListener('seeked', onSeeked);
      video.removeEventListener('loadedmetadata', setupTrigger);
      if (trigger) trigger.kill();
    };
  }, []);

  return (
    <div className="dynami-page">
      {/* ── SECTION 1: CINEMATIC VIDEO HERO (BRIGHT STUDIO STAGE) ── */}
      <header id="dynami-top" className="dynami-p-hero" data-header-theme="light">
        <div className="dynami-p-hero-media" aria-hidden="true">
          <video
            src="/videos/dynami/dynami-hero.mp4"
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
          />
          <div className="dynami-p-hero-scrim" />
        </div>

        <div className="shell dynami-p-hero-inner">
          <div className="dynami-p-hero-bottom">
            <div className="dynami-p-hero-brand">
              <div className="dynami-p-hero-logo-wrap">
                <img
                  src="/images/dynami/logo-dynami.png"
                  alt="Ophtalmic DYNAMI OSM"
                  className="dynami-p-hero-logo"
                />
              </div>

              <div className="dynami-p-hero-divider" aria-hidden="true" />

              <div className="dynami-p-hero-statement">
                <span className="dynami-p-hero-kicker">
                  Verre progressif nouvelle génération · Origine France Garantie
                </span>
                <p className="dynami-p-hero-tagline">
                  Entièrement personnalisé à partir de votre <em>dynamique oculaire.</em>
                </p>
              </div>
            </div>

            <div className="dynami-p-nodes">
              {HERO_NODES.map((node) => (
                <div key={node.num} className="dynami-p-node">
                  <div className="dynami-p-node-top">
                    <span className="dynami-p-node-num">{node.num}</span>
                    <span className="dynami-p-node-tag">{node.tag}</span>
                  </div>
                  <strong className="dynami-p-node-label">{node.label}</strong>
                </div>
              ))}
            </div>
          </div>
        </div>
      </header>

      {/* ── MARQUEE STRIP ── */}
      <div className="dynami-marquee-strip" aria-label="Points clés Ophtalmic Dynami OSM">
        <div className="dynami-marquee-track">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
            <span key={`${item}-${idx}`} className="dynami-marquee-item">
              {item}
              <span className="dynami-marquee-dot" aria-hidden="true">·</span>
            </span>
          ))}
        </div>
      </div>

      {/* ── SECTION 2: LA DYNAMIQUE OCULAIRE ── */}
      <section className="section-white dynami-p-band" data-header-theme="light">
        <div className="shell dynami-p-split">
          <div className="dynami-p-copy">
            <div className="eyebrow eyebrow--light">
              <span className="eyebrow-rule" />
              Signature visuelle unique
            </div>
            <h2 className="cartier-serif-editorial dynami-p-heading">
              La dynamique oculaire est propre à <em>chaque individu.</em>
            </h2>
            <p className="dynami-p-lead">
              La dynamique oculaire est propre à chaque individu, façonnée par le développement du
              système visuel et enrichie par l’expérience individuelle.
            </p>
            <p className="dynami-p-body">
              <strong>Ophtalmic DYNAMI OSM</strong> ouvre la voie à des verres progressifs
              sur-mesure, pensés pour une vision nouvelle génération.
            </p>
          </div>

          <div className="dynami-p-frame">
            <img
              src="/images/dynami/signature-visuelle-eye.webp"
              alt="Macrophotographie haute précision d’un iris — Signature visuelle unique Ophtalmic DYNAMI OSM"
              loading="lazy"
            />
          </div>
        </div>
      </section>

      {/* ── SECTION 3: EXPÉRIENCE VR IMMERSIVE ── */}
      <section id="dynami-experience" className="section-ivory dynami-p-band" data-header-theme="light">
        <div className="shell">
          <div className="dynami-p-vr-header">
            <div className="eyebrow eyebrow--light">
              <span className="eyebrow-rule" />
              Mesure comportementale · Casque VR
              <span className="eyebrow-rule" />
            </div>
            <h2 className="cartier-serif-editorial dynami-p-heading">
              Une expérience immersive en
              <br />
              <em>3 minutes.</em>
            </h2>
            <p className="dynami-p-lead" style={{ maxWidth: '68ch' }}>
              Avec une <strong>expérience immersive</strong> dans un casque de réalité virtuelle qui
              analyse simultanément les mouvements des yeux et de la tête,{' '}
              <strong>Ophtalmic DYNAMI OSM</strong> conçoit un verre entièrement personnalisé.
            </p>
          </div>

          <div
            ref={filmWrapRef}
            className={`dynami-cinema-player ${isPlaying ? 'is-playing' : 'is-paused'}`}
          >
            <video
              ref={filmVideoRef}
              src="/videos/dynami/dynami-silm.mp4"
              playsInline
              preload="metadata"
              poster="/images/dynami/section-osm.jpg"
              onClick={togglePlay}
              onPlay={() => setIsPlaying(true)}
              onPause={() => setIsPlaying(false)}
              onEnded={() => setIsPlaying(false)}
              onLoadedMetadata={(e) => {
                const d = e.currentTarget.duration;
                if (Number.isFinite(d) && d > 0) setDuration(d);
              }}
              onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime)}
            />

            {/* Center Play Medallion when paused */}
            {!isPlaying && (
              <button
                type="button"
                className="dynami-cinema-overlay"
                onClick={togglePlay}
                aria-label="Lancer le film Ophtalmic DYNAMI OSM"
              >
                <span className="dynami-cinema-play-ring">
                  <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor" aria-hidden="true">
                    <path d="M8 5.5v13l11-6.5-11-6.5z" />
                  </svg>
                </span>
                <span className="dynami-cinema-badge">
                  Film officiel · Ophtalmic DYNAMI OSM · {formatTimecode(duration)}
                </span>
              </button>
            )}

            {/* Bespoke Glass Control Bar */}
            <div className="dynami-cinema-controls">
              <button
                type="button"
                className="dynami-ctrl-btn"
                onClick={togglePlay}
                aria-label={isPlaying ? 'Mettre en pause' : 'Lire la vidéo'}
              >
                {isPlaying ? (
                  <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true">
                    <rect x="6" y="5" width="4" height="14" />
                    <rect x="14" y="5" width="4" height="14" />
                  </svg>
                ) : (
                  <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true">
                    <path d="M7 5.5v13l11-6.5-11-6.5z" />
                  </svg>
                )}
              </button>

              <span className="dynami-ctrl-time">
                {formatTimecode(currentTime)} <span className="dynami-ctrl-sep">/</span>{' '}
                {formatTimecode(duration)}
              </span>

              <div className="dynami-ctrl-progress-wrap">
                <div
                  className="dynami-ctrl-progress-fill"
                  style={{ width: `${duration > 0 ? (currentTime / duration) * 100 : 0}%` }}
                />
                <input
                  type="range"
                  min={0}
                  max={duration || 1}
                  step={0.1}
                  value={currentTime}
                  onChange={handleSeek}
                  className="dynami-ctrl-range"
                  aria-label="Position dans la vidéo"
                />
              </div>

              <button
                type="button"
                className="dynami-ctrl-btn"
                onClick={toggleMute}
                aria-label={isMuted ? 'Activer le son' : 'Couper le son'}
              >
                {isMuted ? (
                  <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                    <path d="M11 5L6 9H2v6h4l5 4V5z" />
                    <line x1="23" y1="9" x2="17" y2="15" />
                    <line x1="17" y1="9" x2="23" y2="15" />
                  </svg>
                ) : (
                  <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                    <path d="M11 5L6 9H2v6h4l5 4V5z" />
                    <path d="M15.5 8.5a5 5 0 0 1 0 7" />
                    <path d="M19 5a9.5 9.5 0 0 1 0 14" />
                  </svg>
                )}
              </button>

              <button
                type="button"
                className="dynami-ctrl-btn"
                onClick={toggleFullscreen}
                aria-label="Plein écran"
              >
                <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                  <polyline points="15 3 21 3 21 9" />
                  <polyline points="9 21 3 21 3 15" />
                  <line x1="21" y1="3" x2="14" y2="10" />
                  <line x1="3" y1="21" x2="10" y2="14" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ── SECTION 4: UN VERRE CRÉÉ PAR VOUS, POUR VOUS ── */}
      <section className="section-white dynami-p-band" data-header-theme="light">
        <div className="shell dynami-p-split dynami-p-split--reverse">
          <div className="dynami-p-video-col">
            <div className="dynami-p-drone-box">
              <video
                src="/videos/dynami/dynami-drone.mp4"
                autoPlay
                muted
                loop
                playsInline
                preload="metadata"
              />
            </div>
            <p className="dynami-p-caption">
              Aperçu de l’intérieur du casque : suivi d’un drone à différentes distances et angles de
              vision.
            </p>
          </div>

          <div className="dynami-p-copy">
            <div className="eyebrow eyebrow--light">
              <span className="eyebrow-rule" />
              Personnalisation intégrale
            </div>
            <h2 className="cartier-serif-editorial dynami-p-heading">
              Un verre créé par vous, <em>pour vous.</em>
            </h2>
            <ol className="dynami-p-checklist">
              {CREATE_POINTS.map((point, idx) => (
                <li key={point}>
                  <span className="dynami-p-check-num">0{idx + 1}</span>
                  <span>{point}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* ── SECTION 5: SCROLL-DRIVEN 3D LENS STAGE ── */}
      <section
        id="dynami-le-verre"
        ref={scrollSectionRef}
        className="section-dark dynami-scroll-stage"
        data-header-theme="dark"
      >
        <div className="dynami-scroll-sticky">
          <div className="shell dynami-scroll-inner">
            <div className="eyebrow">
              <span className="eyebrow-rule" />
              Architecture optique Freeform · Faites défiler pour explorer
            </div>
            <div className="dynami-scroll-frame">
              <video
                ref={techVideoRef}
                src="/videos/dynami/dynami-tech-scroll.mp4"
                muted
                playsInline
                preload="auto"
              />
            </div>
            <div ref={techTitleRef} className="dynami-scroll-signature">
              DYNAMI OSM
            </div>
          </div>
        </div>
      </section>

      {/* ── SECTION 6: TECHNOLOGIE OSM & INTELLIGENCE ARTIFICIELLE ── */}
      <section id="dynami-technologie" className="section-white dynami-p-band" data-header-theme="light">
        <div className="shell dynami-p-split">
          <div className="dynami-p-copy">
            <div className="eyebrow eyebrow--light">
              <span className="eyebrow-rule" />
              Intelligence Artificielle
            </div>
            <h2 className="cartier-serif-editorial dynami-p-heading">
              Technologie <em>OSM.</em>
            </h2>
            <p className="dynami-p-lead">
              S’appuyant sur une technologie de conception avancée, le design intègre simultanément
              la prescription, la monture et la position de port.
            </p>
            <p className="dynami-p-body">
              Cette approche de calcul de haute précision optimise grâce à l’intelligence
              artificielle chaque verre en maîtrisant la répartition des aberrations, en les
              déplaçant vers les zones de regard les moins sollicitées, afin d’élargir les champs de
              vision et de préserver une vision fluide et naturelle, respectant la dynamique
              oculaire du porteur.
            </p>
          </div>

          <div className="dynami-p-frame">
            <img
              src="/images/dynami/technologie-osm.jpg"
              alt="Cartographie optique Technologie OSM — Intelligence Artificielle"
              loading="lazy"
            />
          </div>
        </div>
      </section>

      {/* ── SECTION 7: AVANTAGES PRODUIT ── */}
      <section className="section-ivory dynami-p-band" data-header-theme="light">
        <div className="shell">
          <div className="dynami-p-section-head">
            <div className="eyebrow eyebrow--light">
              <span className="eyebrow-rule" />
              Bénéfices porteur
            </div>
            <h2 className="cartier-serif-editorial dynami-p-heading">
              Avantages <em>Produit.</em>
            </h2>
          </div>

          <div className="dynami-avantages-grid">
            {AVANTAGES.map((item) => (
              <article key={item.num} className="dynami-avantage-card">
                <span className="dynami-avantage-num">{item.num}</span>
                <h3 className="dynami-avantage-title">{item.title}</h3>
                <p className="dynami-avantage-desc">{item.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ── SECTION 8: SERVICES, LABEL OFG & ASTUCES ── */}
      <section id="dynami-services" className="section-white dynami-p-band" data-header-theme="light">
        <div className="shell">
          <div className="dynami-p-section-head">
            <div className="eyebrow eyebrow--light">
              <span className="eyebrow-rule" />
              Engagements &amp; recommandations
            </div>
            <h2 className="cartier-serif-editorial dynami-p-heading">
              Services &amp; Garanties <em>Dynami OSM.</em>
            </h2>
          </div>

          <div className="dynami-services-grid">
            <article className="dynami-service-card">
              <div className="dynami-service-visual">
                <img
                  src="/images/dynami/origine-france.png"
                  alt="Label Origine France Garantie"
                  loading="lazy"
                />
              </div>
              <h3>Fabrication Française</h3>
              <p>Commander les verres DYNAMI OSM avec le label Origine France Garantie.</p>
            </article>

            <article className="dynami-service-card">
              <div className="dynami-service-visual">
                <img
                  src="/images/dynami/carte-porteur.png"
                  alt="Carte Porteur digitale Ophtalmic DYNAMI OSM"
                  loading="lazy"
                />
              </div>
              <h3>Garantie &amp; Carte Porteur</h3>
              <ul className="dynami-service-checks">
                <li>✓ Garantie adaptation 6 mois certifiée.</li>
                <li>✓ Carte Porteur digitale certifiant l’origine.</li>
              </ul>
            </article>

            <article className="dynami-service-card">
              <div className="dynami-service-visual">
                <img
                  src="/images/dynami/astuces.png"
                  alt="Technologies associées Cozylens et Seaclear"
                  loading="lazy"
                />
              </div>
              <h3>Nos Astuces en plus</h3>
              <p>
                Pour une performance optimale, associez à vos verres Dynami OSM la technologie{' '}
                <strong>Cozylens®</strong> pour une protection contre la lumière bleue et les UV, et
                le traitement antireflet d’une transparence inédite <strong>Seaclear®</strong>.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* ── SECTION 9: DOCUMENTATION & PLAQUETTE ── */}
      <section className="section-ivory dynami-p-band" data-header-theme="light">
        <div className="shell dynami-p-split">
          <div className="dynami-p-copy">
            <div className="eyebrow eyebrow--light">
              <span className="eyebrow-rule" />
              Documentation
            </div>
            <h2 className="cartier-serif-editorial dynami-p-heading">
              Tout savoir sur <em>Dynami.</em>
            </h2>
            <p className="dynami-p-lead">
              Consultez notre plaquette complète pour découvrir les détails techniques de nos verres
              de nouvelle génération.
            </p>
            <div className="dynami-p-cta-row">
              <a
                href="https://www.ophtalmic-compagnie.fr/PDF/Dynami/5245454521"
                target="_blank"
                rel="noopener noreferrer"
                className="cta-luxury cta-luxury--dark"
              >
                <span>Voir la plaquette (PDF)</span>
                <span className="cta-arrow" aria-hidden="true">↗</span>
              </a>
            </div>
          </div>

          <div className="dynami-p-frame dynami-p-frame--leaflet">
            <img
              src="/images/dynami/plaquette-mockup.jpg"
              alt="Plaquette officielle Ophtalmic DYNAMI OSM"
              loading="lazy"
            />
          </div>
        </div>
      </section>

      {/* ── SECTION 10: FINAL CTA BAND ── */}
      <section className="section-dark faq-help-band" data-header-theme="dark">
        <div className="shell faq-help-inner">
          <div>
            <div className="eyebrow">
              <span className="eyebrow-rule" />
              Ophtalmic DYNAMI OSM
            </div>
            <h2 className="cartier-serif-editorial dynami-p-heading dynami-p-heading--light">
              Commandez dès maintenant vos verres <em>Dynami OSM</em> chez votre opticien.
            </h2>
          </div>
          <div className="faq-help-actions">
            <a
              href={siteUrl('/compagnie/Opticiens-Partenaires/')}
              target="_blank"
              rel="noopener noreferrer"
              className="cta-luxury"
            >
              <span>Trouver un opticien partenaire</span>
              <span className="cta-arrow" aria-hidden="true">↗</span>
            </a>
            <a
              href="https://www.ophtalmic-espace.fr"
              target="_blank"
              rel="noopener noreferrer"
              className="news-action-ghost"
            >
              <span>E-SPACE Opticiens</span>
              <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
