import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { getExpertiseAreas } from '../data/ophtalmic';
import { useLocale } from '../i18n/LocaleContext';

gsap.registerPlugin(ScrollTrigger);

interface ExpertiseSectionProps {
  onNavigateTo?: (selector: string) => void;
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
uniform float uOrbHover;
uniform vec2 uMouse;
uniform vec2 uVel;
uniform vec2 uTrail[6];
uniform vec3 uColA;
uniform vec3 uColB;
uniform vec3 uColC;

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
  float k = fract(uv.x * 0.72 - uv.y * 0.38 + n * 0.68 + sin(t * 0.22) * 0.18);
  if (k < 0.3333) return mix(uColA, uColB, smoothstep(0.0, 0.3333, k));
  if (k < 0.6666) return mix(uColB, uColC, smoothstep(0.3333, 0.6666, k));
  return mix(uColC, uColA, smoothstep(0.6666, 1.0, k));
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
  trailEnergy = max(trailEnergy, (1.0 - smoothstep(0.02, 0.40, mField)) * (0.92 + speed * 0.24));

  for (int i = 0; i < 6; i++) {
    vec2 tPos = (uTrail[i] - 0.5) * vec2(aspect, 1.0);
    float fi = float(i + 1) / 6.0;
    float weight = 1.0 - fi * 0.65;
    float rad = mix(0.28, 0.13, fi);
    float f = length(p - tPos) + (cloud - 0.5) * 0.30;
    trailEnergy = max(trailEnergy, (1.0 - smoothstep(rad - 0.18, rad + 0.16, f)) * weight * 0.85);
  }

