import { useEffect, useMemo, useRef, useState } from 'react';
import { FAQ_CATEGORIES, FAQ_ITEMS, type FaqCategory } from '../data/faq';
import { siteUrl } from '../data/ophtalmic';

interface FaqPageProps {
  onNavigateTo: (selector: string) => void;
}

const CATEGORY_META: Record<
  Exclude<FaqCategory, 'Toutes'>,
  { num: string; desc: string }
> = {
  'Verres & Solaire': {
    num: '01',
    desc: 'Verres progressifs, unifocaux, Freeform, solaires & Drivewear.',
  },
  'Lentilles & Vision': {
    num: '02',
    desc: 'Silicone-hydrogel, souples, rigides, myopie, astigmatisme & presbytie.',
  },
  'Port & Entretien': {
    num: '03',
    desc: 'Renouvellement, sport, baignade, maquillage & solutions d’entretien.',
  },
  'Santé Oculaire': {
    num: '04',
    desc: 'Vieillissement oculaire, prévention & compléments alimentaires.',
  },
};

const VERT_SRC = `#version 300 es
precision highp float;
const vec2 POS[3] = vec2[3](
  vec2(-1.0, -1.0),
  vec2( 3.0, -1.0),
  vec2(-1.0,  3.0)
);
out vec2 vUv;
void main() {
  vec2 p = POS[gl_VertexID];
  vUv = p * 0.5 + 0.5;
  gl_Position = vec4(p, 0.0, 1.0);
}
`;

const FRAG_SRC = `#version 300 es
precision highp float;

in vec2 vUv;
out vec4 fragColor;

uniform vec2 uResolution;
uniform float uTime;
uniform float uHover;
uniform vec2 uMouse;
uniform vec2 uVel;
uniform vec2 uTrail[6];

float hash(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(hash(i + vec2(0.0, 0.0)), hash(i + vec2(1.0, 0.0)), u.x),
    mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
    u.y
  );
}

float fbm(vec2 p) {
  float v = 0.0;
  float a = 0.52;
  mat2 rot = mat2(0.80, -0.60, 0.60, 0.80);
  for (int i = 0; i < 4; i++) {
    v += a * noise(p);
    p = rot * p * 2.02 + vec2(11.3, 5.7);
    a *= 0.49;
  }
  return v;
}

vec3 opticalGradient(vec2 uv, float t, float n) {
  vec3 sapphire  = vec3(0.24, 0.56, 0.90);
  vec3 champagne = vec3(0.94, 0.77, 0.48);
  vec3 amethyst  = vec3(0.66, 0.36, 0.78);
  float k = fract(uv.x * 0.75 - uv.y * 0.4 + n * 0.65 + sin(t * 0.2) * 0.2);
  if (k < 0.3333) return mix(sapphire, champagne, smoothstep(0.0, 0.3333, k));
  if (k < 0.6666) return mix(champagne, amethyst, smoothstep(0.3333, 0.6666, k));
  return mix(amethyst, sapphire, smoothstep(0.6666, 1.0, k));
}

void main() {
  vec2 uv = vec2(vUv.x, 1.0 - vUv.y);
  float aspect = uResolution.x / max(uResolution.y, 1.0);
  vec2 p = (uv - 0.5) * vec2(aspect, 1.0);

  vec2 mPos = (uMouse - 0.5) * vec2(aspect, 1.0);
  vec2 toCursor = p - mPos;
  float distCursor = length(toCursor);
  float speed = clamp(length(uVel) * 18.0, 0.0, 1.5);

  float swirlInfluence = exp(-distCursor * distCursor * 5.2) * uHover;
  float swirlAngle = swirlInfluence * (0.72 + speed * 0.85);
  float cs = cos(swirlAngle);
  float sn = sin(swirlAngle);
  vec2 swirled = mat2(cs, -sn, sn, cs) * toCursor + mPos;
  vec2 pWarped = mix(p, swirled, 0.50) - uVel * swirlInfluence * 2.5;

  vec2 q = vec2(
    fbm(pWarped * 1.85 + vec2(uTime * 0.05, -uTime * 0.035)),
    fbm(pWarped * 1.85 + vec2(4.2 - uTime * 0.04, 1.9 + uTime * 0.045))
  );
  float cloud = fbm(pWarped * 2.1 + q * 1.5);
  float caustic = pow(
    clamp(1.0 - abs(fbm(pWarped * 3.6 + q * 1.9 - uTime * 0.06) * 2.0 - 1.0), 0.0, 1.0),
    2.9
  );

  float ambientDist = length((uv - vec2(0.84, 0.34)) * vec2(aspect * 0.7, 1.0));
  float ambient = (1.0 - smoothstep(0.15, 0.95, ambientDist + (cloud - 0.5) * 0.35)) * 0.24;

  float trailEnergy = 0.0;
  float mField = distCursor + (cloud - 0.5) * 0.30;
  trailEnergy = max(trailEnergy, (1.0 - smoothstep(0.02, 0.45, mField)) * (0.92 + speed * 0.24));

  for (int i = 0; i < 6; i++) {
    vec2 tPos = (uTrail[i] - 0.5) * vec2(aspect, 1.0);
    float fi = float(i + 1) / 6.0;
    float weight = 1.0 - fi * 0.65;
    float rad = mix(0.28, 0.13, fi);
    float f = length(p - tPos) + (cloud - 0.5) * 0.32;
    trailEnergy = max(trailEnergy, (1.0 - smoothstep(rad - 0.18, rad + 0.16, f)) * weight * 0.85);
  }

  float energy = ambient + trailEnergy * uHover * (0.58 + cloud * 0.55 + speed * 0.28);
  vec3 gradCol = opticalGradient(uv + (uMouse - 0.5) * 0.3 + q * 0.12, uTime, cloud);
  vec3 rgb = gradCol * energy * 0.72 + mix(vec3(1.0), gradCol, 0.35) * caustic * energy * 0.30;
  float alpha = clamp(energy * 0.70, 0.0, 0.76);
  fragColor = vec4(clamp(rgb, 0.0, 1.0), alpha);
}
`;

