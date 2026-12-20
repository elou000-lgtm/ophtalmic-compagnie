import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useLocale } from '../i18n/LocaleContext';

gsap.registerPlugin(ScrollTrigger);

interface MotDuPresidentPageProps {
  onNavigateTo: (selector: string) => void;
}

interface ChapterItem {
  id: string;
  num: string;
  label: string;
  labelEn: string;
}

const CHAPTERS: ChapterItem[] = [
  { id: 'chap-elan', num: '01', label: 'Un nouvel élan', labelEn: 'A New Momentum' },
  { id: 'chap-optique', num: '02', label: 'Verres & Contactologie', labelEn: 'Lenses & Contactology' },
  { id: 'chap-diversification', num: '03', label: 'EyeWear, OIS & Santé', labelEn: 'EyeWear, OIS & Health' },
  { id: 'chap-humain', num: '04', label: 'Humain & Cancer@Work', labelEn: 'Human Care & Cancer@Work' },
  { id: 'chap-2027', num: '05', label: 'Cap 2027', labelEn: '2027 Horizon' },
];

const MILESTONES = [
  {
    value: '1986',
    valueEn: '1986',
    label: 'Fondation de la Maison indépendante française',
    labelEn: 'Founding of the independent French Maison',
  },
  {
    value: '40 ans',
    valueEn: '40 yrs',
    label: 'De savoir-faire célébrés en 2026 au service de la vue',
    labelEn: 'Of optical craftsmanship celebrated in 2026',
  },
  {
    value: '2026',
    valueEn: '2026',
    label: 'Verre Ophtalmic OSM nominé aux SILMO d’Or',
    labelEn: 'Ophtalmic OSM lens nominated at the SILMO d’Or',
  },
  {
    value: '2027',
    valueEn: '2027',
    label: 'Ophtalmic EyeWear, Rexon-Eye® (QMR) & charte Cancer@Work',
    labelEn: 'Ophtalmic EyeWear, Rexon-Eye® (QMR) & Cancer@Work Charter',
  },
];

const STRATEGIC_AXES = [
  {
    num: '01',
    division: 'Ophtalmic Vision & Contactologie',
    divisionEn: 'Ophtalmic Vision & Contactology',
    title: 'Ophtalmic OSM, RX Universel, HR PerfeXion & Sweet 1 Day',
    titleEn: 'Ophtalmic OSM, RX Universel, HR PerfeXion & Sweet 1 Day',
    desc: 'Du verre progressif personnalisé Ophtalmic OSM nominé aux SILMO d’Or 2026 aux lentilles sur mesure RX Universel, HR PerfeXion aux paramètres élargis et Sweet 1 Day pour les sportifs.',
    descEn: 'From the personalized Ophtalmic OSM progressive lens nominated at the 2026 SILMO d’Or to custom RX Universel, extended-parameter HR PerfeXion and Sweet 1 Day lenses for athletes.',
    cta: 'Voir nos verres & lentilles',
    ctaEn: 'Explore Our Lenses',
    href: '/verres-et-montures',
  },
  {
    num: '02',
    division: 'Diversification 2027 · Montures',
    divisionEn: '2027 Diversification · Eyewear',
    title: 'Le nouveau portail Ophtalmic EyeWear',
    titleEn: 'The New Ophtalmic EyeWear Portal',
    desc: 'Un nouvel espace professionnel dédié aux opticiens, rassemblant un large choix de montures tendance pour prolonger l’exigence optique jusqu’au design.',
    descEn: 'A new professional portal dedicated to opticians, curating a wide selection of contemporary frames that extend optical precision into eyewear design.',
    cta: 'Découvrir Ophtalmic EyeWear',
    ctaEn: 'Discover Ophtalmic EyeWear',
    href: '/montures',
  },
  {
    num: '03',
    division: 'Division OIS & Ophtalmic Santé',
    divisionEn: 'OIS Division & Ophtalmic Santé',
    title: 'Rexon-Eye® (QMR) & gamme Ophtalmic Hydrofeel',
    titleEn: 'Rexon-Eye® (QMR) & Ophtalmic Hydrofeel Range',
    desc: 'Distribution officielle en France du dispositif non invasif Rexon-Eye® (Résonance Moléculaire Quantique), en synergie avec la gamme Ophtalmic Hydrofeel pour soulager les yeux secs.',
    descEn: 'Official French distribution of the non-invasive Rexon-Eye® device (Quantum Molecular Resonance), working in synergy with the Ophtalmic Hydrofeel range to relieve dry eye.',
    cta: 'Explorer Ophtalmic Santé',
    ctaEn: 'Explore Ophtalmic Santé',
    href: '/sante',
  },
  {
    num: '04',
    division: 'Ophtalmic R&D · Engagement Sociétal',
    divisionEn: 'Ophtalmic R&D · Social Commitment',
    title: 'Charte Cancer@Work & innovation écoresponsable',
    titleEn: 'Cancer@Work Charter & Eco-Responsible Innovation',
    desc: 'Performance optique et écoresponsabilité portées par Ophtalmic R&D, alliées à notre adhésion à la charte Cancer@Work pour le maintien dans l’emploi face à la maladie.',
    descEn: 'Optical performance and eco-responsibility driven by Ophtalmic R&D, united with our commitment to the Cancer@Work Charter supporting employment retention during illness.',
    cta: 'Découvrir Ophtalmic R&D',
    ctaEn: 'Discover Ophtalmic R&D',
    href: '/innovation',
  },
];

