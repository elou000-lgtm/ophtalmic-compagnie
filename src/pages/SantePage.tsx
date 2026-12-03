import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface SantePageProps {
  onNavigateTo: (selector: string) => void;
}

interface SanteProduct {
  id: 'hydrofeel-larmes' | 'hydrofeel-gouttes' | 'hydrofeel-lingettes' | 'kelior-dha';
  num: string;
  category: string;
  name: string;
  shortName: string;
  subtitle: string;
  accent: string;
  backdrop: string;
  image: string;
  story: string;
  tags: string[];
  shopUrl: string;
}

const SANTE_PRODUCTS: SanteProduct[] = [
  {
    id: 'hydrofeel-larmes',
    num: '01',
    category: 'Sécheresse oculaire · Complément alimentaire',
    name: 'Ophtalmic Hydrofeel® Larmes',
    shortName: 'Hydrofeel® Larmes',
    subtitle: 'Nourrir vos yeux de l’intérieur — formule 100 % végétale.',
    accent: '#9b59b6',
    backdrop: '#efefef',
    image: '/images/sante/hydrofeel-larmes-studio.webp?v=3',
    story:
      'Cure de 2 mois en capsule 100 % végétale associant DHA de micro-algues, huile de pépins de cassis (GLA), huile de lin, acide alpha-lipoïque, vitamines C, E, B12 et zinc pour soutenir durablement le confort des yeux secs.',
    tags: ['Formule 100 % Végétale', 'Cure de 2 mois', 'Sécheresse & écrans'],
    shopUrl: 'https://ophtalmic-sante.fr/products/hydrofeel-larmes-complement-alimentaire-ophtalmic',
  },
  {
    id: 'hydrofeel-gouttes',
    num: '02',
    category: 'Sécheresse & allergies · Dispositif médical',
    name: 'Ophtalmic Hydrofeel® Gouttes',
    shortName: 'Hydrofeel® Gouttes',
    subtitle: 'Apaiser, hydrater et protéger les yeux secs et allergiques.',
    accent: '#29a3c4',
    backdrop: '#ffffff',
    image: '/images/sante/hydrofeel-gouttes-studio.webp?v=3',
    story:
      'Synergie unique de trois agents hydratants — acide hyaluronique (0,12 %), HPMC et glycérol végétal — enrichie en acide rosmarinique et vitamine B12 antioxydants pour un soulagement immédiat.',
    tags: ['Acide hyaluronique 0,12 %', 'Yeux secs & allergiques', 'Compatible lentilles'],
    shopUrl: 'https://ophtalmic-sante.fr/products/gouttes-oculaires-ophtalmic-hydrofeel',
  },
  {
    id: 'hydrofeel-lingettes',
    num: '03',
    category: 'Hygiène des paupières · Dispositif médical',
    name: 'Ophtalmic Hydrofeel® Lingettes',
    shortName: 'Hydrofeel® Lingettes',
    subtitle: 'Le geste douceur quotidien pour les paupières et cils sensibles.',
    accent: '#3ca387',
    backdrop: '#e9e9e9',
    image: '/images/sante/hydrofeel-lingettes-studio.webp?v=3',
    story:
      'Imprégnées d’acide hyaluronique, de tea tree, d’allantoïne, d’aloé vera et de vitamine B13, elles nettoient en douceur les impuretés, éliminent pollen et poussières et démaquillent les paupières sensibles.',
    tags: ['Tea Tree & Aloé Vera', 'Paupières sensibles', 'Compatible lentilles'],
    shopUrl: 'https://ophtalmic-sante.fr/products/lingettes-pour-hygiene-des-paupieres-ophtalmic-hydrofeel',
  },
  {
    id: 'kelior-dha',
    num: '04',
    category: 'Vieillissement visuel · Complément alimentaire',
    name: 'Ophtalmic Kelior® DHA',
    shortName: 'Kelior® DHA',
    subtitle: 'Préserver la santé maculaire et accompagner le vieillissement oculaire.',
    accent: '#4a80bd',
    backdrop: '#efefef',
    image: '/images/sante/kelior-dha-studio.webp?v=3',
    story:
      'Formulé selon les études scientifiques de référence AREDS : Oméga-3 (EPA & DHA), Lutéine (10 mg), Zéaxanthine (2 mg), Vitamines C, E, D3, Zinc et Cuivre pour contribuer au maintien d’une vision normale.',
    tags: ['Lutéine & Zéaxanthine', 'Oméga-3 DHA & EPA', 'Études AREDS'],
    shopUrl: 'https://ophtalmic-sante.fr/products/ophtalmic-kelior-dha',
  },
];