  float cursorEnergy = trailEnergy * uHover * (0.56 + cloud * 0.52 + speed * 0.26);
  // Full-section lush cloud wash when hovering any medallion
  float fullCloud = (0.48 + cloud * 0.52 + caustic * 0.22) * uOrbHover;
  float energy = max(cursorEnergy * 0.52, fullCloud * 0.54);
  vec3 gradCol = opticalGradient(uv + (uMouse - 0.5) * 0.26 + q * 0.14, uTime, cloud);
  vec3 rgb = gradCol * (0.84 + caustic * 0.22);
  float alpha = clamp(energy, 0.0, 0.56);
  fragColor = vec4(rgb, alpha);
}
`;

const ORB_PALETTES: Array<[[number, number, number], [number, number, number], [number, number, number]]> = [
  // 01 Vision — Champagne doré · Ambre doux · Améthyste
  [
    [0.94, 0.73, 0.40],
    [0.88, 0.55, 0.52],
    [0.68, 0.42, 0.82],
  ],
  // 02 Contactologie — Saphir lumineux · Aqua cristallin · Perle azur
  [
    [0.20, 0.58, 0.94],
    [0.26, 0.80, 0.84],
    [0.54, 0.70, 0.96],
  ],
  // 03 Santé — Émeraude botanique · Sauge lumineuse · Champagne clair
  [
    [0.28, 0.76, 0.58],
    [0.58, 0.84, 0.68],
    [0.92, 0.77, 0.46],
  ],
  // 04 Instruments OIS — Indigo optique · Améthyste · Cobalt
  [
    [0.38, 0.42, 0.92],
    [0.68, 0.36, 0.86],
    [0.22, 0.58, 0.94],
  ],
];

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

export function ExpertiseSection({ onNavigateTo }: ExpertiseSectionProps) {
  const { locale, t } = useLocale();
  const expertiseAreas = getExpertiseAreas(locale);
  const sectionRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const orbHoverStateRef = useRef<{ active: boolean; idx: number }>({ active: false, idx: 0 });
  const [activeIdx, setActiveIdx] = useState(0);
  const activeArea = expertiseAreas[activeIdx] ?? expertiseAreas[0];

  // Interactive WebGL2 swirling FBM optical nebula cloud following cursor
  useEffect(() => {
    const section = sectionRef.current;
    const canvas = canvasRef.current;
    if (!section || !canvas) return;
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
    const uOrbHover = gl.getUniformLocation(prog, 'uOrbHover');
    const uMouse = gl.getUniformLocation(prog, 'uMouse');
    const uVel = gl.getUniformLocation(prog, 'uVel');
    const uTrail = gl.getUniformLocation(prog, 'uTrail');
    const uColA = gl.getUniformLocation(prog, 'uColA');
    const uColB = gl.getUniformLocation(prog, 'uColB');
    const uColC = gl.getUniformLocation(prog, 'uColC');

    let disposed = false;
    let inView = false;
    let rafId: number | null = null;
    const t0 = performance.now();
    let targetHover = 0;
    let currentHover = 0;
    let currentOrbHover = 0;
    const colA = [...ORB_PALETTES[0][0]];
    const colB = [...ORB_PALETTES[0][1]];
    const colC = [...ORB_PALETTES[0][2]];
    let targetX = 0.5;
    let targetY = 0.5;
    let curX = 0.5;
    let curY = 0.5;
    let velX = 0;
    let velY = 0;
    const trail = new Float32Array(12).fill(0.5);

    const resize = () => {
      const rect = section.getBoundingClientRect();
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
      const orbTarget = orbHoverStateRef.current.active ? 1 : 0;
      currentOrbHover += (orbTarget - currentOrbHover) * (orbTarget > currentOrbHover ? 0.075 : 0.045);
      const pal = ORB_PALETTES[orbHoverStateRef.current.idx % ORB_PALETTES.length];
      for (let c = 0; c < 3; c++) {
        colA[c] += (pal[0][c] - colA[c]) * 0.065;
        colB[c] += (pal[1][c] - colB[c]) * 0.065;
        colC[c] += (pal[2][c] - colC[c]) * 0.065;
      }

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
      gl.uniform1f(uOrbHover, currentOrbHover);
      gl.uniform2f(uMouse, curX, curY);
      gl.uniform2f(uVel, velX, velY);
      gl.uniform2fv(uTrail, trail);
      gl.uniform3f(uColA, colA[0], colA[1], colA[2]);
      gl.uniform3f(uColB, colB[0], colB[1], colB[2]);
      gl.uniform3f(uColC, colC[0], colC[1], colC[2]);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      rafId = window.requestAnimationFrame(render);
    };

    const wake = () => {
      if (!disposed && inView && rafId === null) {
        rafId = window.requestAnimationFrame(render);
      }
    };

    const onMove = (e: PointerEvent) => {
      const rect = section.getBoundingClientRect();
      const inside =
        e.clientX >= rect.left &&
        e.clientX <= rect.right &&
        e.clientY >= rect.top &&
        e.clientY <= rect.bottom;
      if (inside) {
        targetX = (e.clientX - rect.left) / Math.max(rect.width, 1);
        targetY = (e.clientY - rect.top) / Math.max(rect.height, 1);
        targetHover = 1;
        wake();
      } else {
        targetHover = 0;
      }
    };

    const io = new IntersectionObserver(
      (entries) => {
        inView = entries[0]?.isIntersecting ?? false;
        if (inView) {
          resize();
          wake();
        }
      },
      { rootMargin: '120px' }
    );
    io.observe(section);

    resize();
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

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const sunLayer = section.querySelector<HTMLElement>('.sunlit-shadow-overlay');
      if (sunLayer) {
        gsap.fromTo(
          sunLayer,
          { xPercent: -6, yPercent: -4 },
          {
            xPercent: 6,
            yPercent: 4,
            ease: 'none',
            scrollTrigger: {
              trigger: section,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.8,
            },
          }
        );
      }

      const specimens = section.querySelectorAll<HTMLElement>('.specimen-orb-btn');
      specimens.forEach((el, idx) => {
        const offset = (idx % 2 === 0 ? 1 : -1) * 34 + (idx - 1.5) * 12;
        gsap.fromTo(
          el,
          { y: offset, opacity: 0.25 },
          {
            y: 0,
            opacity: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: '.specimens-row',
              start: 'top 92%',
              end: 'top 42%',
              scrub: 0.65,
            },
          }
        );
      });
    });

    return () => mm.revert();
  }, []);

  const titleParts = activeArea.title.replace(/^Ophtalmic\s+/i, '');

  return (
    <section
      id="metiers"
      ref={sectionRef}
      data-header-theme="light"
      className="sunlit-gallery-section"
      aria-labelledby="expertise-heading"
    >
      {/* Sculptural Diagonal Sunlit Architectural Shadow Overlay */}
      <div className="sunlit-shadow-overlay" aria-hidden="true" />
      {/* Interactive WebGL2 Swirling Optical Cloud Canvas */}
      <canvas ref={canvasRef} className="sunlit-cloud-canvas" aria-hidden="true" />

      <div className="shell sunlit-gallery-inner">
        <div className="sunlit-header">
          <p className="eyebrow eyebrow--light">
            <span className="eyebrow-rule" />
            {t('Nos métiers · Quatre pôles d’expertise', 'Our disciplines · Four centres of expertise')}
            <span className="eyebrow-rule" />
          </p>
        </div>

        {/* 4 Sculptural Floating Optical Specimens aligned in Gallery Symmetry */}
        <div
          className="specimens-row"
          role="tablist"
          aria-label={t(
            'Sélectionner un pôle d’expertise Ophtalmic',
            'Select an Ophtalmic centre of expertise'
          )}
        >
          {expertiseAreas.map((area, idx) => {
            const isSelected = activeIdx === idx;
            const sizeClass =
              idx === 1 || idx === 2 ? 'specimen-orb--mid' : 'specimen-orb--edge';

            return (
              <a
                key={area.id}
                href={area.href}
                className={`specimen-orb-btn ${sizeClass} ${isSelected ? 'is-active' : ''}`}
                aria-label={t(`Découvrir ${area.title}`, `Discover ${area.title}`)}
                onMouseEnter={() => {
                  setActiveIdx(idx);
                  orbHoverStateRef.current = { active: true, idx };
                }}
                onMouseLeave={() => {
                  orbHoverStateRef.current.active = false;
                }}
                onFocus={() => {
                  setActiveIdx(idx);
                  orbHoverStateRef.current = { active: true, idx };
                }}
                onBlur={() => {
                  orbHoverStateRef.current.active = false;
                }}
                onClick={(e) => {
                  setActiveIdx(idx);
                  if (area.href.startsWith('/') && onNavigateTo) {
                    e.preventDefault();
                    onNavigateTo(area.href);
                  }
                }}
              >
                <span className="specimen-shadow" aria-hidden="true" />
                <span className="specimen-ring">
                  <img
                    src={area.specimenImage ?? area.image}
                    alt={area.imageAlt}
                    className="specimen-img"
                    style={
                      area.specimenPosition
                        ? { objectPosition: area.specimenPosition }
                        : undefined
                    }
                    loading="lazy"
                    decoding="async"
                  />
                  <span className="specimen-glint" aria-hidden="true" />
                </span>
                <span className="specimen-index">{area.index}</span>
                <span className="specimen-short-label">
                  {area.id === 'ois'
                    ? t('Instruments & unités d’examen', 'Instruments & examination units')
                    : area.title.replace('Ophtalmic ', '')}
                </span>
              </a>
            );
          })}
        </div>

        {/* Monumental Mixed-Serif Presentation Underneath */}
        <div className="sunlit-spotlight" aria-live="polite">
          <h2 id="expertise-heading" className="sunlit-mixed-title">
            <span className="sunlit-italic">Ophtalmic</span>
            {activeArea.id === 'vision' || activeArea.id === 'sante' ? <br /> : ' '}
            <span className="sunlit-caps">{titleParts}</span>
          </h2>

          <p className="sunlit-chapter-sub">{activeArea.subtitle.toUpperCase()}</p>

          <p className="sunlit-description">{activeArea.description}</p>

          <div className="sunlit-actions">
            {activeArea.href.startsWith('/') && onNavigateTo ? (
              <a
                href={activeArea.href}
                className="link-editorial"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigateTo(activeArea.href);
                }}
              >
                <span>{t(`Découvrir ${activeArea.title}`, `Discover ${activeArea.title}`)}</span>
                <span className="arrow-icon" aria-hidden="true">→</span>
              </a>
            ) : (
              <a
                href={activeArea.href}
                target="_blank"
                rel="noopener noreferrer"
                className="link-editorial"
              >
                <span>{t(`Découvrir ${activeArea.title}`, `Discover ${activeArea.title}`)}</span>
                <span className="arrow-icon" aria-hidden="true">↗</span>
              </a>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
