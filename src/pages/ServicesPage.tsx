import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { getServicesData } from '../data/services';
import { useLocale } from '../i18n/LocaleContext';

gsap.registerPlugin(ScrollTrigger);

interface ServicesPageProps {
  onOpenOphtalbox: () => void;
  onNavigateTo: (selector: string) => void;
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

  float trailEnergy = 0.0;
  float mField = distCursor + (cloud - 0.5) * 0.28;
  trailEnergy = max(trailEnergy, (1.0 - smoothstep(0.02, 0.42, mField)) * (0.92 + speed * 0.24));

  for (int i = 0; i < 6; i++) {
    vec2 tPos = (uTrail[i] - 0.5) * vec2(aspect, 1.0);
    float fi = float(i + 1) / 6.0;
    float weight = 1.0 - fi * 0.65;
    float rad = mix(0.28, 0.13, fi);
    float f = length(p - tPos) + (cloud - 0.5) * 0.30;
    trailEnergy = max(trailEnergy, (1.0 - smoothstep(rad - 0.18, rad + 0.16, f)) * weight * 0.85);
  }

  float energy = trailEnergy * uHover * (0.58 + cloud * 0.55 + speed * 0.28);
  vec3 gradCol = opticalGradient(uv + (uMouse - 0.5) * 0.3 + q * 0.12, uTime, cloud);
  vec3 rgb = gradCol * energy * 0.72 + mix(vec3(1.0), gradCol, 0.35) * caustic * energy * 0.30;
  float alpha = clamp(energy * 0.65, 0.0, 0.72);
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

export function ServicesPage({ onOpenOphtalbox, onNavigateTo }: ServicesPageProps) {
  const { locale, isEn, t } = useLocale();
  const { metrics, orderToDeliverySteps, distributionExpertiseCards } = getServicesData(locale);
  const heroRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pageRef = useRef<HTMLDivElement>(null);

  // Interactive WebGL2 mouse cloud over Services Hero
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

  // Scroll parallax & subtle reveals
  useEffect(() => {
    const root = pageRef.current;
    if (!root) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      const heroImg = root.querySelector<HTMLElement>('.hist-hero-bg-img');
      if (heroImg && heroRef.current) {
        gsap.fromTo(
          heroImg,
          { scale: 1.05, yPercent: -2 },
          {
            scale: 1.15,
            yPercent: 7,
            ease: 'none',
            scrollTrigger: {
              trigger: heroRef.current,
              start: 'top top',
              end: 'bottom top',
              scrub: 0.7,
            },
          }
        );
      }

      gsap.utils.toArray<HTMLElement>('.srv-reveal').forEach((el) => {
        gsap.fromTo(
          el,
          { y: 26, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.85,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 90%',
              once: true,
            },
          }
        );
      });
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={pageRef} className="srv-page">
      {/* ── MONUMENTAL OPENING HERO ───────────────────────────────────────── */}
      <header ref={heroRef} className="section-dark hist-hero" data-header-theme="dark">
        <div className="hist-hero-media" aria-hidden="true">
          <img
            src="/images/master/services-hero.webp"
            alt={t(
              'Ophtalmic Services — Plate-forme de distribution multimarques',
              'Ophtalmic Services — Multi-brand distribution platform'
            )}
            className="hist-hero-bg-img srv-hero-bg-img"
            loading="eager"
            decoding="async"
          />
          <div className="srv-hero-scrim" />
          <canvas ref={canvasRef} className="hist-hero-canvas" />
        </div>

        <div className="shell hist-hero-content">
          <div className="hist-hero-bottom">
            <div className="hist-hero-titles">
              <p className="lens-hero-kicker">
                {t(
                  'Ophtalmic Services · Distribution multimarques',
                  'Ophtalmic Services · Multi-brand distribution'
                )}
              </p>
              <h1 className="display-hero hist-hero-h1">
                {isEn ? (
                  <>
                    BESPOKE
                    <br />
                    FLUIDITY.
                  </>
                ) : (
                  <>
                    LA FLUIDITÉ
                    <br />
                    SUR MESURE.
                  </>
                )}
              </h1>
              <p className="hist-hero-lead">
                {t(
                  'Ophtalmic Services s’est imposé comme la 1ʳᵉ plate-forme de distribution multimarques de lentilles de contact en France — au service de tous les opticiens.',
                  'Ophtalmic Services has established itself as France’s leading multi-brand contact lens distribution platform — serving every optician nationwide.'
                )}
              </p>
            </div>
          </div>
        </div>
      </header>

      {/* ── OFFICIAL STATEMENT & 6-CARD SYMMETRICAL METRICS BENTO ────────── */}
      <section
        className="section-ivory srv-intro-section"
        data-header-theme="light"
        aria-labelledby="srv-intro-heading"
      >
        <div className="shell">
          <div className="srv-intro-grid">
            <div>
              <p className="eyebrow eyebrow--light" style={{ marginBottom: '1.25rem' }}>
                <span className="eyebrow-rule" />
                {t(
                  'Distribution multimarques de lentilles & produits',
                  'Multi-brand lens & optical care distribution'
                )}
              </p>
              <h2 id="srv-intro-heading" className="srv-section-title">
                {isEn ? (
                  <>
                    Human support, <em>at every step.</em>
                  </>
                ) : (
                  <>
                    Un accompagnement humain, <em>à chaque étape.</em>
                  </>
                )}
              </h2>
            </div>

            <div className="srv-intro-copy">
              <p>
                {t(
                  'Ophtalmic Services s’est imposé comme la 1ʳᵉ plate-forme de distribution multimarques de lentilles de contact en France. Acteur historique, Ophtalmic Services a révolutionné les codes de ce marché en apportant de la fluidité dans la distribution des produits et des services à tous les opticiens français.',
                  'Ophtalmic Services has established itself as France’s #1 multi-brand contact lens distribution platform. A pioneering force in the industry, Ophtalmic Services has redefined market standards by bringing seamless fluidity to product and service distribution for all French opticians.'
                )}
              </p>
              <p>
                {t(
                  'De la distribution aux métiers de la vision, Ophtalmic Services renforce aujourd’hui son expertise auprès de ses clients et partenaires à travers un accompagnement renouvelé, du conseil et du service tout au long du process de distribution des produits.',
                  'From distribution to eyecare professions, Ophtalmic Services continues to deepen its expertise alongside its clients and partners through renewed support, tailored advice, and dedicated service throughout the entire distribution chain.'
                )}
              </p>
            </div>
          </div>

          {/* Symmetrical 6-tile Architectural Bento (2 rows of 3) */}
          <div className="srv-metrics-grid">
            {metrics.map((m, idx) => (
              <div
                key={idx}
                className={`hist-figure-card srv-metric-card ${idx === 0 ? 'hist-figure-card--featured' : ''}`}
              >
                <span className="hist-figure-val">{m.value}</span>
                <span className="hist-figure-label">{m.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── PILLAR 01: ORDER TO DELIVERY (DARK ARCHITECTURAL CHAPTER) ─────── */}
      <section
        className="section-dark srv-chapter-dark"
        data-header-theme="dark"
        aria-labelledby="srv-p1-heading"
      >
        <div className="shell srv-chapter-grid">
          <div className="srv-chapter-sticky-col">
            <div className="srv-chapter-sticky">
              <p className="eyebrow">
                <span className="eyebrow-rule" />
                {t(
                  '01 · Logistique & service client',
                  '01 · Logistics & client service'
                )}
              </p>
              <h2 id="srv-p1-heading" className="srv-chapter-title">
                {isEn ? (
                  <>
                    From order to delivery, <em>without compromise.</em>
                  </>
                ) : (
                  <>
                    De la commande à la livraison, <em>sans compromis.</em>
                  </>
                )}
              </h2>
              <p className="srv-chapter-lead">
                {t(
                  'Une chaîne logistique et relationnelle conçue pour répondre en temps réel aux exigences quotidiennes de votre magasin d’optique.',
                  'A logistics and client-service chain engineered to meet the daily demands of your optical practice in real time.'
                )}
              </p>

              <div className="srv-chapter-visual">
                <video
                  src="/videos/distri.mp4"
                  poster="/images/master/services-logistics.webp"
                  autoPlay
                  muted
                  loop
                  playsInline
                  preload="metadata"
                  aria-label={t(
                    'Chaîne automatisée de préparation et distribution Ophtalmic Services',
                    'Automated order fulfillment and distribution line at Ophtalmic Services'
                  )}
                />
              </div>
            </div>
          </div>

          <div className="srv-steps-col">
            {orderToDeliverySteps.map((step) => (
              <article key={step.index} className="srv-step-card srv-reveal">
                <div className="srv-step-top">
                  <h3 className="srv-step-title">{step.title}</h3>
                  <span className="srv-step-badge">{step.badge}</span>
                </div>
                <p className="srv-step-desc">{step.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ── PILLAR 02: DISTRIBUTION EXPERTISE & EDI (STUDIO WHITE CHAPTER) ── */}
      <section
        className="section-white srv-expertise-section"
        data-header-theme="light"
        aria-labelledby="srv-p2-heading"
      >
        <div className="shell">
          <div className="srv-expertise-head">
            <div>
              <p className="eyebrow eyebrow--light" style={{ marginBottom: '1.25rem' }}>
                <span className="eyebrow-rule" />
                {t(
                  '02 · Notre expertise de la distribution',
                  '02 · Our distribution expertise'
                )}
              </p>
              <h2 id="srv-p2-heading" className="srv-section-title">
                {isEn ? (
                  <>
                    Continuous, <em>personalized</em> assistance.
                  </>
                ) : (
                  <>
                    Une assistance permanente et <em>personnalisée.</em>
                  </>
                )}
              </h2>
            </div>

            <p className="srv-expertise-quote">
              {t(
                '« Le référencement d’Ophtalmic Services par la plupart des enseignes et centrales est une preuve de la confiance qu’elles nous témoignent. »',
                '“Ophtalmic Services’ listing by most major optical chains and buying groups stands as proof of the trust they place in us.”'
              )}
            </p>
          </div>

          <div className="srv-expertise-layout">
            <figure className="srv-expertise-visual srv-reveal">
              <img
                src="/images/master/services-expertise-optician.webp"
                alt={t(
                  'Accompagnement personnalisé des opticiens partenaires Ophtalmic Services',
                  'Personalized support for Ophtalmic Services partner opticians'
                )}
                loading="lazy"
                decoding="async"
              />
              <figcaption className="srv-expertise-visual-cap">
                <span>Ophtalmic Services</span>
                <strong>
                  {t(
                    '12 000 opticiens accompagnés en France',
                    '12,000 opticians supported across France'
                  )}
                </strong>
              </figcaption>
              <div className="srv-expertise-visual-cta">
                <button
                  type="button"
                  className="cta-luxury srv-expertise-partner-btn"
                  onClick={() => onNavigateTo('/opticiens-partenaires')}
                >
                  <span>
                    {t(
                      'Consulter les opticiens partenaires',
                      'Browse partner opticians'
                    )}
                  </span>
                  <span className="cta-arrow" aria-hidden="true">→</span>
                </button>
              </div>
            </figure>

            <div className="srv-expertise-grid">
              {distributionExpertiseCards.map((card) => (
                <article key={card.index} className="srv-exp-card srv-reveal">
                  <div className="srv-exp-top">
                    <span className="srv-exp-badge">{card.badge}</span>
                  </div>
                  <h3 className="srv-exp-title">{card.title}</h3>
                  <p className="srv-exp-desc">{card.description}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── DIGITAL PORTALS & PRO ECOSYSTEM BAND ──────────────────────────── */}
      <section
        data-header-theme="light"
        className="section-ivory lens-pro-band"
        aria-label={t(
          'Portails et outils professionnels Ophtalmic',
          'Ophtalmic professional portals and tools'
        )}
      >
        <div className="shell lens-pro-grid">
          <a
            href="https://www.ophtalmic-espace.fr/EspaceClient/"
            target="_blank"
            rel="noopener noreferrer"
            className="lens-pro-card"
          >
            <span className="eyebrow eyebrow--light">
              {t('01 · Commandes 24/7', '01 · 24/7 Ordering')}
            </span>
            <h3 className="lens-pro-title">E-SPACE Client</h3>
            <p className="lens-pro-desc">
              {t(
                'Passez vos commandes multimarques en temps réel, suivez vos expéditions et gérez vos retours et avoirs en ligne.',
                'Place multi-brand orders in real time, track shipments, and manage returns and credit notes online.'
              )}
            </p>
            <span className="lens-pro-cta">{t('Accéder au portail ↗', 'Access the portal ↗')}</span>
          </a>

          <a
            href="https://www.ophtalweb.fr"
            target="_blank"
            rel="noopener noreferrer"
            className="lens-pro-card"
          >
            <span className="eyebrow eyebrow--light">
              {t('02 · Adaptation & Essais', '02 · Fitting & Trials')}
            </span>
            <h3 className="lens-pro-title">OPHTALWEB</h3>
            <p className="lens-pro-desc">
              {t(
                'Outils d’aide à l’adaptation contactologique et commande de lentilles d’essai pour les professionnels de la vue.',
                'Contact lens fitting assistance tools and trial lens ordering for eyecare professionals.'
              )}
            </p>
            <span className="lens-pro-cta">{t('Ouvrir OPHTALWEB ↗', 'Open OPHTALWEB ↗')}</span>
          </a>

          <button
            type="button"
            className="lens-pro-card lens-pro-card--dark"
            onClick={onOpenOphtalbox}
          >
            <span className="eyebrow">{t('03 · Réassort connecté', '03 · Connected restocking')}</span>
            <h3 className="lens-pro-title">Ophtalbox</h3>
            <p className="lens-pro-desc">
              {t(
                'Découvrez notre solution connectée de gestion des lentilles d’essai avec réassort automatisé.',
                'Discover our connected trial contact lens management solution with automated restocking.'
              )}
            </p>
            <span className="lens-pro-cta">
              {t('Voir la démonstration →', 'Watch the demonstration →')}
            </span>
          </button>
        </div>

        <div className="shell srv-bottom-nav">
          <button
            type="button"
            className="link-editorial"
            onClick={() => onNavigateTo('/lentilles-de-contact')}
          >
            <span>{t('Explorer les Lentilles de contact', 'Explore Contact Lenses')}</span>
            <span className="arrow-icon" aria-hidden="true">→</span>
          </button>
          <button
            type="button"
            className="link-editorial"
            onClick={() => onNavigateTo('/verres-et-montures')}
          >
            <span>{t('Explorer les Verres & Montures', 'Explore Lenses & Frames')}</span>
            <span className="arrow-icon" aria-hidden="true">→</span>
          </button>
        </div>
      </section>
    </div>
  );
}