interface DiagnosticNeed {
  id: string;
  num: string;
  label: string;
  symptom: string;
  ritualTitle: string;
  ritualNote: string;
  productIds: SanteProduct['id'][];
}

const DIAGNOSTIC_NEEDS: DiagnosticNeed[] = [
  {
    id: 'ecrans',
    num: '01',
    label: 'Yeux secs & travail sur écrans',
    symptom: 'Picotements, fatigue visuelle en fin de journée, air climatisé ou port de lentilles.',
    ritualTitle: 'Le Duo Hydratation Globale',
    ritualNote:
      'Associez une action nutritionnelle de fond (100 % végétale) à un apaisement immédiat à la surface de l’œil.',
    productIds: ['hydrofeel-larmes', 'hydrofeel-gouttes'],
  },
  {
    id: 'allergies',
    num: '02',
    label: 'Allergies & paupières sensibles',
    symptom: 'Pollen, poussières, rougeurs saisonnières ou paupières fragilisées.',
    ritualTitle: 'Le Duo Apaisement & Hygiène',
    ritualNote:
      'Nettoyez délicatement paupières et cils matin et soir, puis protégez la cornée par une hydratation antioxydante.',
    productIds: ['hydrofeel-lingettes', 'hydrofeel-gouttes'],
  },
  {
    id: 'maculaire',
    num: '03',
    label: 'Capital visuel & vieillissement oculaire',
    symptom: 'Prévention du stress oxydatif rétinien et soutien de la santé maculaire.',
    ritualTitle: 'La Cure Nutrition Maculaire',
    ritualNote:
      'Une formule complète inspirée des études AREDS : Lutéine, Zéaxanthine, Oméga-3 DHA/EPA, Vitamines et Zinc.',
    productIds: ['kelior-dha'],
  },
];

const SCIENCE_PILLARS = [
  { num: '01', title: 'Formules Scientifiques', desc: 'Études de référence en santé oculaire (AREDS, Sheppard & al.).' },
  { num: '02', title: 'Ingrédients de Qualité', desc: 'Actifs sélectionnés pour leur pureté et biodisponibilité.' },
  { num: '03', title: 'Dosages Optimisés', desc: 'Apports précis pensés pour un confort visuel durable.' },
  { num: '04', title: 'Maison Française', desc: '40 ans d’expertise optique et oculaire depuis 1986.' },
  { num: '05', title: 'Formule 100 % Végétale', desc: 'DHA micro-algues & capsule végétale pour Hydrofeel® Larmes.' },
  { num: '06', title: 'Labellisée RSE AFNOR', desc: 'Engagement sociétal et environnemental certifié.' },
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
uniform float uHover;
uniform vec2 uMouse;
uniform vec2 uTrail[6];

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
    p *= 2.05;
    a *= 0.5;
  }
  return v;
}

