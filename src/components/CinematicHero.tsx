import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { HeroOpticalEngine } from '../lib/heroOpticalEngine';
import { useLocale } from '../i18n/LocaleContext';

gsap.registerPlugin(ScrollTrigger);

interface CinematicHeroProps {
  onNavigateTo: (targetSelector: string) => void;
}

export function CinematicHero({ onNavigateTo: _onNavigateTo }: CinematicHeroProps) {
  const { isEn, t } = useLocale();
  const wrapperRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const vignetteRef = useRef<HTMLDivElement>(null);

  const scene1Ref = useRef<HTMLDivElement>(null);
  const scene2Ref = useRef<HTMLDivElement>(null);
  const scene3Ref = useRef<HTMLDivElement>(null);
  const scene4BlueprintRef = useRef<HTMLDivElement>(null);
  const scene4CaptionRef = useRef<HTMLDivElement>(null);

  const [activeScene, setActiveScene] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    if (reducedMotion) return;

    const canvas = canvasRef.current;
    const wrapper = wrapperRef.current;
    const stage = stageRef.current;
    if (!canvas || !wrapper || !stage) return;

    const isMobile = window.innerWidth <= 768;
    const engine = new HeroOpticalEngine(
      canvas,
      {
        eye: '/images/hero-act1-rest.webp?v=3',
        eyeHover: '/images/hero-act1-hover.webp?v=3',
        iris: '/images/master/hero-scene2-lens.webp',
        lens: '/images/master/hero-v2-crystal-lens.webp',
        lab: '/images/master/visual-03-laboratory.webp',
      },
      isMobile
    );

    const handleResize = () => engine.resize();
    const handlePointerMove = (e: PointerEvent) => {
      if (window.innerWidth <= 768) return;
      engine.setPointer(
        (e.clientX / window.innerWidth) * 2 - 1,
        (e.clientY / window.innerHeight) * 2 - 1
      );
    };

    window.addEventListener('resize', handleResize);
    window.addEventListener('pointermove', handlePointerMove, { passive: true });

    const introCtx = gsap.context(() => {
      gsap.fromTo(
        '.hero-intro-reveal',
        { y: 24, opacity: 0, filter: 'blur(8px)' },
        {
          y: 0,
          opacity: 1,
          filter: 'blur(0px)',
          duration: 1.35,
          stagger: 0.14,
          ease: 'power3.out',
          delay: 0.15,
        }
      );
    }, stageRef);

    const scrollDistance = isMobile ? '+=225%' : '+=310%';
    let lastScene = 0;

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: wrapper,
        start: 'top top',
        end: scrollDistance,
        pin: stage,
        scrub: 0.7,
        anticipatePin: 1,
        onUpdate: (self) => {
          const p = self.progress;
          engine.setProgress(p);
          if (wrapperRef.current) {
            wrapperRef.current.dataset.headerTheme = p >= 0.69 ? 'light' : 'dark';
          }

          const idx = p < 0.21 ? 0 : p < 0.41 ? 1 : p < 0.62 ? 2 : 3;
          if (idx !== lastScene) {
            lastScene = idx;
            setActiveScene(idx);
          }
        },
        onLeave: () => engine.setActive(false),
        onEnterBack: () => engine.setActive(true),
      },
    });

    // Initial states
    gsap.set(
      [scene2Ref.current, scene3Ref.current, scene4BlueprintRef.current, scene4CaptionRef.current],
      { autoAlpha: 0 }
    );
    gsap.set(scene2Ref.current, { filter: 'blur(12px)', y: 24 });
    gsap.set(scene3Ref.current, { filter: 'blur(12px)', y: 24 });
    gsap.set(scene4BlueprintRef.current, { scale: 0.94 });
    gsap.set(scene4CaptionRef.current, { y: 20, filter: 'blur(8px)' });

    // Scene 1 exit (0.04 -> 0.20)
    tl.to(
      scene1Ref.current,
      { autoAlpha: 0, y: -32, filter: 'blur(8px)', duration: 0.14, ease: 'power2.in' },
      0.06
    );

    // Scene 2 — Enter the Eye (0.22 -> 0.40): Soft focus-in serif reveal
    tl.to(
      scene2Ref.current,
      { autoAlpha: 1, y: 0, filter: 'blur(0px)', duration: 0.08, ease: 'power2.out' },
      0.22
    );
    tl.to(
      scene2Ref.current,
      { autoAlpha: 0, y: -24, filter: 'blur(10px)', duration: 0.07, ease: 'power2.in' },
      0.34
    );

    // Scene 3 — The Floating Crystal Lens (0.45 -> 0.61)
    tl.to(
      scene3Ref.current,
      { autoAlpha: 1, y: 0, filter: 'blur(0px)', duration: 0.07, ease: 'power2.out' },
      0.45
    );
    tl.to(
      scene3Ref.current,
      { autoAlpha: 0, y: -18, filter: 'blur(10px)', duration: 0.06, ease: 'power2.in' },
      0.57
    );

    // Fade dark vignette cleanly away as organic cloud blooms into luminous warm ivory paper (0.62 -> 0.72)
    tl.to(vignetteRef.current, { opacity: 0, duration: 0.10, ease: 'none' }, 0.62);

    // Scene 4 — Luminous Ivory Paper Technical Optical Blueprint & Debossed French Seal (0.68 -> 1.00)
    tl.to(
      scene4BlueprintRef.current,
      { autoAlpha: 1, scale: 1, duration: 0.10, ease: 'power2.out' },
      0.68
    );
    tl.to(
      scene4CaptionRef.current,
      { autoAlpha: 1, y: 0, filter: 'blur(0px)', duration: 0.09, ease: 'power2.out' },
      0.70
    );
    // Blueprint & lens drift gracefully upward at handoff into BrandStatement
    tl.to(
      scene4BlueprintRef.current,
      { autoAlpha: 0, y: -90, duration: 0.11, ease: 'power2.in' },
      0.89
    );
    tl.to(
      scene4CaptionRef.current,
      { autoAlpha: 0, y: -36, filter: 'blur(6px)', duration: 0.10, ease: 'power2.in' },
      0.90
    );

    return () => {
      introCtx.revert();
      tl.scrollTrigger?.kill();
      tl.kill();
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('pointermove', handlePointerMove);
      engine.dispose();
    };
  }, [reducedMotion]);

  if (reducedMotion) {
    return (
      <section
        id="hero"
        className="hero-wrapper"
        aria-label={t('Ophtalmic Compagnie — L’Art de la Vision', 'Ophtalmic Compagnie — The Art of Vision')}
      >
        <div className="hero-stage">
          <div className="hero-vignette" />
          <div className="hero-layer hero-layer--s1-classic is-interactive">
            <div className="hero-scene1-pure">
              <h1 className="display-hero">
                {isEn ? (
                  <>
                    THE ART OF
                    <br />
                    TRUE VISION.
                  </>
                ) : (
                  <>
                    <span style={{ marginRight: '0.08em' }}>L’</span>ART DE
                    <br />
                    VOIR JUSTE.
                  </>
                )}
              </h1>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section
      id="hero"
      ref={wrapperRef}
      data-header-theme="dark"
      className="hero-wrapper"
      aria-label={t('Ophtalmic Compagnie — L’Art de la Vision', 'Ophtalmic Compagnie — The Art of Vision')}
    >
      <div ref={stageRef} className="hero-stage">
        <canvas ref={canvasRef} className="hero-canvas" aria-hidden="true" />
        <div ref={vignetteRef} className="hero-vignette" aria-hidden="true" />

        {/* SCENE 1 — ULTRA-PURE OPENING: "L’ART DE VOIR JUSTE." / "THE ART OF TRUE VISION." */}
        <div
          ref={scene1Ref}
          className={`hero-layer hero-layer--s1-classic ${activeScene === 0 ? 'is-interactive' : ''
            }`}
        >
          <div className="hero-scene1-pure">
            <h1 className="display-hero hero-intro-reveal">
              {isEn ? (
                <>
                  THE ART OF
                  <br />
                  TRUE VISION.
                </>
              ) : (
                <>
                  <span style={{ marginRight: '0.08em' }}>L’</span>ART DE
                  <br />
                  VOIR JUSTE.
                </>
              )}
            </h1>
          </div>
        </div>

        {/* SCENE 2 — GEOMETRY OF LIGHT (Soft Focus-in Centered Editorial Serif) */}
        <div
          ref={scene2Ref}
          className="hero-layer hero-layer--cartier-bottom"
          aria-hidden={activeScene !== 1}
        >
          <div className="cartier-hero-stack">
            <p className="cartier-serif-statement">
              {t(
                'Dompter chaque rayon pour révéler l’essentiel.',
                'Mastering every ray to reveal the essential.'
              )}
            </p>
          </div>
        </div>

        {/* SCENE 3 — SCULPTED CRYSTAL LENS ON LIQUID CAUSTICS */}
        <div
          ref={scene3Ref}
          className="hero-layer hero-layer--cartier-bottom"
          aria-hidden={activeScene !== 2}
        >
          <div className="cartier-hero-stack">
            <p
              className="cartier-hero-title cartier-hero-title--sm"
              style={{ textTransform: 'none', letterSpacing: '0.02em' }}
            >
              {t('Taillé pour la clarté.', 'Sculpted for clarity.')}
            </p>
          </div>
        </div>

        {/* SCENE 4 — LUMINOUS IVORY TECHNICAL OPTICAL BLUEPRINT + DEBOSSED SEAL (Cartier 00:11!) */}
        <div
          ref={scene4BlueprintRef}
          className="hero-blueprint-layer"
          aria-hidden={activeScene !== 3}
        >
          {/* Architectural Optical Engineering Drawing Hairlines around centered lens */}
          <svg
            className="hero-blueprint-svg"
            viewBox="0 0 1440 900"
            fill="none"
            preserveAspectRatio="xMidYMid slice"
          >
            {/* Horizontal & vertical optical axes */}
            <line x1="420" y1="423" x2="1020" y2="423" stroke="rgba(8,8,8,0.16)" strokeWidth="1" />
            <line x1="720" y1="150" x2="720" y2="695" stroke="rgba(8,8,8,0.16)" strokeWidth="1" />
            {/* Concentric dioptric precision circles */}
            <circle cx="720" cy="423" r="248" stroke="rgba(8,8,8,0.18)" strokeWidth="1" />
            <circle
              cx="720"
              cy="423"
              r="292"
              stroke="rgba(8,8,8,0.11)"
              strokeWidth="1"
              strokeDasharray="4 6"
            />
            <circle cx="720" cy="423" r="196" stroke="rgba(8,8,8,0.1)" strokeWidth="0.75" />
            {/* Tangent architectural construction box */}
            <rect
              x="472"
              y="175"
              width="496"
              height="496"
              stroke="rgba(8,8,8,0.09)"
              strokeWidth="0.75"
            />
            {/* Optical focal ticks */}
            <line x1="464" y1="423" x2="480" y2="423" stroke="rgba(8,8,8,0.35)" strokeWidth="1" />
            <line x1="960" y1="423" x2="976" y2="423" stroke="rgba(8,8,8,0.35)" strokeWidth="1" />
            <line x1="720" y1="167" x2="720" y2="183" stroke="rgba(8,8,8,0.35)" strokeWidth="1" />
            <line x1="720" y1="663" x2="720" y2="679" stroke="rgba(8,8,8,0.35)" strokeWidth="1" />
          </svg>

          {/* Subtle Debossed Circular French Heritage Seal (Top Right — exact Cartier 00:11 detail!) */}
          <svg
            className="hero-debossed-seal"
            viewBox="0 0 180 180"
            fill="none"
            aria-label={t(
              'Sceau Ophtalmic Compagnie — Origine France Garantie — 1986',
              'Ophtalmic Compagnie Seal — Origine France Garantie — 1986'
            )}
          >
            <defs>
              <path
                id="sealOuterPath"
                d="M 90, 90 m -66, 0 a 66,66 0 1,1 132,0 a 66,66 0 1,1 -132,0"
              />
            </defs>
            <circle cx="90" cy="90" r="82" stroke="rgba(8,8,8,0.28)" strokeWidth="1.15" />
            <circle cx="90" cy="90" r="54" stroke="rgba(8,8,8,0.22)" strokeWidth="0.95" />
            <text fill="rgba(8,8,8,0.48)" fontSize="9.2" letterSpacing="3.4">
              <textPath href="#sealOuterPath" startOffset="0%">
                OPHTALMIC COMPAGNIE · ORIGINE FRANCE GARANTIE ·
              </textPath>
            </text>
            <text
              x="90"
              y="84"
              textAnchor="middle"
              fill="rgba(8,8,8,0.56)"
              fontSize="11"
              letterSpacing="3"
            >
              PARIS
            </text>
            <text
              x="90"
              y="102"
              textAnchor="middle"
              fill="rgba(8,8,8,0.56)"
              fontSize="12"
              letterSpacing="2.5"
            >
              1986
            </text>
          </svg>
        </div>

        <div
          ref={scene4CaptionRef}
          className="hero-layer hero-layer--cartier-bottom hero-layer--ink"
          aria-hidden={activeScene !== 3}
        >
          <div className="cartier-hero-stack">
            <p className="cartier-scroll-label cartier-scroll-label--ink cartier-scroll-label--brand">
              OPHTALMIC COMPAGNIE
            </p>
            <p className="cartier-hero-title cartier-hero-title--ink">
              {t('QUATRE DÉCENNIES DE HAUTE OPTIQUE', 'FOUR DECADES OF HAUTE OPTIQUE')}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