const VERT_SRC = `#version 300 es
precision highp float;
const vec2 POS[3] = vec2[3](vec2(-1.0, -1.0), vec2(3.0, -1.0), vec2(-1.0, 3.0));
out vec2 vUv;
void main() {
  vec2 p = POS[gl_VertexID];
  vUv = p * 0.5 + 0.5;
  gl_Position = vec4(p, 0.0, 1.0);
}`;

const FRAG_SRC = `#version 300 es
precision highp float;
in vec2 vUv;
out vec4 fragColor;
uniform vec2 uRes;
uniform float uTime;
uniform vec2 uMouse;
uniform float uHover;

float hash(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
}
float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x),
    mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x),
    f.y
  );
}
float fbm(vec2 p) {
  float v = 0.0, a = 0.5;
  for (int i = 0; i < 4; i++) {
    v += a * noise(p);
    p *= 2.02;
    a *= 0.5;
  }
  return v;
}

void main() {
  vec2 aspect = vec2(uRes.x / max(uRes.y, 1.0), 1.0);
  vec2 p = vUv * aspect;

  // Ambient champagne-gold optical veil
  float drift = fbm(p * 1.9 + vec2(uTime * 0.055, -uTime * 0.04));
  vec2 focus = vec2(0.72, 0.52) * aspect;
  float ambient = exp(-dot(p - focus, p - focus) / 0.42) * (0.55 + 0.45 * drift);

  // Interactive cursor optical halo
  vec2 m = vec2(uMouse.x, 1.0 - uMouse.y) * aspect;
  float cursorGlow = exp(-dot(p - m, p - m) / 0.14) * uHover * 0.42;

  vec3 champagne = vec3(0.84, 0.74, 0.56);
  vec3 silver = vec3(0.76, 0.80, 0.86);
  vec3 col = mix(silver, champagne, 0.55 + 0.35 * drift);
  float alpha = (ambient * 0.14 + cursorGlow * 0.16);
  fragColor = vec4(col * alpha, alpha);
}`;

function compileShader(gl: WebGL2RenderingContext, type: number, src: string) {
  const s = gl.createShader(type);
  if (!s) return null;
  gl.shaderSource(s, src);
  gl.compileShader(s);
  if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) {
    gl.deleteShader(s);
    return null;
  }
  return s;
}