function compileShader(gl: WebGL2RenderingContext, type: number, src: string): WebGLShader | null {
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

export function FaqPage({ onNavigateTo }: FaqPageProps) {
  const heroRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const [category, setCategory] = useState<FaqCategory>('Toutes');
  const [openId, setOpenId] = useState<string>('');

  const counts = useMemo(() => {
    const map: Record<FaqCategory, number> = {
      Toutes: FAQ_ITEMS.length,
      'Verres & Solaire': 0,
      'Lentilles & Vision': 0,
      'Port & Entretien': 0,
      'Santé Oculaire': 0,
    };
    FAQ_ITEMS.forEach((f) => {
      map[f.category] += 1;
    });
    return map;
  }, []);

  const filtered = useMemo(() => {
    if (category === 'Toutes') return FAQ_ITEMS;
    return FAQ_ITEMS.filter((item) => item.category === category);
  }, [category]);

  // Interactive WebGL2 mouse cloud over FAQ Hero
  useEffect(() => {
    const hero = heroRef.current;
    const canvas = canvasRef.current;
    if (!hero || !canvas) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const gl = canvas.getContext('webgl2', {
      alpha: true,
      premultipliedAlpha: false,
      antialias: false,
      depth: false,
      stencil: false,
      powerPreference: 'high-performance',
    });
    if (!gl) return;

    const vs = compileShader(gl, gl.VERTEX_SHADER, VERT_SRC);
    const fs = compileShader(gl, gl.FRAGMENT_SHADER, FRAG_SRC);
    if (!vs || !fs) return;
    const prog = gl.createProgram();
    if (!prog) return;
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
      gl.deleteProgram(prog);
      return;
    }

    const vao = gl.createVertexArray();
    gl.useProgram(prog);
    const uRes = gl.getUniformLocation(prog, 'uResolution');
    const uTime = gl.getUniformLocation(prog, 'uTime');
    const uHover = gl.getUniformLocation(prog, 'uHover');
    const uMouse = gl.getUniformLocation(prog, 'uMouse');
    const uVel = gl.getUniformLocation(prog, 'uVel');
    const uTrail = gl.getUniformLocation(prog, 'uTrail');

    let disposed = false;
    let inView = true;
    let rafId: number | null = null;
    const t0 = performance.now();
    let targetHover = 0;
    let currentHover = 0;
    let targetX = 0.5;
    let targetY = 0.5;
    let curX = 0.5;
    let curY = 0.5;
    let velX = 0;
    let velY = 0;
    const trail = new Float32Array(12).fill(0.5);

    const resize = () => {
      const rect = hero.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const w = Math.max(1, Math.round(rect.width * dpr));
      const h = Math.max(1, Math.round(rect.height * dpr));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
      gl.viewport(0, 0, w, h);
    };

    const render = () => {
      if (disposed || !inView) {
        rafId = null;
        return;
      }
      const prevX = curX;
      const prevY = curY;
      curX += (targetX - curX) * 0.22;
      curY += (targetY - curY) * 0.22;
      velX = velX * 0.84 + (curX - prevX) * 0.65;
      velY = velY * 0.84 + (curY - prevY) * 0.65;
      currentHover += (targetHover - currentHover) * (targetHover > currentHover ? 0.16 : 0.045);

      let lx = curX;
      let ly = curY;
      for (let i = 0; i < 6; i++) {
        const follow = 0.22 - i * 0.02;
        trail[i * 2] += (lx - trail[i * 2]) * follow;
        trail[i * 2 + 1] += (ly - trail[i * 2 + 1]) * follow;
        lx = trail[i * 2];
        ly = trail[i * 2 + 1];
      }

      gl.useProgram(prog);
      gl.bindVertexArray(vao);
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.uniform2f(uRes, canvas.width, canvas.height);
      gl.uniform1f(uTime, (performance.now() - t0) * 0.001);
      gl.uniform1f(uHover, currentHover);
      gl.uniform2f(uMouse, curX, curY);
      gl.uniform2f(uVel, velX, velY);
      gl.uniform2fv(uTrail, trail);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      rafId = window.requestAnimationFrame(render);
    };

    const wake = () => {
      if (!disposed && inView && rafId === null) {
        rafId = window.requestAnimationFrame(render);
      }
    };

    const onMove = (e: PointerEvent) => {
      const rect = hero.getBoundingClientRect();
      const inside =
        e.clientX >= rect.left &&
        e.clientX <= rect.right &&
        e.clientY >= rect.top &&
        e.clientY <= rect.bottom;
      if (!inside) {
        targetHover = 0;
        return;
      }
      targetX = Math.max(0, Math.min(1, (e.clientX - rect.left) / Math.max(rect.width, 1)));
      targetY = Math.max(0, Math.min(1, (e.clientY - rect.top) / Math.max(rect.height, 1)));
      targetHover = 1;
      wake();
    };

    const io = new IntersectionObserver(
      (entries) => {
        inView = entries.some((e) => e.isIntersecting);
        if (inView) wake();
      },
      { rootMargin: '150px 0px' }
    );
    io.observe(hero);

    resize();
    wake();
    window.addEventListener('resize', resize);
    window.addEventListener('pointermove', onMove, { passive: true });

    return () => {
      disposed = true;
      io.disconnect();
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onMove);
      gl.deleteProgram(prog);
    };
  }, []);

  return (
    <div className="faq-page">
      {/* ── DARK SEARCHABLE HERO WITH INTERACTIVE WEBGL2 CLOUD ────────────── */}
      <header ref={heroRef} className="section-dark faq-hero" data-header-theme="dark">
        <canvas ref={canvasRef} className="faq-hero-canvas" aria-hidden="true" />

        <div className="shell faq-hero-inner">
          <p className="lens-hero-kicker">Ophtalmic Compagnie · Centre d’aide</p>
          <h1 className="display-hero faq-hero-title">QUESTIONS FRÉQUENTES.</h1>
          <p className="faq-hero-sub">
            Verres ophtalmiques, lentilles de contact, entretien et santé visuelle : trouvez une
            réponse claire par thématique.
          </p>
        </div>
      </header>

      {/* ── INTERACTIVE 4-TOPIC CARDS BAND ────────────────────────────────── */}
      <section className="section-ivory faq-topics-section" data-header-theme="light">
        <div className="shell">
          <div className="faq-topics-grid" role="tablist" aria-label="Filtrer par thématique">
            {(FAQ_CATEGORIES.filter((c) => c !== 'Toutes') as Exclude<FaqCategory, 'Toutes'>[]).map(
              (cat) => {
                const isActive = category === cat;
                const meta = CATEGORY_META[cat];
                return (
                  <button
                    key={cat}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    className={`faq-topic-card ${isActive ? 'is-active' : ''}`}
                    onClick={() => {
                      setCategory(isActive ? 'Toutes' : cat);
                      setOpenId('');
                    }}
                  >
                    <div className="faq-topic-top">
                      <span className="faq-topic-num">{meta.num}</span>
                      <span className="faq-topic-count">{counts[cat]} questions</span>
                    </div>
                    <h2 className="faq-topic-title">{cat}</h2>
                    <p className="faq-topic-desc">{meta.desc}</p>
                  </button>
                );
              }
            )}
          </div>
        </div>
      </section>

      {/* ── SEARCHABLE ACCORDION Q&A LIST (CLOSED BY DEFAULT) ────────────── */}
      <section className="section-white faq-list-section" data-header-theme="light">
        <div className="shell faq-list-shell">
          <div className="faq-list-bar">
            <div className="faq-list-status">
              <span className="eyebrow eyebrow--light">
                <span className="eyebrow-rule" />
                {category === 'Toutes' ? 'Toutes les thématiques' : category}
              </span>
              <span className="faq-result-count">
                {filtered.length} réponse{filtered.length > 1 ? 's' : ''}
              </span>
            </div>

            {category !== 'Toutes' && (
              <button
                type="button"
                className="faq-reset-btn"
                onClick={() => {
                  setCategory('Toutes');
                  setOpenId('');
                }}
              >
                Voir toutes les thématiques ×
              </button>
            )}
          </div>

          {filtered.length === 0 ? (
            <div className="faq-empty">
              <p>Aucune question dans cette thématique.</p>
              <button
                type="button"
                className="dynami-primary-cta"
                onClick={() => setCategory('Toutes')}
              >
                Voir toutes les questions
              </button>
            </div>
          ) : (
            <div className="faq-accordion-list">
              {filtered.map((item, idx) => {
                const isOpen = openId === item.id;
                return (
                  <article key={item.id} className={`faq-item ${isOpen ? 'is-open' : ''}`}>
                    <button
                      type="button"
                      className="faq-item-trigger"
                      aria-expanded={isOpen}
                      onClick={() => setOpenId(isOpen ? '' : item.id)}
                    >
                      <span className="faq-item-num">{String(idx + 1).padStart(2, '0')}</span>
                      <div className="faq-item-head">
                        <span className="faq-item-cat">{item.category}</span>
                        <h3 className="faq-item-q">{item.question}</h3>
                      </div>
                      <span className="faq-item-icon" aria-hidden="true">
                        {isOpen ? '−' : '+'}
                      </span>
                    </button>

                    {isOpen && (
                      <div className="faq-item-answer">
                        {item.answers.map((p, pIdx) => (
                          <p key={pIdx}>{p}</p>
                        ))}
                      </div>
                    )}
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* ── BOTTOM GUIDANCE BAND ──────────────────────────────────────────── */}
      <section className="section-dark faq-help-band" data-header-theme="dark">
        <div className="shell faq-help-inner">
          <div>
            <p className="eyebrow" style={{ marginBottom: '1rem' }}>
              <span className="eyebrow-rule" />
              Besoin d’aller plus loin ?
            </p>
            <h2 className="srv-chapter-title">
              Nos équipes et nos gammes <em>à votre écoute.</em>
            </h2>
          </div>

          <div className="faq-help-actions">
            <a
              href={siteUrl('/compagnie/Contactez-nous/')}
              target="_blank"
              rel="noopener noreferrer"
              className="cta-luxury"
            >
              <span>Nous contacter</span>
              <span className="cta-arrow" aria-hidden="true">↗</span>
            </a>
            <button
              type="button"
              className="news-action-ghost"
              onClick={() => onNavigateTo('/lentilles-de-contact')}
            >
              <span>Lentilles de contact</span>
              <span aria-hidden="true">→</span>
            </button>
            <button
              type="button"
              className="news-action-ghost"
              onClick={() => onNavigateTo('/verres-et-montures')}
            >
              <span>Verres ophtalmiques</span>
              <span aria-hidden="true">→</span>
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
