import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { getRecrutementData } from '../data/recrutement';
import { useLocale } from '../i18n/LocaleContext';

gsap.registerPlugin(ScrollTrigger);

interface RecrutementPageProps {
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

export function RecrutementPage({ onNavigateTo }: RecrutementPageProps) {
  const { locale, t } = useLocale();
  const { culturePillars, jobOffers } = getRecrutementData(locale);

  const heroRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [openJobId, setOpenJobId] = useState<string>('');

  // Interactive WebGL2 mouse cloud over Recrutement Hero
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
    <div className="rec-page">
      {/* ── MONUMENTAL OPENING HERO ───────────────────────────────────────── */}
      <header ref={heroRef} className="section-dark hist-hero" data-header-theme="dark">
        <div className="hist-hero-media" aria-hidden="true">
          <img
            src="/images/master/recrutement-hero.webp"
            alt={t(
              'Échange collaboratif au sein des équipes Ophtalmic Compagnie',
              'Collaborative exchange among Ophtalmic Compagnie teams'
            )}
            className="hist-hero-bg-img"
            style={{ objectPosition: 'center 22%' }}
            loading="eager"
            decoding="async"
          />
          <div className="hist-hero-scrim" />
          <canvas ref={canvasRef} className="hist-hero-canvas" />
        </div>

        <div className="shell hist-hero-content">
          <div className="hist-hero-bottom">
            <div className="hist-hero-titles">
              <p className="lens-hero-kicker">
                {t('La Compagnie · Recrutement', 'The Company · Careers')}
              </p>
              <h1 className="display-hero hist-hero-h1">
                {t('REJOINDRE', 'JOIN')}
                <br />
                {t('L’EXCELLENCE.', 'EXCELLENCE.')}
              </h1>
              <p className="hist-hero-lead">
                {t(
                  'Vous souhaitez intégrer notre équipe ? Acteur central du secteur de l’optique depuis 40 ans, Ophtalmic Compagnie s’est construite autour de valeurs humaines fortes.',
                  'Looking to join our team? A central force in the optical industry for 40 years, Ophtalmic Compagnie has been built around strong human values.'
                )}
              </p>
            </div>
          </div>
        </div>
      </header>

      {/* ── EMPLOYER SPIRIT & 4 CULTURE PILLARS ───────────────────────────── */}
      <section
        className="section-ivory rec-culture-section"
        data-header-theme="light"
        aria-labelledby="rec-culture-heading"
      >
        <div className="shell">
          <div className="srv-intro-grid">
            <div>
              <p className="eyebrow eyebrow--light" style={{ marginBottom: '1.25rem' }}>
                <span className="eyebrow-rule" />
                {t('Notre état d’esprit', 'Our mindset')}
              </p>
              <h2 id="rec-culture-heading" className="srv-section-title">
                {t('Venir au bureau ', 'Coming to work ')}
                <em>{t('avec le sourire.', 'with a smile.')}</em>
              </h2>
            </div>

            <div className="srv-intro-copy">
              <p>
                {t(
                  'Notre leitmotiv est simple : que vous veniez au bureau avec le sourire. Nous attachons autant d’importance aux compétences professionnelles qu’aux qualités humaines et à l’envie de contribuer à un environnement de travail convivial et collaboratif.',
                  'Our guiding principle is simple: that you come to work with a smile. We place as much importance on human qualities and the desire to foster a warm, collaborative workplace as we do on professional expertise.'
                )}
              </p>
              <p>
                {t(
                  'Vous êtes intéressé(e) par le dynamisme de notre entreprise et de son secteur ? Découvrez nos postes ouverts ou adressez-nous votre candidature spontanée.',
                  'Inspired by the energy of our company and the optical industry? Explore our current openings or send us a speculative application.'
                )}
              </p>
            </div>
          </div>

          <div className="rec-culture-grid">
            {culturePillars.map((pillar, i) => (
              <div
                key={pillar.index}
                className={`hist-figure-card ${i === 0 ? 'hist-figure-card--featured' : ''}`}
              >
                <span className="hist-figure-idx">{pillar.index}</span>
                <span className="hist-figure-val">{pillar.value}</span>
                <div>
                  <h3 className="rec-pillar-title">{pillar.title}</h3>
                  <p className="hist-figure-label">{pillar.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── OFFICIAL OPEN POSITIONS (INTERACTIVE ACCORDION CARDS) ─────────── */}
      <section
        id="offres"
        className="section-white rec-offers-section"
        data-header-theme="light"
        aria-labelledby="rec-offers-heading"
      >
        <div className="shell">
          <div className="rec-offers-head">
            <div>
              <p className="eyebrow eyebrow--light" style={{ marginBottom: '1rem' }}>
                <span className="eyebrow-rule" />
                {t('Opportunités actuelles', 'Current opportunities')}
              </p>
              <h2 id="rec-offers-heading" className="srv-section-title">
                {t('Nos offres ', 'Open ')}
                <em>{t('d’emploi.', 'positions.')}</em>
              </h2>
            </div>

            <span className="rec-offers-count">
              {String(jobOffers.length).padStart(2, '0')}{' '}
              {t(
                jobOffers.length > 1 ? 'postes à pourvoir' : 'poste à pourvoir',
                jobOffers.length === 1 ? 'open position' : 'open positions'
              )}
            </span>
          </div>

          <div className="rec-jobs-list">
            {jobOffers.map((job) => {
              const isOpen = openJobId === job.id;
              return (
                <article key={job.id} className={`rec-job-card ${isOpen ? 'is-open' : ''}`}>
                  <button
                    type="button"
                    className="rec-job-trigger"
                    aria-expanded={isOpen}
                    onClick={() => setOpenJobId(isOpen ? '' : job.id)}
                  >
                    <div className="rec-job-trigger-left">
                      <span className="rec-job-num">{job.index}</span>
                      <div>
                        <div className="rec-job-badges">
                          <span>{job.contract}</span>
                          <span>{job.location}</span>
                          {job.updated && <span>{job.updated}</span>}
                        </div>
                        <h3 className="rec-job-title">{job.title}</h3>
                      </div>
                    </div>

                    <span className="rec-job-toggle" aria-hidden="true">
                      {isOpen ? '−' : '+'}
                    </span>
                  </button>

                  {isOpen && (
                    <div className="rec-job-body">
                      <p className="rec-job-intro">{job.intro}</p>

                      <div className="rec-job-sections-grid">
                        {job.sections.map((sec, sIdx) => (
                          <div key={sIdx} className="rec-job-block">
                            <h4>{sec.heading}</h4>
                            <ul>
                              {sec.items.map((item, iIdx) => (
                                <li key={iIdx}>{item}</li>
                              ))}
                            </ul>
                          </div>
                        ))}
                      </div>

                      <div className="rec-job-footer">
                        <p className="rec-job-note">{job.applyNote}</p>
                        <a
                          href={`mailto:${job.email}?subject=${encodeURIComponent(job.emailSubject)}`}
                          className="dynami-primary-cta"
                        >
                          <span>
                            {t('Postuler', 'Apply')} ({job.email})
                          </span>
                          <span aria-hidden="true">↗</span>
                        </a>
                      </div>
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── CANDIDATURE SPONTANÉE (DARK ARCHITECTURAL BAND) ───────────────── */}
      <section
        className="section-dark rec-spontaneous-section"
        data-header-theme="dark"
        aria-labelledby="rec-spontaneous-heading"
      >
        <div className="shell rec-spontaneous-grid">
          <div className="rec-spontaneous-copy">
            <p className="eyebrow">
              <span className="eyebrow-rule" />
              {t('Candidature spontanée', 'Speculative application')}
            </p>
            <h2 id="rec-spontaneous-heading" className="srv-chapter-title">
              {t('Vous ne trouvez pas encore ', 'Haven’t found ')}
              <em>{t('votre poste idéal ?', 'your ideal role yet?')}</em>
            </h2>
            <p className="srv-chapter-lead">
              {t(
                'N’hésitez pas à nous faire parvenir votre CV ainsi qu’une lettre de motivation avec en objet : ',
                'Feel free to send your CV and cover letter with the subject line: '
              )}
              <strong>
                {t('« Poste recherché / Nom Prénom »', '“Desired Position / Full Name”')}
              </strong>
              {t(
                ' à notre Direction des Ressources Humaines.',
                ' to our Human Resources Department.'
              )}
            </p>

            <div className="rec-spontaneous-actions">
              <a
                href={`mailto:drh@ophtalmic.fr?subject=${encodeURIComponent(
                  t('Poste recherché / Nom Prénom', 'Desired Position / Full Name')
                )}`}
                className="cta-luxury"
              >
                <span>{t('Écrire à drh@ophtalmic.fr', 'Email drh@ophtalmic.fr')}</span>
                <span className="cta-arrow" aria-hidden="true">↗</span>
              </a>

              <button
                type="button"
                className="news-action-ghost"
                onClick={() => onNavigateTo('/historique')}
              >
                <span>
                  {t('Découvrir nos 40 ans d’histoire', 'Discover our 40-year heritage')}
                </span>
                <span aria-hidden="true">→</span>
              </button>
            </div>
          </div>

          <div className="rec-contact-cards">
            <a
              href={`mailto:drh@ophtalmic.fr?subject=${encodeURIComponent(
                t('Poste recherché / Nom Prénom', 'Desired Position / Full Name')
              )}`}
              className="rec-contact-card"
            >
              <span className="rec-contact-kicker">
                {t('Candidature spontanée', 'Speculative application')}
              </span>
              <span className="rec-contact-email">drh@ophtalmic.fr</span>
              <span className="rec-contact-hint">
                {t(
                  'Objet : « Poste recherché / Nom Prénom »',
                  'Subject: “Desired Position / Full Name”'
                )}
              </span>
            </a>

            <a href="mailto:cv@ophtalmic.fr" className="rec-contact-card">
              <span className="rec-contact-kicker">
                {t('Réponse à une offre publiée', 'Applying to an open role')}
              </span>
              <span className="rec-contact-email">cv@ophtalmic.fr</span>
              <span className="rec-contact-hint">
                {t(
                  'CV + lettre de motivation avec référence du poste',
                  'CV + cover letter quoting the position title'
                )}
              </span>
            </a>

            <div className="rec-contact-card rec-contact-card--static">
              <span className="rec-contact-kicker">
                {t('Siège & Laboratoire', 'Headquarters & Laboratory')}
              </span>
              <span className="rec-contact-email">Villepinte · Paris Nord 2</span>
              <span className="rec-contact-hint">33 Rue des Vanesses · 95940 Roissy CDG Cedex</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
