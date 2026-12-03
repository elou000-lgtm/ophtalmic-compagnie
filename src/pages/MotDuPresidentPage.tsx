import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface MotDuPresidentPageProps {
  onNavigateTo: (selector: string) => void;
}

interface ChapterItem {
  id: string;
  num: string;
  label: string;
}

const CHAPTERS: ChapterItem[] = [
  { id: 'chap-40ans', num: '01', label: '40 ans à vos côtés' },
  { id: 'chap-humain', num: '02', label: 'L’humain & la RSE' },
  { id: 'chap-sante', num: '03', label: 'Ophtalmic Santé' },
  { id: 'chap-myopie', num: '04', label: 'Myopie & Instruments' },
  { id: 'chap-ambition', num: '05', label: 'Ambition 2026' },
];

const MILESTONES = [
  { value: '1986', label: 'Fondation de la Maison indépendante française' },
  { value: '40 ans', label: 'D’innovation, d’expertise et de confiance partagée' },
  { value: '1er', label: 'Laboratoire français en freination myopique complète' },
  { value: '5', label: 'Divisions complémentaires au service de la vue' },
];

const STRATEGIC_AXES = [
  {
    num: '01',
    division: 'Ophtalmic R&D · RSE',
    title: 'Recyclage pionnier & service résolument humain',
    desc: 'À l’ère de l’intelligence artificielle, allier les technologies les plus avancées à une relation humaine de proximité, tout en développant des solutions pionnières pour le recyclage des matériaux de l’optique-lunetterie.',
    cta: 'Découvrir Ophtalmic R&D',
    href: '/innovation',
  },
  {
    num: '02',
    division: 'Ophtalmic Santé · Pharmacies',
    title: 'La nouvelle gamme Hydrofeel®',
    desc: 'Gouttes pour yeux secs ou sensibles, lingettes pour l’hygiène des paupières et compléments alimentaires : une approche globale disponible dans nos pharmacies partenaires.',
    cta: 'Explorer Ophtalmic Santé',
    href: '/sante',
  },
  {
    num: '03',
    division: 'Freination Myopique · 1er en France',
    title: 'Ophtalmic Myorelax & RX Universel Myorelax',
    desc: 'Le premier dispositif complet conçu par un laboratoire français pour accompagner la freination de la myopie chez l’enfant, en verres optiques comme en lentilles de contact.',
    cta: 'Voir nos verres & lentilles',
    href: '/verres-et-montures',
  },
  {
    num: '04',
    division: 'Division Instruments · OIS',
    title: 'Ophtalmic Intelligence System',
    desc: 'Des équipements, unités d’examen et outils parmi les plus modernes du secteur pour optimiser la prise en charge des patients et faciliter le quotidien des professionnels.',
    cta: 'Découvrir la division OIS',
    href: 'https://www.ophtalmic-ois.com/',
    external: true,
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
            <div className="pres-anniv-pill">
              <span className="pres-anniv-dot" />
              <span>1986 — 2026 · 40 ans d’indépendance française</span>
            </div>

            <div className="eyebrow pres-hero-eyebrow">
              <span className="eyebrow-rule" />
              Le mot du Président · Édition 2026
            </div>

            <h1 className="cartier-serif-display pres-hero-title">
              Quarante ans
              <br />
              d’exigence <em>&amp; de confiance.</em>
            </h1>

            <p className="pres-hero-quote">
              « Ensemble, continuons à façonner l’avenir de la santé visuelle ! »
            </p>

            <div className="pres-hero-attrib">
              <strong>Charli Tamsot</strong>
              <span>Président Fondateur · Ophtalmic Compagnie</span>
            </div>

            <div className="pres-hero-actions">
              <button type="button" className="cta-luxury" onClick={scrollToLetter}>
                <span>Lire le message 2026</span>
                <span className="cta-arrow" aria-hidden="true">↓</span>
              </button>
              <button
                type="button"
                className="news-action-ghost"
                onClick={() => onNavigateTo('/historique')}
              >
                <span>Notre histoire depuis 1986</span>
                <span aria-hidden="true">→</span>
              </button>
            </div>
          </div>

          <div className="pres-hero-portrait-col">
            <figure className="pres-portrait-frame">
              <div className="pres-portrait-media">
                <img
                  src="/images/president/charli-tamsot.webp"
                  alt="Charli Tamsot, Président Fondateur d’Ophtalmic Compagnie"
                />
              </div>
              <figcaption className="pres-portrait-caption">
                <div>
                  <strong>Charli Tamsot</strong>
                  <span>Président Fondateur</span>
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
              <span className="pres-milestone-val">{item.value}</span>
              <p className="pres-milestone-label">{item.label}</p>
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
                  src="/images/president/charli-tamsot.webp"
                  alt="Charli Tamsot"
                  className="pres-aside-avatar"
                />
                <div>
                  <strong>Charli Tamsot</strong>
                  <span>Président Fondateur</span>
                  <span className="pres-aside-maison">Ophtalmic Compagnie</span>
                </div>
              </div>

              <div className="pres-progress-wrap" aria-hidden="true">
                <div className="pres-progress-meta">
                  <span>Lecture du message</span>
                  <span>{readProgress} %</span>
                </div>
                <div className="pres-progress-track">
                  <div className="pres-progress-fill" style={{ width: `${readProgress}%` }} />
                </div>
              </div>

              <nav className="pres-chapter-nav" aria-label="Chapitres du mot du Président">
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
                      <span>{chap.label}</span>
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
                Chers partenaires, clients et collaborateurs,
              </span>
              <span className="pres-letter-year-mark" aria-hidden="true">2026</span>
            </div>

            <div id="chap-40ans" className="pres-passage">
              <p className="pres-lead-para">
                Cette année marque une étape historique pour Ophtalmic Compagnie :{' '}
                <strong>40 ans à vos côtés !</strong> Depuis 1986, nous accompagnons avec passion
                les professionnels de la vue pour préserver la santé oculaire de millions de
                personnes. Quatre décennies d’engagement, d’innovation et de confiance partagée.
              </p>
            </div>

            <div id="chap-humain" className="pres-passage">
              <p>
                À l’ère de l’intelligence artificielle, Ophtalmic Compagnie réaffirme son
                attachement à un <strong>service résolument humain</strong>, tout en intégrant les
                technologies les plus avancées dans l’ensemble de ses activités. Concrétisant notre{' '}
                <strong>engagement RSE</strong>, notre Division{' '}
                <button
                  type="button"
                  className="pres-inline-link"
                  onClick={() => onNavigateTo('/innovation')}
                >
                  Ophtalmic R&amp;D
                </button>{' '}
                élabore notamment des solutions pionnières pour le recyclage des matériaux de
                l’optique-lunetterie.
              </p>
            </div>

            <blockquote className="pres-pullquote">
              <span className="pres-pullquote-mark" aria-hidden="true">“</span>
              <p>
                À l’ère de l’intelligence artificielle, Ophtalmic Compagnie réaffirme son
                attachement à un service résolument humain.
              </p>
            </blockquote>

            <div id="chap-sante" className="pres-passage">
              <p>
                Parce que la santé oculaire va bien au-delà de la simple correction visuelle, notre
                Division{' '}
                <button
                  type="button"
                  className="pres-inline-link"
                  onClick={() => onNavigateTo('/sante')}
                >
                  Ophtalmic Santé
                </button>{' '}
                présente aujourd’hui sa nouvelle gamme <strong>Hydrofeel</strong> : gouttes pour
                yeux secs ou sensibles, lingettes pour l’hygiène des paupières et compléments
                alimentaires. Disponible dans les pharmacies partenaires, la gamme Ophtalmic
                Hydrofeel contribue à préserver la santé oculaire au quotidien et à lutter
                efficacement contre la sécheresse oculaire.
              </p>
            </div>

            <div id="chap-myopie" className="pres-passage">
              <p>
                Face à la prévalence croissante de la myopie chez les enfants, Ophtalmic Compagnie
                devient le <strong>premier laboratoire français</strong> à proposer un dispositif
                complet de freination myopique disponible en{' '}
                <button
                  type="button"
                  className="pres-inline-link"
                  onClick={() => onNavigateTo('/verres-et-montures')}
                >
                  verres optiques
                </button>{' '}
                et en{' '}
                <button
                  type="button"
                  className="pres-inline-link"
                  onClick={() => onNavigateTo('/lentilles-de-contact')}
                >
                  lentilles de contact
                </button>{' '}
                : <strong>Ophtalmic Myorelax</strong> et{' '}
                <strong>Ophtalmic RX Universel Myorelax</strong>. Pour optimiser la prise en charge
                des patients et faciliter le travail des professionnels, notre Division Instruments
                enrichit sa gamme{' '}
                <a
                  href="https://www.ophtalmic-ois.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="pres-inline-link"
                >
                  Ophtalmic Intelligence System
                </a>{' '}
                avec des équipements, unités d’examen et outils parmi les plus modernes du secteur.
              </p>
            </div>

            <div id="chap-ambition" className="pres-passage">
              <p>
                Plus que jamais, Ophtalmic Compagnie réaffirme en 2026 son ambition :{' '}
                <strong>allier innovation, expertise et proximité.</strong> Un immense merci à nos
                milliers de partenaires professionnels pour ces 40 années de confiance et
                d’engagement commun. Ensemble, continuons à façonner l’avenir de la santé visuelle !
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
                <span>Président Fondateur · Ophtalmic Compagnie</span>
                <span className="pres-signature-place">Villepinte · Paris Nord 2 · 2026</span>
              </div>
            </footer>
          </article>
        </div>
      </section>

      {/* ── SECTION 4: LES 4 CAPITAUX STRATÉGIQUES 2026 ── */}
      <section className="section-dark pres-axes-section" data-header-theme="dark">
        <div className="shell">
          <div className="pres-axes-head">
            <div className="eyebrow">
              <span className="eyebrow-rule" />
              Cap 2026 · Les engagements de la Maison
            </div>
            <h2 className="cartier-serif-editorial sante-pillars-title">
              Quatre piliers pour <em>l’avenir de la vision.</em>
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
                    <span className="pres-axis-div">{axis.division}</span>
                  </div>
                  <h3>{axis.title}</h3>
                  <p>{axis.desc}</p>
                  <span className="pres-axis-cta">
                    {axis.cta} <span aria-hidden="true">{'external' in axis && axis.external ? '↗' : '→'}</span>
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
              La Compagnie · Depuis 1986
            </div>
            <h2 className="cartier-serif-editorial dynami-p-heading">
              Poursuivre la découverte <em>d’Ophtalmic Compagnie.</em>
            </h2>
          </div>
          <div className="faq-help-actions">
            <button
              type="button"
              className="cta-luxury cta-luxury--dark"
              onClick={() => onNavigateTo('/historique')}
            >
              <span>40 ans d’histoire</span>
              <span className="cta-arrow" aria-hidden="true">→</span>
            </button>
            <button
              type="button"
              className="btn-lux btn-lux-ghost-dark"
              onClick={() => onNavigateTo('/recrutement')}
            >
              Rejoindre nos équipes →
            </button>
            <button
              type="button"
              className="btn-lux btn-lux-ghost-dark"
              onClick={() => onNavigateTo('/contact')}
            >
              Nous contacter →
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