export function MotDuPresidentPage({ onNavigateTo }: MotDuPresidentPageProps) {
  const { t, isEn } = useLocale();
  const heroRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const letterRef = useRef<HTMLDivElement>(null);
  const milestonesRef = useRef<HTMLDivElement>(null);
  const axesRef = useRef<HTMLDivElement>(null);

  const [activeChapter, setActiveChapter] = useState<string>(CHAPTERS[0].id);
  const [readProgress, setReadProgress] = useState<number>(0);

  // Subtle WebGL2 optical champagne aura in Hero
  useEffect(() => {
    const hero = heroRef.current;
    const canvas = canvasRef.current;
    if (!hero || !canvas) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const gl = canvas.getContext('webgl2', { alpha: true, premultipliedAlpha: false });
    if (!gl) return;
    const vs = compileShader(gl, gl.VERTEX_SHADER, VERT_SRC);
    const fs = compileShader(gl, gl.FRAGMENT_SHADER, FRAG_SRC);
    if (!vs || !fs) return;
    const prog = gl.createProgram();
    if (!prog) return;
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return;

    const vao = gl.createVertexArray();
    const uRes = gl.getUniformLocation(prog, 'uRes');
    const uTime = gl.getUniformLocation(prog, 'uTime');
    const uMouse = gl.getUniformLocation(prog, 'uMouse');
    const uHover = gl.getUniformLocation(prog, 'uHover');

    let raf = 0;
    let visible = true;
    let hover = 0;
    let targetHover = 0;
    const mouse = { x: 0.65, y: 0.45, tx: 0.65, ty: 0.45 };

    const resize = () => {
      const rect = hero.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.max(1, Math.floor(rect.width * dpr));
      canvas.height = Math.max(1, Math.floor(rect.height * dpr));
      gl.viewport(0, 0, canvas.width, canvas.height);
    };
    resize();
    window.addEventListener('resize', resize);

    const onMove = (e: MouseEvent) => {
      const rect = hero.getBoundingClientRect();
      mouse.tx = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width));
      mouse.ty = Math.min(1, Math.max(0, (e.clientY - rect.top) / rect.height));
      targetHover = 1;
    };
    const onLeave = () => {
      targetHover = 0;
    };
    hero.addEventListener('mousemove', onMove);
    hero.addEventListener('mouseleave', onLeave);

    const io = new IntersectionObserver(
      (entries) => {
        visible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.05 }
    );
    io.observe(hero);

    const start = performance.now();
    const render = (now: number) => {
      raf = requestAnimationFrame(render);
      if (!visible) return;
      mouse.x += (mouse.tx - mouse.x) * 0.08;
      mouse.y += (mouse.ty - mouse.y) * 0.08;
      hover += (targetHover - hover) * 0.06;

      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.useProgram(prog);
      gl.bindVertexArray(vao);
      gl.uniform2f(uRes, canvas.width, canvas.height);
      gl.uniform1f(uTime, (now - start) * 0.001);
      gl.uniform2f(uMouse, mouse.x, mouse.y);
      gl.uniform1f(uHover, hover);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };
    raf = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
      hero.removeEventListener('mousemove', onMove);
      hero.removeEventListener('mouseleave', onLeave);
      io.disconnect();
      gl.deleteProgram(prog);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
      gl.deleteVertexArray(vao);
    };
  }, []);

  // Scroll-linked reading progress, active chapter detection, and GSAP editorial reveals
  useEffect(() => {
    const ctx = gsap.context(() => {
      if (milestonesRef.current) {
        gsap.from(milestonesRef.current.querySelectorAll('.pres-milestone'), {
          y: 26,
          opacity: 0,
          duration: 0.85,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: milestonesRef.current,
            start: 'top 84%',
            once: true,
          },
        });
      }

      if (letterRef.current) {
        gsap.from(letterRef.current.querySelectorAll('.pres-passage, .pres-pullquote'), {
          y: 28,
          opacity: 0,
          duration: 0.85,
          stagger: 0.12,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: letterRef.current,
            start: 'top 80%',
            once: true,
          },
        });

        ScrollTrigger.create({
          trigger: letterRef.current,
          start: 'top 35%',
          end: 'bottom 65%',
          onUpdate: (self) => {
            setReadProgress(Math.round(self.progress * 100));
          },
        });

        CHAPTERS.forEach((chap) => {
          const el = document.getElementById(chap.id);
          if (!el) return;
          ScrollTrigger.create({
            trigger: el,
            start: 'top 52%',
            end: 'bottom 45%',
            onEnter: () => setActiveChapter(chap.id),
            onEnterBack: () => setActiveChapter(chap.id),
          });
        });
      }

      if (axesRef.current) {
        gsap.from(axesRef.current.querySelectorAll('.pres-axis-card'), {
          y: 30,
          opacity: 0,
          duration: 0.8,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: axesRef.current,
            start: 'top 82%',
            once: true,
          },
        });
      }
    });

    return () => ctx.revert();
  }, []);

  const scrollToLetter = () => {
    document.getElementById('lettre-president')?.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToChapter = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

  return (
    <div className="pres-page">
      {/* ── SECTION 1: OBSIDIAN CHAIRMAN EDITORIAL HERO ── */}
      <header ref={heroRef} className="section-dark pres-hero" data-header-theme="dark">
        <canvas ref={canvasRef} className="pres-hero-canvas" aria-hidden="true" />
        <div className="pres-hero-grid-lines" aria-hidden="true" />

        <div className="shell pres-hero-inner">
          <div className="pres-hero-copy">
            <h1 className="cartier-serif-display pres-hero-title">
              {t('Un nouvel élan', 'A New Momentum')}
              <br />
              {t('pour la vision ', 'for the Vision ')}
              <em>{t('de demain.', 'of Tomorrow.')}</em>
            </h1>

            <p className="pres-hero-quote">
              {t(
                '« Ensemble, continuons en 2027 à façonner l’avenir de la santé visuelle ! »',
                '“Together, let us continue in 2027 to shape the future of visual health!”'
              )}
            </p>

            <div className="pres-hero-attrib">
              <strong>Charli Tamsot</strong>
              <span>{t('Président Fondateur · Ophtalmic Compagnie', 'Founding Chairman · Ophtalmic Compagnie')}</span>
            </div>

            <div className="pres-hero-actions">
              <button type="button" className="cta-luxury" onClick={scrollToLetter}>
                <span>{t('Lire le message 2027', 'Read the 2027 Message')}</span>
                <span className="cta-arrow" aria-hidden="true">↓</span>
              </button>
              <button
                type="button"
                className="news-action-ghost"
                onClick={() => onNavigateTo('/historique')}
              >
                <span>{t('Notre histoire depuis 1986', 'Our Heritage Since 1986')}</span>
                <span aria-hidden="true">→</span>
              </button>
            </div>
          </div>

          <div className="pres-hero-portrait-col">
            <figure className="pres-portrait-frame">
              <div className="pres-portrait-media">
                <img
                  src="/images/president/charli-tamsot.webp?v=2"
                  alt={t(
                    'Charli Tamsot, Président Fondateur d’Ophtalmic Compagnie',
                    'Charli Tamsot, Founding Chairman of Ophtalmic Compagnie'
                  )}
                />
              </div>
              <figcaption className="pres-portrait-caption">
                <div>
                  <strong>Charli Tamsot</strong>
                  <span>{t('Président Fondateur', 'Founding Chairman')}</span>
                </div>
              </figcaption>
            </figure>
          </div>
        </div>
      </header>

      {/* ── SECTION 2: 40-YEAR ANNIVERSARY RIBBON ── */}
      <section className="section-ivory pres-anniv-band" data-header-theme="light">
        <div ref={milestonesRef} className="shell pres-milestones-grid">
          {MILESTONES.map((item) => (
            <div key={item.value} className="pres-milestone">
              <span className="pres-milestone-val">{t(item.value, item.valueEn)}</span>
              <p className="pres-milestone-label">{t(item.label, item.labelEn)}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── SECTION 3: LA LETTRE DU PRÉSIDENT (EDITORIAL CENTERPIECE) ── */}
      <section id="lettre-president" className="section-white pres-letter-section" data-header-theme="light">
        <div className="shell pres-letter-grid">
          {/* Left Sticky Editorial Rail */}
          <aside className="pres-letter-aside">
            <div className="pres-aside-card">
              <div className="pres-aside-id">
                <img
                  src="/images/president/charli-tamsot.webp?v=2"
                  alt="Charli Tamsot"
                  className="pres-aside-avatar"
                />
                <div>
                  <strong>Charli Tamsot</strong>
                  <span>{t('Président Fondateur', 'Founding Chairman')}</span>
                  <span className="pres-aside-maison">Ophtalmic Compagnie</span>
                </div>
              </div>

              <div className="pres-progress-wrap" aria-hidden="true">
                <div className="pres-progress-meta">
                  <span>{t('Lecture du message', 'Reading progress')}</span>
                  <span>{isEn ? `${readProgress}%` : `${readProgress} %`}</span>
                </div>
                <div className="pres-progress-track">
                  <div className="pres-progress-fill" style={{ width: `${readProgress}%` }} />
                </div>
              </div>

              <nav
                className="pres-chapter-nav"
                aria-label={t('Chapitres du mot du Président', 'Chapters of the Chairman’s Message')}
              >
                {CHAPTERS.map((chap) => {
                  const isActive = activeChapter === chap.id;
                  return (
                    <button
                      key={chap.id}
                      type="button"
                      className={`pres-chapter-btn ${isActive ? 'is-active' : ''}`}
                      onClick={() => scrollToChapter(chap.id)}
                    >
                      <span className="pres-chapter-num">{chap.num}</span>
                      <span>{t(chap.label, chap.labelEn)}</span>
                    </button>
                  );
                })}
              </nav>
            </div>
          </aside>

          {/* Right Editorial Letter Body */}
          <article ref={letterRef} className="pres-letter-body">
            <div className="pres-letter-header">
              <span className="pres-letter-salutation">
                {t(
                  'Chers partenaires, clients et collaborateurs,',
                  'Dear partners, clients and colleagues,'
                )}
              </span>
              <span className="pres-letter-year-mark" aria-hidden="true">2027</span>
            </div>

            <div id="chap-elan" className="pres-passage">
              <p className="pres-lead-para">
                {isEn ? (
                  <>
                    In 2026, Ophtalmic Compagnie celebrated its <strong>40th anniversary</strong>.
                    Forty years during which our company was built, developed and renewed thanks to
                    the craftsmanship, commitment and energy of all those who crossed its path.
                  </>
                ) : (
                  <>
                    En 2026, Ophtalmic Compagnie a célébré ses <strong>40 ans</strong>. Quarante
                    années au cours desquelles notre entreprise s’est construite, développée et
                    renouvelée grâce au savoir-faire, à l’engagement et à l’énergie de toutes celles
                    et ceux qui ont croisé son chemin.
                  </>
                )}
              </p>

              <p>
                {isEn ? (
                  <>
                    Past and present colleagues, partners and eye care professionals: each has
                    contributed to building this edifice. It is this collective adventure that has
                    enabled Ophtalmic to grow, navigate the evolutions of our industry, and forge
                    over time a relationship of lasting trust with eye care professionals.
                  </>
                ) : (
                  <>
                    Collaborateurs d’hier et d’aujourd’hui, partenaires et professionnels de la
                    vue : chacun a apporté sa pierre à l’édifice. C’est cette aventure collective
                    qui a permis à Ophtalmic de grandir, de traverser les évolutions de notre
                    secteur et de bâtir, au fil du temps, une relation de confiance avec les
                    professionnels de la vue.
                  </>
                )}
              </p>

              <p>
                {isEn ? (
                  <>
                    This anniversary is a major milestone, but also a <strong>new momentum</strong>.
                    Drawing strength from this history and from those who wrote it, we continue with
                    ambition our commitment at your side and our determination to innovate for
                    tomorrow’s visual health. This drive relies in particular on our{' '}
                    <button
                      type="button"
                      className="pres-inline-link"
                      onClick={() => onNavigateTo('/innovation')}
                    >
                      Ophtalmic R&amp;D
                    </button>{' '}
                    hub, whose research enriches our scientific expertise and gives rise to
                    pioneering solutions uniting{' '}
                    <strong>optical performance and eco-responsibility</strong>.
                  </>
                ) : (
                  <>
                    Cet anniversaire est une étape importante, mais aussi un{' '}
                    <strong>nouvel élan</strong>. Forts de cette histoire et de celles et ceux qui
                    l’ont écrite, nous poursuivons avec ambition notre engagement à vos côtés et
                    notre volonté d’innover pour la santé visuelle de demain. Cette volonté s’appuie
                    notamment sur notre pôle{' '}
                    <button
                      type="button"
                      className="pres-inline-link"
                      onClick={() => onNavigateTo('/innovation')}
                    >
                      Ophtalmic R&amp;D
                    </button>
                    , dont les recherches enrichissent notre expertise scientifique et donnent
                    naissance à des solutions novatrices, alliant{' '}
                    <strong>performance optique et écoresponsabilité</strong>.
                  </>
                )}
              </p>
            </div>

            <div id="chap-optique" className="pres-passage">
              <p>
                {isEn ? (
                  <>
                    The personalized{' '}
                    <button
                      type="button"
                      className="pres-inline-link"
                      onClick={() =>
                        onNavigateTo('/actualites/le-verre-ophtalmic-dynami-nomine-aux-silmo-dor-2026')
                      }
                    >
                      Ophtalmic OSM
                    </button>{' '}
                    progressive lens, nominated at the <strong>2026 SILMO d’Or</strong>, is a fine
                    illustration of this. This same approach is reflected in contactology, with our
                    custom-made{' '}
                    <button
                      type="button"
                      className="pres-inline-link"
                      onClick={() => onNavigateTo('/lentilles-de-contact')}
                    >
                      Ophtalmic RX Universel
                    </button>{' '}
                    lenses and the extended-parameter <strong>Ophtalmic HR Perfexion</strong> range.
                    Meanwhile, our{' '}
                    <button
                      type="button"
                      className="pres-inline-link"
                      onClick={() =>
                        onNavigateTo(
                          '/actualites/performance-et-liberte-les-athletes-plebiscitent-ophtalmic-sweet-1-day'
                        )
                      }
                    >
                      Ophtalmic Sweet 1 Day
                    </button>{' '}
                    lenses meet the needs of athletes by combining quality of vision with freedom of
                    movement.
                  </>
                ) : (
                  <>
                    Le verre progressif personnalisé{' '}
                    <button
                      type="button"
                      className="pres-inline-link"
                      onClick={() =>
                        onNavigateTo('/actualites/le-verre-ophtalmic-dynami-nomine-aux-silmo-dor-2026')
                      }
                    >
                      Ophtalmic OSM
                    </button>
                    , nominé aux <strong>SILMO d’Or 2026</strong>, en est une belle illustration.
                    Cette approche se retrouve également en contactologie, avec les lentilles{' '}
                    <button
                      type="button"
                      className="pres-inline-link"
                      onClick={() => onNavigateTo('/lentilles-de-contact')}
                    >
                      Ophtalmic RX Universel
                    </button>
                    , conçues sur mesure, et la gamme <strong>Ophtalmic HR Perfexion</strong>, aux
                    paramètres élargis. Nos lentilles{' '}
                    <button
                      type="button"
                      className="pres-inline-link"
                      onClick={() =>
                        onNavigateTo(
                          '/actualites/performance-et-liberte-les-athletes-plebiscitent-ophtalmic-sweet-1-day'
                        )
                      }
                    >
                      Ophtalmic Sweet 1 Day
                    </button>{' '}
                    répondent quant à elles aux besoins des sportifs, en associant qualité de vision
                    et liberté de mouvement.
                  </>
                )}
              </p>
            </div>

            <div id="chap-diversification" className="pres-passage">
              <p>
                {isEn ? (
                  <>
                    In 2027, we will also continue diversifying our activities.{' '}
                    <button
                      type="button"
                      className="pres-inline-link"
                      onClick={() =>
                        onNavigateTo('/actualites/ophtalmic-eyewear-toutes-les-montures-un-seul-espace')
                      }
                    >
                      Ophtalmic EyeWear
                    </button>
                    , our new portal dedicated to opticians, brings together a wide choice of
                    contemporary frames. Our Ophtalmic Intelligence System (OIS) division regularly
                    expands its range of professional equipment and accessories. It also serves as
                    the official distributor in France of{' '}
                    <button
                      type="button"
                      className="pres-inline-link"
                      onClick={() => onNavigateTo('/instruments#rexon-eye')}
                    >
                      Rexon-Eye®
                    </button>
                    , a non-invasive dry eye solution based on QMR (Quantum Molecular Resonance)
                    technology. This device complements the Ophtalmic Hydrofeel range from our{' '}
                    <button
                      type="button"
                      className="pres-inline-link"
                      onClick={() => onNavigateTo('/sante')}
                    >
                      Ophtalmic Santé
                    </button>{' '}
                    division, designed to relieve dry eyes and preserve ocular health.
                  </>
                ) : (
                  <>
                    En 2027, nous poursuivrons également la diversification de nos activités.{' '}
                    <button
                      type="button"
                      className="pres-inline-link"
                      onClick={() =>
                        onNavigateTo('/actualites/ophtalmic-eyewear-toutes-les-montures-un-seul-espace')
                      }
                    >
                      Ophtalmic EyeWear
                    </button>
                    , notre nouveau portail dédié aux opticiens, rassemble un large choix de
                    montures tendance. Notre division Ophtalmic Intelligence System (OIS) enrichit
                    régulièrement son offre d’équipements et d’accessoires professionnels. Elle
                    assure également la distribution officielle en France du dispositif{' '}
                    <button
                      type="button"
                      className="pres-inline-link"
                      onClick={() => onNavigateTo('/instruments#rexon-eye')}
                    >
                      Rexon-Eye®
                    </button>
                    , une solution non invasive contre la sécheresse oculaire, fondée sur la
                    technologie QMR (résonance moléculaire quantique). Ce dispositif complète la
                    gamme Ophtalmic Hydrofeel de la division{' '}
                    <button
                      type="button"
                      className="pres-inline-link"
                      onClick={() => onNavigateTo('/sante')}
                    >
                      Ophtalmic Santé
                    </button>
                    , qui vise à soulager les yeux secs et à préserver la santé oculaire.
                  </>
                )}
              </p>
            </div>

            <blockquote className="pres-pullquote">
              <span className="pres-pullquote-mark" aria-hidden="true">“</span>
              <p>
                {t(
                  'À l’ère de l’intelligence artificielle et de l’automatisation, notre engagement reste profondément humain et sociétal.',
                  'In the age of artificial intelligence and automation, our commitment remains deeply human and societal.'
                )}
              </p>
            </blockquote>

            <div id="chap-humain" className="pres-passage">
              <p>
                {isEn ? (
                  <>
                    In the age of artificial intelligence and automation, our commitment remains
                    deeply <strong>human and societal</strong>. By joining the{' '}
                    <button
                      type="button"
                      className="pres-inline-link"
                      onClick={() =>
                        onNavigateTo('/actualites/ophtalmic-compagnie-adhere-a-la-charte-cancer-at-work')
                      }
                    >
                      Cancer@Work charter
                    </button>
                    , we affirm our determination to support employment retention for people
                    affected by cancer or a chronic illness.
                  </>
                ) : (
                  <>
                    À l’ère de l’intelligence artificielle et de l’automatisation, notre engagement
                    reste profondément <strong>humain et sociétal</strong>. En adhérant à la{' '}
                    <button
                      type="button"
                      className="pres-inline-link"
                      onClick={() =>
                        onNavigateTo('/actualites/ophtalmic-compagnie-adhere-a-la-charte-cancer-at-work')
                      }
                    >
                      charte Cancer@Work
                    </button>
                    , nous affirmons notre volonté de favoriser le maintien dans l’emploi des
                    personnes touchées par un cancer ou une maladie chronique.
                  </>
                )}
              </p>
            </div>

            <div id="chap-2027" className="pres-passage">
              <p>
                {isEn ? (
                  <>
                    I want to warmly thank all those who have contributed to the history of
                    Ophtalmic Compagnie, as well as the thousands of professionals who place their
                    trust in us today. Our success is the fruit of a collective commitment, passed
                    on and renewed over the years.
                  </>
                ) : (
                  <>
                    Je veux remercier chaleureusement toutes celles et ceux qui ont contribué à
                    l’histoire d’Ophtalmic Compagnie, ainsi que les milliers de professionnels qui
                    nous accordent aujourd’hui leur confiance. Notre réussite est le fruit d’un
                    engagement collectif, transmis et renouvelé au fil des années.
                  </>
                )}
              </p>
              <p>
                <strong>
                  {t(
                    'Ensemble, continuons en 2027 à faire vivre cette belle aventure et à façonner l’avenir de la santé visuelle.',
                    'Together, let us continue in 2027 to keep this remarkable adventure alive and shape the future of visual health.'
                  )}
                </strong>
              </p>
            </div>

            {/* Editorial Signature Plate */}
            <footer className="pres-signature-block">
              <div className="pres-signature-flourish" aria-hidden="true">
                <svg viewBox="0 0 260 64" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path
                    d="M12 44C26 16 44 10 52 24C58 34 38 48 48 48C62 48 76 22 92 24C102 25 96 44 108 42C122 40 134 18 148 20C156 21 148 42 162 40C178 38 192 22 214 26C228 28 236 35 248 30"
                    stroke="currentColor"
                    strokeWidth="1.35"
                    strokeLinecap="round"
                  />
                  <path
                    d="M22 54C88 49 164 47 238 51"
                    stroke="currentColor"
                    strokeWidth="0.9"
                    strokeLinecap="round"
                    opacity="0.45"
                  />
                </svg>
              </div>
              <div className="pres-signature-meta">
                <strong>Charli Tamsot</strong>
                <span>{t('Président fondateur d’Ophtalmic Compagnie', 'Founding Chairman of Ophtalmic Compagnie')}</span>
              </div>
            </footer>
          </article>
        </div>
      </section>

      {/* ── SECTION 4: LES 4 CAPITAUX STRATÉGIQUES 2027 ── */}
      <section className="section-dark pres-axes-section" data-header-theme="dark">
        <div className="shell">
          <div className="pres-axes-head">
            <div className="eyebrow">
              <span className="eyebrow-rule" />
              {t('Cap 2027 · Les engagements de la Maison', '2027 Vision · Commitments of the Maison')}
            </div>
            <h2 className="cartier-serif-editorial sante-pillars-title">
              {t('Quatre piliers pour ', 'Four Pillars for ')}
              <em>{t('l’avenir de la vision.', 'the Future of Vision.')}</em>
            </h2>
          </div>

          <div ref={axesRef} className="pres-axes-grid">
            {STRATEGIC_AXES.map((axis) => {
              const handleOpen = () => {
                if ('external' in axis && axis.external) {
                  window.open(axis.href, '_blank', 'noopener,noreferrer');
                } else {
                  onNavigateTo(axis.href);
                }
              };
              return (
                <article
                  key={axis.num}
                  className="pres-axis-card"
                  onClick={handleOpen}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      handleOpen();
                    }
                  }}
                >
                  <div className="pres-axis-top">
                    <span className="pres-axis-num">{axis.num}</span>
                    <span className="pres-axis-div">{t(axis.division, axis.divisionEn)}</span>
                  </div>
                  <h3>{t(axis.title, axis.titleEn)}</h3>
                  <p>{t(axis.desc, axis.descEn)}</p>
                  <span className="pres-axis-cta">
                    {t(axis.cta, axis.ctaEn)} <span aria-hidden="true">{'external' in axis && axis.external ? '↗' : '→'}</span>
                  </span>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── SECTION 5: PURE WHITE CLOSING NAVIGATION BAND ── */}
      <section className="section-white sol-pro-band" data-header-theme="light">
        <div className="shell faq-help-inner">
          <div>
            <div className="eyebrow eyebrow--light">
              <span className="eyebrow-rule" />
              {t('La Compagnie · Depuis 1986', 'The Maison · Since 1986')}
            </div>
            <h2 className="cartier-serif-editorial dynami-p-heading">
              {t('Poursuivre la découverte ', 'Continue Exploring ')}
              <em>{t('d’Ophtalmic Compagnie.', 'Ophtalmic Compagnie.')}</em>
            </h2>
          </div>
          <div className="faq-help-actions">
            <button
              type="button"
              className="cta-luxury cta-luxury--dark"
              onClick={() => onNavigateTo('/historique')}
            >
              <span>{t('40 ans d’histoire', '40 Years of Heritage')}</span>
              <span className="cta-arrow" aria-hidden="true">→</span>
            </button>
            <button
              type="button"
              className="btn-lux btn-lux-ghost-dark"
              onClick={() => onNavigateTo('/recrutement')}
            >
              {t('Rejoindre nos équipes →', 'Join Our Teams →')}
            </button>
            <button
              type="button"
              className="btn-lux btn-lux-ghost-dark"
              onClick={() => onNavigateTo('/contact')}
            >
              {t('Nous contacter →', 'Contact Us →')}
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
