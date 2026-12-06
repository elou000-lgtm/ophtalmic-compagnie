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
  { id: 'chap-40ans', num: '01', label: '40 ans à vos côtés', labelEn: '40 Years at Your Side' },
  { id: 'chap-humain', num: '02', label: 'L’humain & la RSE', labelEn: 'Human Care & CSR' },
  { id: 'chap-sante', num: '03', label: 'Ophtalmic Santé', labelEn: 'Ophtalmic Santé' },
  { id: 'chap-myopie', num: '04', label: 'Myopie & Instruments', labelEn: 'Myopia & Instruments' },
  { id: 'chap-ambition', num: '05', label: 'Ambition 2026', labelEn: '2026 Ambition' },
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
    label: 'D’innovation, d’expertise et de confiance partagée',
    labelEn: 'Of innovation, expertise and shared trust',
  },
  {
    value: '1er',
    valueEn: '1st',
    label: 'Laboratoire français en freination myopique complète',
    labelEn: 'French laboratory in comprehensive myopia management',
  },
  {
    value: '5',
    valueEn: '5',
    label: 'Divisions complémentaires au service de la vue',
    labelEn: 'Complementary divisions dedicated to vision',
  },
];

const STRATEGIC_AXES = [
  {
    num: '01',
    division: 'Ophtalmic R&D · RSE',
    divisionEn: 'Ophtalmic R&D · CSR',
    title: 'Recyclage pionnier & service résolument humain',
    titleEn: 'Pioneering Recycling & Resolutely Human Service',
    desc: 'À l’ère de l’intelligence artificielle, allier les technologies les plus avancées à une relation humaine de proximité, tout en développant des solutions pionnières pour le recyclage des matériaux de l’optique-lunetterie.',
    descEn: 'In the age of artificial intelligence, uniting the most advanced technologies with close human relationships, while pioneering solutions to recycle eyewear and optical materials.',
    cta: 'Découvrir Ophtalmic R&D',
    ctaEn: 'Discover Ophtalmic R&D',
    href: '/innovation',
  },
  {
    num: '02',
    division: 'Ophtalmic Santé · Pharmacies',
    divisionEn: 'Ophtalmic Santé · Pharmacies',
    title: 'La nouvelle gamme Hydrofeel®',
    titleEn: 'The New Hydrofeel® Range',
    desc: 'Gouttes pour yeux secs ou sensibles, lingettes pour l’hygiène des paupières et compléments alimentaires : une approche globale disponible dans nos pharmacies partenaires.',
    descEn: 'Eye drops for dry or sensitive eyes, eyelid hygiene wipes and nutritional supplements: a comprehensive approach available across our partner pharmacies.',
    cta: 'Explorer Ophtalmic Santé',
    ctaEn: 'Explore Ophtalmic Santé',
    href: '/sante',
  },
  {
    num: '03',
    division: 'Freination Myopique · 1er en France',
    divisionEn: 'Myopia Management · 1st in France',
    title: 'Ophtalmic Myorelax & RX Universel Myorelax',
    titleEn: 'Ophtalmic Myorelax & RX Universel Myorelax',
    desc: 'Le premier dispositif complet conçu par un laboratoire français pour accompagner la freination de la myopie chez l’enfant, en verres optiques comme en lentilles de contact.',
    descEn: 'The first complete system designed by a French laboratory to support myopia management in children, available in both ophthalmic lenses and contact lenses.',
    cta: 'Voir nos verres & lentilles',
    ctaEn: 'View Our Lenses & Contact Lenses',
    href: '/verres-et-montures',
  },
  {
    num: '04',
    division: 'Division Instruments · OIS',
    divisionEn: 'Instruments Division · OIS',
    title: 'Ophtalmic Intelligence System',
    titleEn: 'Ophtalmic Intelligence System',
    desc: 'Des équipements, unités d’examen et outils parmi les plus modernes du secteur pour optimiser la prise en charge des patients et faciliter le quotidien des professionnels.',
    descEn: 'Among the industry’s most advanced diagnostic instruments, examination units and clinical tools to elevate patient care and streamline daily practice.',
    cta: 'Découvrir la division OIS',
    ctaEn: 'Discover the OIS Division',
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
              {t('Quarante ans', 'Forty Years')}
              <br />
              {t('d’exigence ', 'of Excellence ')}
              <em>{t('& de confiance.', '& Trust.')}</em>
            </h1>

            <p className="pres-hero-quote">
              {t(
                '« Ensemble, continuons à façonner l’avenir de la santé visuelle ! »',
                '“Together, let us continue to shape the future of visual health!”'
              )}
            </p>

            <div className="pres-hero-attrib">
              <strong>Charli Tamsot</strong>
              <span>{t('Président Fondateur · Ophtalmic Compagnie', 'Founding Chairman · Ophtalmic Compagnie')}</span>
            </div>

            <div className="pres-hero-actions">
              <button type="button" className="cta-luxury" onClick={scrollToLetter}>
                <span>{t('Lire le message 2026', 'Read the 2026 Message')}</span>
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
                  src="/images/president/charli-tamsot.webp"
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
                  src="/images/president/charli-tamsot.webp"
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
              <span className="pres-letter-year-mark" aria-hidden="true">2026</span>
            </div>

            <div id="chap-40ans" className="pres-passage">
              <p className="pres-lead-para">
                {isEn ? (
                  <>
                    This year marks a historic milestone for Ophtalmic Compagnie:{' '}
                    <strong>40 years at your side!</strong> Since 1986, we have passionately
                    supported eye care professionals in preserving the ocular health of millions of
                    wearers. Four decades of commitment, innovation and shared trust.
                  </>
                ) : (
                  <>
                    Cette année marque une étape historique pour Ophtalmic Compagnie :{' '}
                    <strong>40 ans à vos côtés !</strong> Depuis 1986, nous accompagnons avec
                    passion les professionnels de la vue pour préserver la santé oculaire de
                    millions de personnes. Quatre décennies d’engagement, d’innovation et de
                    confiance partagée.
                  </>
                )}
              </p>
            </div>

            <div id="chap-humain" className="pres-passage">
              <p>
                {isEn ? (
                  <>
                    In the age of artificial intelligence, Ophtalmic Compagnie reaffirms its
                    dedication to <strong>resolutely human service</strong>, while integrating the
                    most advanced technologies across all of its activities. Giving concrete form to
                    our <strong>CSR commitment</strong>, our{' '}
                    <button
                      type="button"
                      className="pres-inline-link"
                      onClick={() => onNavigateTo('/innovation')}
                    >
                      Ophtalmic R&amp;D
                    </button>{' '}
                    Division is pioneering solutions for recycling eyewear and optical materials.
                  </>
                ) : (
                  <>
                    À l’ère de l’intelligence artificielle, Ophtalmic Compagnie réaffirme son
                    attachement à un <strong>service résolument humain</strong>, tout en intégrant
                    les technologies les plus avancées dans l’ensemble de ses activités.
                    Concrétisant notre <strong>engagement RSE</strong>, notre Division{' '}
                    <button
                      type="button"
                      className="pres-inline-link"
                      onClick={() => onNavigateTo('/innovation')}
                    >
                      Ophtalmic R&amp;D
                    </button>{' '}
                    élabore notamment des solutions pionnières pour le recyclage des matériaux de
                    l’optique-lunetterie.
                  </>
                )}
              </p>
            </div>

            <blockquote className="pres-pullquote">
              <span className="pres-pullquote-mark" aria-hidden="true">“</span>
              <p>
                {t(
                  'À l’ère de l’intelligence artificielle, Ophtalmic Compagnie réaffirme son attachement à un service résolument humain.',
                  'In the age of artificial intelligence, Ophtalmic Compagnie reaffirms its dedication to resolutely human service.'
                )}
              </p>
            </blockquote>

            <div id="chap-sante" className="pres-passage">
              <p>
                {isEn ? (
                  <>
                    Because ocular health extends far beyond simple vision correction, our{' '}
                    <button
                      type="button"
                      className="pres-inline-link"
                      onClick={() => onNavigateTo('/sante')}
                    >
                      Ophtalmic Santé
                    </button>{' '}
                    Division is proud to unveil its new <strong>Hydrofeel</strong> range: eye drops
                    for dry or sensitive eyes, eyelid hygiene wipes and nutritional supplements.
                    Available across partner pharmacies, the Ophtalmic Hydrofeel range helps
                    preserve daily ocular health and effectively combat dry eye.
                  </>
                ) : (
                  <>
                    Parce que la santé oculaire va bien au-delà de la simple correction visuelle,
                    notre Division{' '}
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
                  </>
                )}
              </p>
            </div>

            <div id="chap-myopie" className="pres-passage">
              <p>
                {isEn ? (
                  <>
                    Faced with the growing prevalence of myopia in children, Ophtalmic Compagnie
                    becomes the <strong>first French laboratory</strong> to offer a complete myopia
                    management system available in both{' '}
                    <button
                      type="button"
                      className="pres-inline-link"
                      onClick={() => onNavigateTo('/verres-et-montures')}
                    >
                      ophthalmic lenses
                    </button>{' '}
                    and{' '}
                    <button
                      type="button"
                      className="pres-inline-link"
                      onClick={() => onNavigateTo('/lentilles-de-contact')}
                    >
                      contact lenses
                    </button>
                    : <strong>Ophtalmic Myorelax</strong> and{' '}
                    <strong>Ophtalmic RX Universel Myorelax</strong>. To elevate patient care and
                    streamline daily practice for professionals, our Instruments Division is
                    expanding its{' '}
                    <a
                      href="https://www.ophtalmic-ois.com/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="pres-inline-link"
                    >
                      Ophtalmic Intelligence System
                    </a>{' '}
                    range with some of the most advanced equipment, examination units and clinical
                    tools in the industry.
                  </>
                ) : (
                  <>
                    Face à la prévalence croissante de la myopie chez les enfants, Ophtalmic
                    Compagnie devient le <strong>premier laboratoire français</strong> à proposer un
                    dispositif complet de freination myopique disponible en{' '}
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
                    <strong>Ophtalmic RX Universel Myorelax</strong>. Pour optimiser la prise en
                    charge des patients et faciliter le travail des professionnels, notre Division
                    Instruments enrichit sa gamme{' '}
                    <a
                      href="https://www.ophtalmic-ois.com/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="pres-inline-link"
                    >
                      Ophtalmic Intelligence System
                    </a>{' '}
                    avec des équipements, unités d’examen et outils parmi les plus modernes du
                    secteur.
                  </>
                )}
              </p>
            </div>

            <div id="chap-ambition" className="pres-passage">
              <p>
                {isEn ? (
                  <>
                    More than ever, in 2026 Ophtalmic Compagnie reaffirms its ambition:{' '}
                    <strong>to unite innovation, expertise and proximity.</strong> Our deepest
                    gratitude goes to our thousands of professional partners for these 40 years of
                    trust and shared commitment. Together, let us continue to shape the future of
                    visual health!
                  </>
                ) : (
                  <>
                    Plus que jamais, Ophtalmic Compagnie réaffirme en 2026 son ambition :{' '}
                    <strong>allier innovation, expertise et proximité.</strong> Un immense merci à
                    nos milliers de partenaires professionnels pour ces 40 années de confiance et
                    d’engagement commun. Ensemble, continuons à façonner l’avenir de la santé
                    visuelle !
                  </>
                )}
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
                <span>{t('Président Fondateur · Ophtalmic Compagnie', 'Founding Chairman · Ophtalmic Compagnie')}</span>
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
              {t('Cap 2026 · Les engagements de la Maison', '2026 Vision · Commitments of the Maison')}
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
