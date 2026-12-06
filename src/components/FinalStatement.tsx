import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useLocale } from '../i18n/LocaleContext';

gsap.registerPlugin(ScrollTrigger);

interface FinalStatementProps {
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

// Interactive organic 5-octave domain-warped FBM cloud + 3-color optical gradient (Sapphire · Champagne · Amethyst)
const FRAG_SRC = `#version 300 es
precision highp float;

in vec2 vUv;
out vec4 fragColor;

uniform vec2 uResolution;
uniform float uTime;
uniform float uHover;
uniform vec2 uMouse;
uniform vec2 uTrail[6];
uniform float uSpeed;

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
  float k = fract(uv.x * 0.78 - uv.y * 0.42 + n * 0.68 + sin(t * 0.22) * 0.22);
  if (k < 0.3333) return mix(sapphire, champagne, smoothstep(0.0, 0.3333, k));
  if (k < 0.6666) return mix(champagne, amethyst, smoothstep(0.3333, 0.6666, k));
  return mix(amethyst, sapphire, smoothstep(0.6666, 1.0, k));
}

void main() {
  vec2 uv = vec2(vUv.x, 1.0 - vUv.y);
  float aspect = uResolution.x / max(uResolution.y, 1.0);
  vec2 p = (uv - 0.5) * vec2(aspect, 1.0);

  // Domain-warped organic cloud field (identical signature to Hero & ObsidianCloudTransition)
  vec2 q = vec2(
    fbm(p * 2.0 + vec2(uTime * 0.055, -uTime * 0.035)),
    fbm(p * 2.0 + vec2(4.2 - uTime * 0.04, 1.9 + uTime * 0.045))
  );
  float cloud = fbm(p * 2.35 + q * 1.55);
  float caustic = pow(
    clamp(1.0 - abs(fbm(p * 3.8 + q * 1.9 - uTime * 0.065) * 2.0 - 1.0), 0.0, 1.0),
    3.2
  );

  // Build organic cloud trail following the pointer + 6 lagged wake nodes
  float trailEnergy = 0.0;
  float edgeGlow = 0.0;

  vec2 mPos = (uMouse - 0.5) * vec2(aspect, 1.0);
  float mDist = length(p - mPos);
  float mRadius = 0.30 + min(uSpeed, 1.0) * 0.14;
  float mField = mDist + (cloud - 0.5) * 0.34;
  float mCloud = 1.0 - smoothstep(mRadius - 0.26, mRadius + 0.18, mField);
  trailEnergy = max(trailEnergy, mCloud);
  edgeGlow += exp(-pow((mField - (mRadius - 0.04)) * 6.0, 2.0)) * 0.55;

  for (int i = 0; i < 6; i++) {
    vec2 tPos = (uTrail[i] - 0.5) * vec2(aspect, 1.0);
    float fi = float(i + 1) / 6.0;
    float weight = (1.0 - fi * 0.72);
    float rad = mix(0.28, 0.14, fi) + min(uSpeed, 1.0) * 0.08;
    float d = length(p - tPos);
    float f = d + (cloud - 0.5) * 0.38;
    float cMask = (1.0 - smoothstep(rad - 0.22, rad + 0.18, f)) * weight;
    trailEnergy = max(trailEnergy, cMask * 0.92);
    edgeGlow += exp(-pow((f - (rad - 0.03)) * 5.8, 2.0)) * weight * 0.22;
  }

  // Soft wisps modulated by hover state
  float wisp = trailEnergy * uHover * (0.42 + cloud * 0.68);
  float rim = edgeGlow * uHover * (0.35 + caustic * 0.65);

  vec3 gradCol = opticalGradient(uv + (uMouse - 0.5) * 0.25, uTime, cloud);
  vec3 cloudRgb = gradCol * (wisp * 0.42 + rim * 0.34) + vec3(0.95, 0.94, 0.98) * caustic * wisp * 0.14;

  // Keep alpha purely additive / soft over #080808 so text stays razor-crisp
  float alpha = clamp(wisp * 0.52 + rim * 0.32, 0.0, 0.72);
  fragColor = vec4(cloudRgb, alpha);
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

export function FinalStatement({ onNavigateTo }: FinalStatementProps) {
  const { t } = useLocale();
  const sectionRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const heading = section.querySelector<HTMLElement>('#closing-heading');
      if (heading) {
        gsap.fromTo(
          heading,
          { scale: 0.93, opacity: 0.25, letterSpacing: '-0.01em' },
          {
            scale: 1,
            opacity: 1,
            letterSpacing: '-0.04em',
            ease: 'none',
            scrollTrigger: {
              trigger: section,
              start: 'top 92%',
              end: 'top 38%',
              scrub: 0.55,
            },
          }
        );
      }
    });

    return () => mm.revert();
  }, []);

  // Interactive WebGL2 FBM gradient cloud responding to hover & pointer movement
  useEffect(() => {
    const section = sectionRef.current;
    const canvas = canvasRef.current;
    if (!section || !canvas) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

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
    const uTrail = gl.getUniformLocation(prog, 'uTrail');
    const uSpeed = gl.getUniformLocation(prog, 'uSpeed');

    let disposed = false;
    let inView = false;
    let rafId: number | null = null;
    const t0 = performance.now();

    let targetHover = 0;
    let currentHover = 0;
    let targetX = 0.5;
    let targetY = 0.5;
    let curX = 0.5;
    let curY = 0.5;
    let curSpeed = 0;

    const trail = new Float32Array(12);
    for (let i = 0; i < 6; i++) {
      trail[i * 2] = 0.5;
      trail[i * 2 + 1] = 0.5;
    }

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
      if (disposed) return;

      const prevX = curX;
      const prevY = curY;
      curX += (targetX - curX) * 0.14;
      curY += (targetY - curY) * 0.14;

      const dx = curX - prevX;
      const dy = curY - prevY;
      const instantSpeed = Math.min(1.5, Math.hypot(dx, dy) * 28);
      curSpeed += (instantSpeed - curSpeed) * 0.1;

      currentHover += (targetHover - currentHover) * (targetHover > currentHover ? 0.09 : 0.05);
      if (currentHover < 0.002 && targetHover === 0) currentHover = 0;

      // Cascade trail nodes smoothly behind pointer
      let leadX = curX;
      let leadY = curY;
      for (let i = 0; i < 6; i++) {
        const tx = trail[i * 2];
        const ty = trail[i * 2 + 1];
        const follow = 0.18 - i * 0.015;
        const nx = tx + (leadX - tx) * follow;
        const ny = ty + (leadY - ty) * follow;
        trail[i * 2] = nx;
        trail[i * 2 + 1] = ny;
        leadX = nx;
        leadY = ny;
      }

      gl.useProgram(prog);
      gl.bindVertexArray(vao);
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);

      if (currentHover > 0.001) {
        gl.uniform2f(uRes, canvas.width, canvas.height);
        gl.uniform1f(uTime, (performance.now() - t0) * 0.001);
        gl.uniform1f(uHover, currentHover);
        gl.uniform2f(uMouse, curX, curY);
        gl.uniform2fv(uTrail, trail);
        gl.uniform1f(uSpeed, curSpeed);
        gl.drawArrays(gl.TRIANGLES, 0, 3);
      }

      // Sleep loop when section is out of view or hover has completely faded out
      if (!inView || (currentHover === 0 && targetHover === 0)) {
        rafId = null;
        return;
      }

      rafId = window.requestAnimationFrame(render);
    };

    const wake = () => {
      if (disposed || !inView) return;
      if (rafId === null) {
        rafId = window.requestAnimationFrame(render);
      }
    };

    const onPointerEnter = (e: PointerEvent) => {
      const rect = section.getBoundingClientRect();
      const nx = Math.max(0, Math.min(1, (e.clientX - rect.left) / Math.max(rect.width, 1)));
      const ny = Math.max(0, Math.min(1, (e.clientY - rect.top) / Math.max(rect.height, 1)));
      targetX = nx;
      targetY = ny;
      if (currentHover < 0.02) {
        curX = nx;
        curY = ny;
        for (let i = 0; i < 6; i++) {
          trail[i * 2] = nx;
          trail[i * 2 + 1] = ny;
        }
      }
      targetHover = 1;
      wake();
    };

    const onPointerMove = (e: PointerEvent) => {
      const rect = section.getBoundingClientRect();
      targetX = Math.max(0, Math.min(1, (e.clientX - rect.left) / Math.max(rect.width, 1)));
      targetY = Math.max(0, Math.min(1, (e.clientY - rect.top) / Math.max(rect.height, 1)));
      targetHover = 1;
      wake();
    };

    const onPointerLeave = () => {
      targetHover = 0;
      wake();
    };

    const io = new IntersectionObserver(
      (entries) => {
        inView = entries.some((e) => e.isIntersecting);
        if (inView && (targetHover > 0 || currentHover > 0)) {
          wake();
        }
      },
      { rootMargin: '200px 0px' }
    );
    io.observe(section);

    resize();
    window.addEventListener('resize', resize);
    section.addEventListener('pointerenter', onPointerEnter, { passive: true });
    section.addEventListener('pointermove', onPointerMove, { passive: true });
    section.addEventListener('pointerleave', onPointerLeave, { passive: true });

    return () => {
      disposed = true;
      io.disconnect();
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      section.removeEventListener('pointerenter', onPointerEnter);
      section.removeEventListener('pointermove', onPointerMove);
      section.removeEventListener('pointerleave', onPointerLeave);
      gl.deleteProgram(prog);
    };
  }, []);

  return (
    <section
      id="contact"
      ref={sectionRef}
      data-header-theme="dark"
      className="section-dark closing-section"
      aria-labelledby="closing-heading"
    >
      {/* Subtle Peripheral Ambient Aureoles */}
      <div className="closing-aureoles" aria-hidden="true">
        <span className="closing-aureole closing-aureole--sapphire" />
        <span className="closing-aureole closing-aureole--champagne" />
        <span className="closing-aureole closing-aureole--amethyst" />
      </div>

      {/* Interactive WebGL2 Organic Gradient Cloud following Hover & Mouse Movement */}
      <canvas ref={canvasRef} className="closing-cloud-canvas" aria-hidden="true" />

      <div className="shell closing-inner">
        <h2 id="closing-heading" className="display-xl">
          {t(
            'ENSEMBLE, DONNONS UNE NOUVELLE DIMENSION À LA VISION.',
            'TOGETHER, LET US GIVE VISION A NEW DIMENSION.'
          )}
        </h2>

        <div className="reveal-fade">
          <a
            href="/contact"
            className="cta-luxury"
            onClick={(e) => {
              e.preventDefault();
              onNavigateTo?.('/contact');
            }}
          >
            <span>{t('Contactez-nous', 'Contact us')}</span>
            <span className="cta-arrow" aria-hidden="true">→</span>
          </a>
        </div>
      </div>
    </section>
  );
}