void main() {
  vec2 aspect = vec2(uRes.x / max(uRes.y, 1.0), 1.0);
  vec2 p = vUv * aspect;
  float wake = 0.0;
  for (int i = 0; i < 6; i++) {
    vec2 m = vec2(uTrail[i].x, 1.0 - uTrail[i].y) * aspect;
    float d = length(p - m);
    float r = 0.16 + float(i) * 0.035;
    wake += exp(-d * d / (r * r)) * (1.0 - float(i) * 0.13);
  }
  vec2 m0 = vec2(uMouse.x, 1.0 - uMouse.y) * aspect;
  float d0 = length(p - m0);
  float n = fbm(p * 3.2 - vec2(uTime * 0.14, uTime * 0.09));
  float mist = (wake * 0.24 + exp(-d0 * d0 / 0.045) * 0.32) * (0.65 + 0.55 * n) * uHover;
  vec3 col = mix(vec3(0.45, 0.78, 0.88), vec3(0.86, 0.78, 0.96), n);
  fragColor = vec4(col * mist * 0.55, mist * 0.42);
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

const SANTE_SEQ_COUNT = 67;

export function SantePage({ onNavigateTo }: SantePageProps) {
  const heroRef = useRef<HTMLElement>(null);
  const seqCanvasRef = useRef<HTMLCanvasElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pillarsRef = useRef<HTMLDivElement>(null);

  const [selectedNeedId, setSelectedNeedId] = useState<string>(DIAGNOSTIC_NEEDS[0].id);
  const [activeProdId, setActiveProdId] = useState<SanteProduct['id']>('hydrofeel-larmes');

  const selectedNeed =
    DIAGNOSTIC_NEEDS.find((n) => n.id === selectedNeedId) ?? DIAGNOSTIC_NEEDS[0];
  const matchedProducts = SANTE_PRODUCTS.filter((p) =>
    selectedNeed.productIds.includes(p.id)
  );
  const activeProd =
    SANTE_PRODUCTS.find((p) => p.id === activeProdId) ?? SANTE_PRODUCTS[0];

  // Scroll-driven 67-frame crystal drop sequence for Santé Hero
  useEffect(() => {
    const hero = heroRef.current;
    const seqCanvas = seqCanvasRef.current;
    if (!hero || !seqCanvas) return;
    const ctx = seqCanvas.getContext('2d');
    if (!ctx) return;

    let disposed = false;
    const frames: Array<HTMLImageElement | null> = new Array(SANTE_SEQ_COUNT).fill(null);
    let currentFrameIdx = 0;

    const drawFrame = (idx: number) => {
      let img = frames[idx];
      if (!img) {
        for (let d = 1; d < SANTE_SEQ_COUNT; d++) {
          if (idx - d >= 0 && frames[idx - d]) {
            img = frames[idx - d];
            break;
          }
          if (idx + d < SANTE_SEQ_COUNT && frames[idx + d]) {
            img = frames[idx + d];
            break;
          }
        }
      }
      if (!img || !img.naturalWidth) return;

      const cw = seqCanvas.width;
      const ch = seqCanvas.height;
      const iw = img.naturalWidth;
      const ih = img.naturalHeight;
      const scale = Math.max(cw / iw, ch / ih);
      const dw = iw * scale;
      const dh = ih * scale;
      const dx = (cw - dw) * 0.5;
      const dy = (ch - dh) * 0.5;
      ctx.clearRect(0, 0, cw, ch);
      ctx.drawImage(img, dx, dy, dw, dh);
    };

    const resize = () => {
      const rect = hero.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 1.75);
      seqCanvas.width = Math.max(1, Math.round(rect.width * dpr));
      seqCanvas.height = Math.max(1, Math.round(rect.height * dpr));
      drawFrame(currentFrameIdx);
    };

    resize();
    window.addEventListener('resize', resize);

    const loadOne = (i: number) =>
      new Promise<void>((resolve) => {
        const im = new Image();
        im.decoding = 'async';
        im.onload = () => {
          if (!disposed) {
            frames[i] = im;
            if (i === currentFrameIdx) drawFrame(currentFrameIdx);
          }
          resolve();
        };
        im.onerror = () => resolve();
        im.src = `/images/sante-seq/frame-${String(i + 1).padStart(3, '0')}.webp`;
      });

    // Load frame 1 immediately, then progressive keyframes -> remaining frames
    void loadOne(0).then(async () => {
      if (disposed) return;
      const order: number[] = [];
      for (let i = 1; i < SANTE_SEQ_COUNT; i += 4) order.push(i);
      for (let i = 1; i < SANTE_SEQ_COUNT; i++) {
        if (i % 4 !== 1) order.push(i);
      }
      let cursor = 0;
      const worker = async () => {
        while (cursor < order.length && !disposed) {
          await loadOne(order[cursor++]);
        }
      };
      await Promise.all(Array.from({ length: 6 }, () => worker()));
    });

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let st: ScrollTrigger | null = null;

    if (!reduced) {
      const scrollState = { frame: 0 };
      const tween = gsap.to(scrollState, {
        frame: SANTE_SEQ_COUNT - 1,
        ease: 'none',
        scrollTrigger: {
          trigger: hero,
          start: 'top top',
          end: '+=125%',
          pin: true,
          scrub: 0.45,
          anticipatePin: 1,
          onUpdate: () => {
            const idx = Math.max(0, Math.min(SANTE_SEQ_COUNT - 1, Math.round(scrollState.frame)));
            if (idx !== currentFrameIdx) {
              currentFrameIdx = idx;
              drawFrame(idx);
            }
          },
        },
      });
      st = tween.scrollTrigger ?? null;
    }

    return () => {
      disposed = true;
      window.removeEventListener('resize', resize);
      st?.kill();
    };
  }, []);

  // Interactive WebGL2 luminous mist over Santé Hero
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
    const uHover = gl.getUniformLocation(prog, 'uHover');
    const uMouse = gl.getUniformLocation(prog, 'uMouse');
    const uTrail = gl.getUniformLocation(prog, 'uTrail');

    let disposed = false;
    let rafId = 0;
    let targetHover = 0;
    let curHover = 0;
    let tx = 0.5, ty = 0.5, cx = 0.5, cy = 0.5;
    const trail = new Float32Array(12).fill(0.5);
    const t0 = performance.now();

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.max(1, Math.floor(hero.clientWidth * dpr));
      canvas.height = Math.max(1, Math.floor(hero.clientHeight * dpr));
      gl.viewport(0, 0, canvas.width, canvas.height);
    };
    resize();

    const render = () => {
      if (disposed) return;
      cx += (tx - cx) * 0.2;
      cy += (ty - cy) * 0.2;
      curHover += (targetHover - curHover) * (targetHover > curHover ? 0.14 : 0.04);
      let lx = cx, ly = cy;
      for (let i = 0; i < 6; i++) {
        const f = 0.22 - i * 0.02;
        trail[i * 2] += (lx - trail[i * 2]) * f;
        trail[i * 2 + 1] += (ly - trail[i * 2 + 1]) * f;
        lx = trail[i * 2];
        ly = trail[i * 2 + 1];
      }
      gl.useProgram(prog);
      gl.bindVertexArray(vao);
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.uniform2f(uRes, canvas.width, canvas.height);
      gl.uniform1f(uTime, (performance.now() - t0) * 0.001);
      gl.uniform1f(uHover, curHover);
      gl.uniform2f(uMouse, cx, cy);
      gl.uniform2fv(uTrail, trail);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      if (curHover > 0.004 || targetHover > 0) {
        rafId = window.requestAnimationFrame(render);
      } else {
        rafId = 0;
      }
    };

    const onMove = (e: PointerEvent) => {
      const rect = hero.getBoundingClientRect();
      if (e.clientY > rect.bottom || e.clientY < rect.top) {
        targetHover = 0;
        return;
      }
      tx = Math.max(0, Math.min(1, (e.clientX - rect.left) / Math.max(rect.width, 1)));
      ty = Math.max(0, Math.min(1, (e.clientY - rect.top) / Math.max(rect.height, 1)));
      targetHover = 1;
      if (!rafId) rafId = window.requestAnimationFrame(render);
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('resize', resize, { passive: true });
    return () => {
      disposed = true;
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('resize', resize);
      gl.deleteProgram(prog);
    };
  }, []);

  // GSAP stagger reveal on scientific pillars
  useEffect(() => {
    const el = pillarsRef.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const cards = el.querySelectorAll<HTMLElement>('.sante-m-card');
    const ctx = gsap.context(() => {
      gsap.fromTo(
        cards,
        { y: 28, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.08,
          ease: 'power3.out',
          scrollTrigger: { trigger: el, start: 'top 86%', once: true },
        }
      );
    }, el);
    return () => ctx.revert();
  }, []);

  const scrollToDiagnostic = () => {
    document.getElementById('sante-diagnostic')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="sante-page">
      {/* ── SECTION 1: SCROLL-DRIVEN CRYSTAL DROP HERO ── */}
      <header ref={heroRef} className="section-dark sante-hero-v2" data-header-theme="dark">
        <div className="sante-hero-media" aria-hidden="true">
          <canvas ref={seqCanvasRef} className="sante-hero-seq-canvas" />
          <div className="sante-hero-scrim" />
          <canvas ref={canvasRef} className="sante-hero-canvas" />
        </div>

        <div className="shell sante-hero-v2-inner">
          <div className="sante-hero-copy">
            <div className="eyebrow">
              <span className="eyebrow-rule" />
              Ophtalmic Santé · Laboratoire français depuis 1986
            </div>
            <h1 className="cartier-serif-display sante-hero-title">
              Prenez soin
              <br />
              de <em>vos yeux.</em>
            </h1>
            <p className="sante-hero-lead">
              Nourrir de l’intérieur, apaiser en surface : quatre soins oculaires formulés par nos
              experts français pour accompagner chaque instant de votre regard.
            </p>
            <div className="sante-hero-actions">
              <button type="button" className="cta-luxury" onClick={scrollToDiagnostic}>
                <span>Trouver mon soin</span>
                <span className="cta-arrow" aria-hidden="true">↓</span>
              </button>
              <a
                href="https://ophtalmic-sante.fr/"
                target="_blank"
                rel="noopener noreferrer"
                className="news-action-ghost"
              >
                <span>Boutique ophtalmic-sante.fr</span>
                <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>
        </div>
      </header>

      {/* ── SECTION 2: INTERACTIVE DIAGNOSTIC EXPRESS ── */}
      <section id="sante-diagnostic" className="section-white sante-diag-section" data-header-theme="light">
        <div className="shell">
          <div className="sante-diag-head">
            <div className="eyebrow eyebrow--light">
              <span className="eyebrow-rule" />
              01 · Diagnostic express
            </div>
            <h2 className="cartier-serif-editorial sol-heading">
              Quel soin pour <em>vos yeux ?</em>
            </h2>
          </div>

          <div className="sante-diag-grid">
            {/* Left: 3 Tactile Need Buttons */}
            <div className="sante-need-list" role="tablist" aria-label="Choisissez votre besoin oculaire">
              {DIAGNOSTIC_NEEDS.map((need) => {
                const isActive = need.id === selectedNeed.id;
                return (
                  <button
                    key={need.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    className={`sante-need-btn ${isActive ? 'is-active' : ''}`}
                    onClick={() => setSelectedNeedId(need.id)}
                  >
                    <div className="sante-need-top">
                      <span className="sante-need-num">{need.num}</span>
                      <span className="sante-need-arrow" aria-hidden="true">→</span>
                    </div>
                    <strong>{need.label}</strong>
                    <p>{need.symptom}</p>
                  </button>
                );
              })}
            </div>

            {/* Right: Live Recommended Ritual Stage */}
            <div className="sante-diag-stage">
              <div className="sante-diag-stage-head">
                <span className="sante-diag-kicker">Rituel recommandé</span>
                <h3>{selectedNeed.ritualTitle}</h3>
                <p>{selectedNeed.ritualNote}</p>
              </div>

              <div className={`sante-diag-products ${matchedProducts.length === 1 ? 'is-single' : ''}`}>
                {matchedProducts.map((prod) => (
                  <article key={prod.id} className="sante-diag-card">
                    <div className="sante-diag-thumb" style={{ background: prod.backdrop }}>
                      <img src={prod.image} alt={prod.name} />
                    </div>
                    <div className="sante-diag-card-body">
                      <span className="sante-diag-cat">{prod.category}</span>
                      <h4>{prod.name}</h4>
                      <p>{prod.subtitle}</p>
                      <a
                        href={prod.shopUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="sante-diag-link"
                      >
                        Découvrir sur ophtalmic-sante.fr ↗
                      </a>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── SECTION 3: DARK INTERACTIVE COLLECTION SHOWCASE (HOVER / CLICK) ── */}
      <section className="section-dark sante-collection-dark" data-header-theme="dark">
        <div className="shell">
          <div className="sante-coll-head">
            <div className="eyebrow">
              <span className="eyebrow-rule" />
              02 · La collection Ophtalmic Santé
            </div>
            <h2 className="cartier-serif-editorial sante-pillars-title">
              Quatre formules <em>d’exception.</em>
            </h2>
          </div>

          <div className="sante-coll-grid">
            {/* Left: Interactive 4-Row Index */}
            <div className="sante-coll-index" role="tablist" aria-label="Collection Ophtalmic Santé">
              {SANTE_PRODUCTS.map((prod) => {
                const isActive = prod.id === activeProd.id;
                return (
                  <button
                    key={prod.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    className={`sante-coll-row ${isActive ? 'is-active' : ''}`}
                    onMouseEnter={() => setActiveProdId(prod.id)}
                    onClick={() => setActiveProdId(prod.id)}
                  >
                    <span className="sante-coll-num">{prod.num}</span>
                    <div className="sante-coll-row-text">
                      <span className="sante-coll-cat">{prod.category}</span>
                      <strong>{prod.name}</strong>
                    </div>
                    <span className="sante-coll-ind" style={{ backgroundColor: prod.accent }} />
                  </button>
                );
              })}
            </div>

            {/* Right: Luminous Spotlight Pedestal */}
            <div className="sante-coll-spotlight">
              <div className="sante-spotlight-visual" style={{ background: activeProd.backdrop }}>
                <img key={activeProd.id} src={activeProd.image} alt={activeProd.name} />
              </div>

              <div className="sante-spotlight-body">
                <p className="sante-spotlight-sub">{activeProd.subtitle}</p>
                <p className="sante-spotlight-story">{activeProd.story}</p>

                <div className="sante-spotlight-tags">
                  {activeProd.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>

                <div className="sante-spotlight-actions">
                  <a
                    href={activeProd.shopUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="cta-luxury"
                  >
                    <span>Commander sur ophtalmic-sante.fr</span>
                    <span className="cta-arrow" aria-hidden="true">↗</span>
                  </a>
                  <a
                    href="https://epharma.ophtalmic.fr"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="news-action-ghost"
                  >
                    <span>E-PHARMA</span>
                    <span aria-hidden="true">↗</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── SECTION 4: BOTANICAL MANIFESTO & 6 SCIENTIFIC ENGAGEMENTS ── */}
      <section className="section-ivory sante-manifesto-band" data-header-theme="light">
        <div className="shell sante-manifesto-grid">
          <div className="sante-manifesto-photo">
            <img
              src="/images/sante/sante-botanical-editorial.webp"
              alt="Actifs naturels, oméga-3 végétal et goutte cristalline Ophtalmic Santé"
              loading="lazy"
            />
          </div>

          <div className="sante-manifesto-right">
            <div className="eyebrow eyebrow--light">
              <span className="eyebrow-rule" />
              03 · La science au service de vos yeux
            </div>
            <h2 className="cartier-serif-editorial sol-heading">
              Pureté botanique &amp; rigueur <em>clinique.</em>
            </h2>

            <div ref={pillarsRef} className="sante-m-grid">
              {SCIENCE_PILLARS.map((item) => (
                <div key={item.num} className="sante-m-card">
                  <span className="sante-m-num">{item.num}</span>
                  <h3>{item.title}</h3>
                  <p>{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── SECTION 5: WHITE BOUTIQUE & PRO PORTALS BAND ── */}
      <section className="section-white sol-pro-band" data-header-theme="light">
        <div className="shell faq-help-inner">
          <div>
            <div className="eyebrow eyebrow--light">
              <span className="eyebrow-rule" />
              Boutique officielle &amp; Pharmaciens · Service client 01 49 90 74 51
            </div>
            <h2 className="cartier-serif-editorial dynami-p-heading">
              Commander la gamme <em>Ophtalmic Santé.</em>
            </h2>
          </div>
          <div className="faq-help-actions">
            <a
              href="https://ophtalmic-sante.fr/"
              target="_blank"
              rel="noopener noreferrer"
              className="cta-luxury cta-luxury--dark"
            >
              <span>Boutique ophtalmic-sante.fr</span>
              <span className="cta-arrow" aria-hidden="true">↗</span>
            </a>
            <a
              href="https://epharma.ophtalmic.fr"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-lux btn-lux-ghost-dark"
            >
              E-PHARMA Pharmaciens ↗
            </a>
            <button
              type="button"
              className="btn-lux btn-lux-ghost-dark"
              onClick={() => onNavigateTo('/solutions-dentretien')}
            >
              Solutions d’entretien →
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
