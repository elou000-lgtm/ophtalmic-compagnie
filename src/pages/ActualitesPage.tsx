import { useEffect, useRef, useState } from 'react';
import { getArticles, type NewsArticle } from '../data/actualites';
import { useLocale } from '../i18n/LocaleContext';

interface ActualitesPageProps {
  onOpenArticle: (slug: string) => void;
}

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

// Signature WebGL2 Organic FBM Cloud Shader reacting to pointer hover & movement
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
  for (int i = 0; i < 5; i++) {
    v += a * noise(p);
    p = rot * p * 2.03 + vec2(11.3, 5.7);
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
  float speed = clamp(length(uVel) * 18.0, 0.0, 1.6);

  // Fluid vortex swirl & directional wake warping the cloud coordinates around the cursor
  float swirlInfluence = exp(-distCursor * distCursor * 3.6) * uHover;
  float swirlAngle = swirlInfluence * (0.78 + speed * 0.95);
  float cs = cos(swirlAngle);
  float sn = sin(swirlAngle);
  vec2 swirled = mat2(cs, -sn, sn, cs) * toCursor + mPos;
  vec2 pWarped = mix(p, swirled, 0.52) - uVel * swirlInfluence * 3.0;

  vec2 q = vec2(
    fbm(pWarped * 1.85 + vec2(uTime * 0.055, -uTime * 0.038)),
    fbm(pWarped * 1.85 + vec2(4.2 - uTime * 0.042, 1.9 + uTime * 0.048))
  );
  float cloud = fbm(pWarped * 2.15 + q * 1.65);
  float caustic = pow(
    clamp(1.0 - abs(fbm(pWarped * 3.8 + q * 2.0 - uTime * 0.065) * 2.0 - 1.0), 0.0, 1.0),
    2.9
  );

  float ambientDist = length((uv - vec2(0.84, 0.34)) * vec2(aspect * 0.7, 1.0));
  float ambient = (1.0 - smoothstep(0.15, 0.95, ambientDist + (cloud - 0.5) * 0.35)) * 0.24;

  float trailEnergy = 0.0;
  float mField = distCursor + (cloud - 0.5) * 0.35;
  trailEnergy = max(trailEnergy, (1.0 - smoothstep(0.03, 0.56, mField)) * (0.95 + speed * 0.25));

  for (int i = 0; i < 6; i++) {
    vec2 tPos = (uTrail[i] - 0.5) * vec2(aspect, 1.0);
    float fi = float(i + 1) / 6.0;
    float weight = 1.0 - fi * 0.64;
    float rad = mix(0.36, 0.18, fi);
    float f = length(p - tPos) + (cloud - 0.5) * 0.38;
    trailEnergy = max(trailEnergy, (1.0 - smoothstep(rad - 0.25, rad + 0.21, f)) * weight * 0.88);
  }

  // Soft optical bloom ring right around the active pointer
  float cursorRim = exp(-pow((distCursor - (0.17 + speed * 0.04)) * 9.0, 2.0)) * uHover * (0.18 + speed * 0.22);

  float energy = ambient + trailEnergy * uHover * (0.66 + cloud * 0.60 + speed * 0.30) + cursorRim;
  vec3 gradCol = opticalGradient(uv + (uMouse - 0.5) * 0.32 + q * 0.12, uTime * 1.1, cloud);
  vec3 rgb = gradCol * energy * 0.72 + mix(vec3(1.0), gradCol, 0.35) * caustic * energy * 0.30;
  float alpha = clamp(energy * 0.72, 0.0, 0.78);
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

export function ActualitesPage({ onOpenArticle }: ActualitesPageProps) {
  const { locale, isEn, t } = useLocale();
  const heroRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const archiveFloatRef = useRef<HTMLDivElement>(null);

  const [hoveredArchive, setHoveredArchive] = useState<NewsArticle | null>(null);

  const articles = getArticles(locale);
  const heroArticle = articles[0];
  const spotlightArticle = articles[1];
  const gridArticles = articles.slice(2);

  useEffect(() => {
    setHoveredArchive(null);
  }, [locale]);

  // Interactive WebGL2 FBM cloud shader in the Actualités Hero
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
    let targetX = 0.72;
    let targetY = 0.42;
    let curX = 0.72;
    let curY = 0.42;
    let velX = 0;
    let velY = 0;

    const trail = new Float32Array(12);
    for (let i = 0; i < 6; i++) {
      trail[i * 2] = 0.72;
      trail[i * 2 + 1] = 0.42;
    }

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

    const onLeave = () => {
      targetHover = 0;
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
    document.addEventListener('pointerleave', onLeave, { passive: true });

    return () => {
      disposed = true;
      io.disconnect();
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerleave', onLeave);
      gl.deleteProgram(prog);
    };
  }, []);

  const handleArchivePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = archiveFloatRef.current;
    if (!el) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    el.style.transform = `translate3d(${x + 28}px, ${y - 90}px, 0)`;
  };

  return (
    <div className="news-page">
      {/* ── CINEMATIC EDITORIAL HERO WITH INTERACTIVE WEBGL2 GRADIENT CLOUD ── */}
      <section
        ref={heroRef}
        data-header-theme="dark"
        className="section-dark news-hero"
        aria-labelledby="news-hero-heading"
      >
        <canvas ref={canvasRef} className="news-hero-canvas" aria-hidden="true" />

        <div className="shell news-hero-inner">
          <div className="news-hero-grid">
            <div>
              <h1 id="news-hero-heading" className="news-hero-title">
                {isEn ? (
                  <>
                    NEWS &amp;
                    <br />
                    <em>HIGHLIGHTS.</em>
                  </>
                ) : (
                  <>
                    ACTUALITÉS &amp;
                    <br />
                    <em>TEMPS FORTS.</em>
                  </>
                )}
              </h1>
            </div>

            <div className="news-hero-aside">
              <div className="news-hero-stat">
                <span className="news-hero-count">
                  {String(articles.length).padStart(2, '0')}
                </span>
                <span className="news-hero-count-label">
                  {t('Articles · Journal de la Maison', 'Articles · Maison Journal')}
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── FEATURED DUAL SHOWCASE (À LA UNE + SILMO D'OR 2026 VIDEO) ──────── */}
      <section className="section-ivory news-featured-section" aria-label={t('À la une', 'Featured')}>
        <div className="shell">
          <div className="news-featured-bento">
            {/* Feature 01 — Ophtalmic Eyewear */}
            <article
              className="news-feature-hero"
              onClick={() => onOpenArticle(heroArticle.slug)}
            >
              <div className="news-feature-media">
                <img
                  src={heroArticle.image}
                  alt={heroArticle.imageAlt}
                  style={{ objectPosition: heroArticle.imagePosition }}
                  loading="eager"
                  decoding="async"
                />
                <div className="news-feature-scrim" aria-hidden="true" />
              </div>

              <div className="news-feature-overlay">
                <div className="news-meta-line">
                  <span className="news-badge-pill">{t('À la une', 'Featured')}</span>
                  <span>{heroArticle.tag}</span>
                  <span aria-hidden="true">·</span>
                  <time dateTime={heroArticle.isoDate}>{heroArticle.date}</time>
                </div>
                <h2 className="news-feature-title">{heroArticle.title}</h2>
                <p className="news-feature-excerpt">{heroArticle.excerpt}</p>
                <div className="news-feature-actions">
                  <a
                    href={`/actualites/${heroArticle.slug}`}
                    className="news-action-primary"
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      onOpenArticle(heroArticle.slug);
                    }}
                  >
                    <span>{t('Lire l’article', 'Read article')}</span>
                    <span aria-hidden="true">→</span>
                  </a>
                </div>
              </div>
            </article>

            {/* Feature 02 — Ophtalmic Dynami OSM SILMO d'Or 2026 with Live 3D Headset Video */}
            <article
              className="news-feature-spotlight"
              onClick={() => onOpenArticle(spotlightArticle.slug)}
            >
              <div className="news-spotlight-video-wrap">
                {spotlightArticle.video ? (
                  <video
                    src={spotlightArticle.video}
                    poster={spotlightArticle.poster}
                    autoPlay
                    muted
                    loop
                    playsInline
                    className="news-spotlight-video"
                    aria-label={spotlightArticle.imageAlt}
                  />
                ) : (
                  <img src={spotlightArticle.image} alt={spotlightArticle.imageAlt} />
                )}
              </div>

              <div className="news-spotlight-body">
                <div className="news-meta-line news-meta-line--dark">
                  <span>{spotlightArticle.tag}</span>
                  <span aria-hidden="true">·</span>
                  <time dateTime={spotlightArticle.isoDate}>{spotlightArticle.date}</time>
                </div>
                <h2 className="news-spotlight-title">{spotlightArticle.title}</h2>
                <p className="news-spotlight-excerpt">{spotlightArticle.excerpt}</p>
                <div className="news-card-foot">
                  <span className="news-read-cue">{t('Lire l’article', 'Read article')}</span>
                  <span className="portal-arrow-pill" aria-hidden="true">→</span>
                </div>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* ── ASYMMETRIC EDITORIAL MAGAZINE GRID ─────────────────────────────── */}
      <section className="section-white news-grid-section" aria-label={t('Toutes les actualités', 'All news')}>
        <div className="shell">
          <div className="news-editorial-grid">
            {gridArticles.map((article, idx) => {
              const isLoneLast =
                gridArticles.length % 2 === 1 && idx === gridArticles.length - 1;
              const isWide = !isLoneLast && (idx % 4 === 0 || idx % 4 === 3);
              return (
                <article
                  key={article.id}
                  className={`news-card ${isLoneLast ? 'news-card--full' : isWide ? 'news-card--wide' : ''}`}
                  onClick={() => onOpenArticle(article.slug)}
                >
                  <div className="news-card-media">
                    <img
                      src={article.image}
                      alt={article.imageAlt}
                      style={
                        article.imagePosition
                          ? { objectPosition: article.imagePosition }
                          : undefined
                      }
                      loading="lazy"
                      decoding="async"
                    />
                  </div>

                  <div className="news-card-body">
                    <div className="news-meta-line news-meta-line--dark">
                      <span>{article.index}</span>
                      <span aria-hidden="true">·</span>
                      <span>{article.tag}</span>
                      <span aria-hidden="true">·</span>
                      <time dateTime={article.isoDate}>{article.date}</time>
                    </div>

                    <h3 className="news-card-title">{article.title}</h3>
                    <p className="news-card-excerpt">{article.excerpt}</p>

                    <div className="news-card-foot">
                      <span className="news-read-cue">{t('Lire l’article', 'Read article')}</span>
                      <span className="portal-arrow-pill" aria-hidden="true">→</span>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── INTERACTIVE CHRONOLOGICAL ARCHIVE INDEX WITH FLOATING PREVIEW ──── */}
      <section
        className="section-dark news-archive-section"
        aria-labelledby="news-archive-heading"
      >
        <div className="shell">
          <div className="news-archive-head">
            <p className="eyebrow">
              <span className="eyebrow-rule" />
              {t('Index chronologique · 2026', 'Chronological index · 2026')}
            </p>
            <h2 id="news-archive-heading" className="display-md">
              {t('Toutes les parutions en un regard.', 'All publications at a glance.')}
            </h2>
          </div>

          <div
            className={`news-archive-list ${hoveredArchive ? 'has-hover' : ''}`}
            onPointerMove={handleArchivePointerMove}
            onPointerLeave={() => setHoveredArchive(null)}
          >
            <div
              ref={archiveFloatRef}
              className={`news-archive-float ${hoveredArchive ? 'is-visible' : ''}`}
              aria-hidden="true"
            >
              {hoveredArchive && (
                <img
                  src={hoveredArchive.image}
                  alt=""
                  style={
                    hoveredArchive.imagePosition
                      ? { objectPosition: hoveredArchive.imagePosition }
                      : undefined
                  }
                />
              )}
            </div>

            {articles.map((article) => (
              <button
                key={article.id}
                type="button"
                className={`news-archive-row ${hoveredArchive?.id === article.id ? 'is-focused' : ''}`}
                onMouseEnter={() => setHoveredArchive(article)}
                onFocus={() => setHoveredArchive(article)}
                onClick={() => onOpenArticle(article.slug)}
              >
                <span className="news-archive-num">{article.index}</span>
                <span className="news-archive-date">{article.date}</span>
                <span className="news-archive-title">{article.title}</span>
                <span className="news-archive-tag">{article.tag}</span>
                <span className="news-archive-arrow" aria-hidden="true">→</span>
              </button>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
