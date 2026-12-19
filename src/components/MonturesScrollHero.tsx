import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useLocale } from '../i18n/LocaleContext';

gsap.registerPlugin(ScrollTrigger);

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

// 4-Act Scroll-Driven Montures / Ophtalmic Eyewear WebGL2 Engine:
// Act 1 (0.00 -> 0.42): 120-frame HD scroll-scrubbed couture eyewear sequence + caustics
// Act 2 (0.36 -> 0.66): Organic FBM bloom into monochrome eyewear studio portrait
// Act 3 (0.60 -> 0.80): Obsidian gallery + prismatic caustics behind Ophtalmic EYEWEAR emblem
// Act 4 (0.76 -> 1.00): Pure studio white #FFFFFF bloom handing off into collections
const FRAG_SRC = `#version 300 es
precision highp float;

in vec2 vUv;
out vec4 fragColor;

uniform sampler2D uTexSeq;
uniform sampler2D uTexEdit;
uniform sampler2D uTexPrism;

uniform vec2 uResolution;
uniform vec2 uSeqSize;
uniform vec2 uEditSize;
uniform vec2 uPrismSize;

uniform float uProgress;
uniform float uTime;
uniform vec2 uPointer;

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
    p = rot * p * 2.02 + vec2(12.4, 6.8);
    a *= 0.49;
  }
  return v;
}

float sstep(float a, float b, float x) {
  float t = clamp((x - a) / max(b - a, 0.0001), 0.0, 1.0);
  return t * t * (3.0 - 2.0 * t);
}

vec2 coverUv(vec2 uv, vec2 imgSize, vec2 viewSize, float zoom, vec2 offset) {
  float viewAspect = viewSize.x / max(viewSize.y, 1.0);
  float imgAspect  = imgSize.x / max(imgSize.y, 1.0);
  vec2 scale = vec2(1.0);
  if (viewAspect > imgAspect) {
    scale.y = imgAspect / viewAspect;
  } else {
    scale.x = viewAspect / imgAspect;
  }
  return (uv - 0.5) * scale / max(zoom, 0.001) + 0.5 + offset;
}

float liquidCaustic(vec2 p, float t) {
  float n1 = fbm(p * 2.5 + vec2(t * 0.11, -t * 0.07));
  float n2 = fbm(p * 3.6 - vec2(t * 0.08, t * 0.10) + n1 * 1.35);
  float ridge = 1.0 - abs(n2 * 2.0 - 1.0);
  return pow(clamp(ridge, 0.0, 1.0), 3.6);
}

vec3 opticalGrad(vec2 uv, float t, float n) {
  vec3 sapphire  = vec3(0.24, 0.58, 0.92);
  vec3 champagne = vec3(0.94, 0.77, 0.48);
  vec3 amethyst  = vec3(0.66, 0.36, 0.78);
  float k = fract(uv.x * 0.82 - uv.y * 0.44 + n * 0.65 + sin(t * 0.24) * 0.22);
  if (k < 0.3333) return mix(sapphire, champagne, smoothstep(0.0, 0.3333, k));
  if (k < 0.6666) return mix(champagne, amethyst, smoothstep(0.3333, 0.6666, k));
  return mix(amethyst, sapphire, smoothstep(0.6666, 1.0, k));
}

void main() {
  vec2 uv = vec2(vUv.x, 1.0 - vUv.y);
  float aspect = uResolution.x / max(uResolution.y, 1.0);
  vec2 p = (uv - 0.5) * vec2(aspect, 1.0);
  float dist = length(p);
  float prog = clamp(uProgress, 0.0, 1.0);

  vec3 obsidian = vec3(0.03137);
  vec3 pureWhite = vec3(1.0, 1.0, 1.0);

  vec2 parallax = uPointer * vec2(0.012, 0.009);
  float cloudN = fbm(p * 2.1 + vec2(uTime * 0.04, -uTime * 0.03));
  float cWave = liquidCaustic(p * 1.25, uTime);
  vec3 luxGrad = opticalGrad(uv, uTime, cloudN);

  // ── ACT 1: 120-FRAME SCROLL-SCRUBBED EYEWEAR SEQUENCE (0.00 -> 0.42) ───
  float z1 = mix(1.0, 1.06, sstep(0.0, 0.42, prog));
  vec2 uv1 = coverUv(uv, uSeqSize, uResolution, z1, parallax * 0.7);
  vec3 col1 = texture(uTexSeq, clamp(uv1, 0.001, 0.999)).rgb;
  // Subtle couture dark grade + lateral prismatic light
  col1 *= 0.86;
  float surround1 = smoothstep(0.24, 0.78, dist) * (1.0 - sstep(0.34, 0.46, prog));
  col1 += luxGrad * (cWave * 0.38 + cloudN * 0.10) * surround1;

  // ── ACT 2: EDITORIAL EYEWEAR STUDIO PORTRAIT (0.34 -> 0.64) ────────────
  float act2In = sstep(0.34, 0.48, prog);
  float edT = sstep(0.34, 0.66, prog);
  vec2 uv2 = coverUv(uv, uEditSize, uResolution, mix(1.02, 1.26, edT), parallax * 0.85);
  vec3 col2 = texture(uTexEdit, clamp(uv2, 0.001, 0.999)).rgb;
  col2 += luxGrad * (cWave * 0.28) * smoothstep(0.16, 0.68, dist);

  float mask12 = 1.0 - smoothstep(
    mix(-0.24, 1.38, act2In) - 0.26,
    mix(-0.24, 1.38, act2In) + 0.18,
    dist + (cloudN - 0.5) * 0.44
  );
  vec3 stage12 = mix(col1, col2, mask12 * sstep(0.33, 0.40, prog));

  float flare = pow(sin(sstep(0.56, 0.66, prog) * 3.14159265), 1.8) * 0.45;

  // ── ACT 3: OPHTALMIC EYEWEAR EMBLEM STAGE (0.60 -> 0.80) ───────────────
  float act3In = sstep(0.58, 0.66, prog);
  vec2 uv3 = coverUv(uv, uPrismSize, uResolution, mix(1.02, 1.14, sstep(0.58, 0.82, prog)), parallax);
  vec3 col3 = texture(uTexPrism, clamp(uv3, 0.001, 0.999)).rgb * 0.78;
  float darkEnv = 1.0 - sstep(0.76, 0.86, prog);
  col3 += (mix(vec3(1.0), luxGrad, 0.72) * cWave * 0.46 + luxGrad * cloudN * 0.16) * smoothstep(0.10, 0.72, dist) * darkEnv;

  vec3 darkStage = mix(stage12, col3, act3In);
  darkStage += mix(vec3(0.95, 0.96, 1.0), luxGrad, 0.35) * flare;

  // ── ACT 4: PURE STUDIO WHITE BLOOM (0.76 -> 1.00) ──────────────────────
  float bloomT = sstep(0.76, 0.88, prog);
  float cloudEdge = mix(-0.18, 1.48, pow(bloomT, 1.08));
  float whiteMask = 1.0 - smoothstep(
    cloudEdge - 0.24,
    cloudEdge + 0.16,
    dist + (cloudN - 0.5) * 0.46
  );
  whiteMask *= sstep(0.75, 0.79, prog);

  float bloomHalo = exp(-pow((dist + (cloudN - 0.5) * 0.46 - cloudEdge) * 6.0, 2.0)) * sin(bloomT * 3.14159) * 0.25;
  vec3 finalCol = mix(darkStage, pureWhite, whiteMask) + mix(vec3(1.0), luxGrad, 0.45) * bloomHalo;

  float darkVig = smoothstep(1.42, 0.54, dist);
  vec3 framed = mix(obsidian, finalCol, mix(0.78, 1.0, darkVig));
  finalCol = mix(framed, finalCol, whiteMask);

  fragColor = vec4(clamp(finalCol, 0.0, 1.0), 1.0);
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

function loadTexImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.decoding = 'async';
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = src;
  });
}

export function MonturesScrollHero() {
  const { t } = useLocale();
  const wrapRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const vigRef = useRef<HTMLDivElement>(null);

  const act1Ref = useRef<HTMLDivElement>(null);
  const act2Ref = useRef<HTMLDivElement>(null);
  const act3Ref = useRef<HTMLDivElement>(null);
  const reticleRef = useRef<HTMLDivElement>(null);
  const act4Ref = useRef<HTMLDivElement>(null);

  const [activeAct, setActiveAct] = useState(0);

  useEffect(() => {
    const wrap = wrapRef.current;
    const stage = stageRef.current;
    const canvas = canvasRef.current;
    if (!wrap || !stage || !canvas) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const gl = canvas.getContext('webgl2', {
      alpha: false,
      antialias: false,
      depth: false,
      stencil: false,
      powerPreference: 'high-performance',
    });

    let prog: WebGLProgram | null = null;
    let vao: WebGLVertexArrayObject | null = null;
    const textures: (WebGLTexture | null)[] = [null, null, null];
    const sizes: [number, number][] = [
      [1440, 810],
      [1920, 1080],
      [1920, 1080],
    ];
    let uniforms: Record<string, WebGLUniformLocation | null> = {};

    if (gl) {
      const vs = compileShader(gl, gl.VERTEX_SHADER, VERT_SRC);
      const fs = compileShader(gl, gl.FRAGMENT_SHADER, FRAG_SRC);
      if (vs && fs) {
        prog = gl.createProgram();
        if (prog) {
          gl.attachShader(prog, vs);
          gl.attachShader(prog, fs);
          gl.linkProgram(prog);
          if (gl.getProgramParameter(prog, gl.LINK_STATUS)) {
            vao = gl.createVertexArray();
            gl.useProgram(prog);
            uniforms = {
              uTexSeq: gl.getUniformLocation(prog, 'uTexSeq'),
              uTexEdit: gl.getUniformLocation(prog, 'uTexEdit'),
              uTexPrism: gl.getUniformLocation(prog, 'uTexPrism'),
              uResolution: gl.getUniformLocation(prog, 'uResolution'),
              uSeqSize: gl.getUniformLocation(prog, 'uSeqSize'),
              uEditSize: gl.getUniformLocation(prog, 'uEditSize'),
              uPrismSize: gl.getUniformLocation(prog, 'uPrismSize'),
              uProgress: gl.getUniformLocation(prog, 'uProgress'),
              uTime: gl.getUniformLocation(prog, 'uTime'),
              uPointer: gl.getUniformLocation(prog, 'uPointer'),
            };
          } else {
            prog = null;
          }
        }
      }
    }

    let disposed = false;
    let active = true;
    let rafId: number | null = null;
    let curP = 0;
    let targetP = 0;
    let curX = 0;
    let curY = 0;
    let targetX = 0;
    let targetY = 0;
    const t0 = performance.now();

    const uploadTex = (unit: number, img: HTMLImageElement) => {
      if (!gl || disposed) return;
      const tex = gl.createTexture();
      gl.activeTexture(gl.TEXTURE0 + unit);
      gl.bindTexture(gl.TEXTURE_2D, tex);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, img);
      textures[unit] = tex;
      sizes[unit] = [img.naturalWidth || 1920, img.naturalHeight || 1080];
    };

    void loadTexImage('/images/master/montures-hero-poster.jpg?v=2').then((img) => uploadTex(0, img));
    void loadTexImage('/images/master/montures-act2.webp').then((img) => uploadTex(1, img));
    void loadTexImage('/images/master/montures-act3.webp').then((img) => uploadTex(2, img));

    // Live looping HD video texture for Act 1 (montures-hero.mp4)
    const video = document.createElement('video');
    video.src = '/videos/montures-hero.mp4?v=2';
    video.muted = true;
    video.loop = true;
    video.playsInline = true;
    video.preload = 'auto';
    video.setAttribute('playsinline', '');
    video.setAttribute('muted', '');
    let videoTexReady = false;

    const uploadVideoFrame = () => {
      if (!gl || disposed || video.readyState < 2) return;
      if (!textures[0]) {
        const tex = gl.createTexture();
        gl.activeTexture(gl.TEXTURE0);
        gl.bindTexture(gl.TEXTURE_2D, tex);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
        textures[0] = tex;
      }
      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, textures[0]);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, video);
      if (video.videoWidth && video.videoHeight) {
        sizes[0] = [video.videoWidth, video.videoHeight];
      }
      videoTexReady = true;
    };

    video.addEventListener('canplay', () => {
      if (!disposed && active) {
        void video.play().catch(() => {});
      }
    });
    void video.play().catch(() => {});

    const resize = () => {
      const rect = stage.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const w = Math.max(1, Math.round(rect.width * dpr));
      const h = Math.max(1, Math.round(rect.height * dpr));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
      if (gl) gl.viewport(0, 0, w, h);
    };

    const render = () => {
      if (disposed || !active) {
        rafId = null;
        return;
      }
      curP += (targetP - curP) * 0.14;
      curX += (targetX - curX) * 0.08;
      curY += (targetY - curY) * 0.08;

      if (gl && prog && vao) {
        const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
        const cw = Math.max(1, Math.round((canvas.clientWidth || window.innerWidth) * dpr));
        const ch = Math.max(1, Math.round((canvas.clientHeight || window.innerHeight) * dpr));
        if (canvas.width !== cw || canvas.height !== ch) {
          canvas.width = cw;
          canvas.height = ch;
          gl.viewport(0, 0, cw, ch);
        }
        if (curP < 0.48 && video.readyState >= 2) {
          uploadVideoFrame();
        } else if (!videoTexReady && video.readyState >= 2) {
          uploadVideoFrame();
        }

        gl.useProgram(prog);
        gl.bindVertexArray(vao);
        for (let i = 0; i < 3; i++) {
          if (textures[i]) {
            gl.activeTexture(gl.TEXTURE0 + i);
            gl.bindTexture(gl.TEXTURE_2D, textures[i]);
          }
        }
        gl.uniform1i(uniforms.uTexSeq, 0);
        gl.uniform1i(uniforms.uTexEdit, 1);
        gl.uniform1i(uniforms.uTexPrism, 2);
        gl.uniform2f(uniforms.uResolution, canvas.width, canvas.height);
        gl.uniform2f(uniforms.uSeqSize, sizes[0][0], sizes[0][1]);
        gl.uniform2f(uniforms.uEditSize, sizes[1][0], sizes[1][1]);
        gl.uniform2f(uniforms.uPrismSize, sizes[2][0], sizes[2][1]);
        gl.uniform1f(uniforms.uProgress, curP);
        gl.uniform1f(uniforms.uTime, (performance.now() - t0) * 0.001);
        gl.uniform2f(uniforms.uPointer, curX, curY);
        gl.drawArrays(gl.TRIANGLES, 0, 3);
      }

      rafId = window.requestAnimationFrame(render);
    };

    const onMove = (e: PointerEvent) => {
      if (window.innerWidth <= 768) return;
      targetX = (e.clientX / window.innerWidth) * 2 - 1;
      targetY = (e.clientY / window.innerHeight) * 2 - 1;
    };

    resize();
    rafId = window.requestAnimationFrame(render);
    window.addEventListener('resize', resize);
    window.addEventListener('pointermove', onMove, { passive: true });

    gsap.set([act2Ref.current, act3Ref.current, reticleRef.current, act4Ref.current], {
      autoAlpha: 0,
    });
    gsap.set(act2Ref.current, { y: 26, filter: 'blur(10px)' });
    gsap.set(act3Ref.current, { y: 26, filter: 'blur(10px)' });
    gsap.set(reticleRef.current, { scale: 0.88, rotation: -18 });
    gsap.set(act4Ref.current, { y: 22, filter: 'blur(8px)' });

    let lastAct = 0;
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: wrap,
        start: 'top top',
        end: '+=310%',
        pin: stage,
        scrub: 0.65,
        anticipatePin: 1,
        onUpdate: (self) => {
          const p = self.progress;
          targetP = p;
          if (p < 0.99 && !active) {
            active = true;
            void video.play().catch(() => {});
            if (rafId === null) rafId = window.requestAnimationFrame(render);
          }
          if (wrapRef.current) {
            wrapRef.current.dataset.headerTheme = p >= 0.80 ? 'light' : 'dark';
          }
          const next = p < 0.34 ? 0 : p < 0.58 ? 1 : p < 0.78 ? 2 : 3;
          if (next !== lastAct) {
            lastAct = next;
            setActiveAct(next);
          }
        },
        onEnter: () => {
          active = true;
          void video.play().catch(() => {});
          if (rafId === null) rafId = window.requestAnimationFrame(render);
        },
        onLeave: () => {
          active = false;
          video.pause();
        },
        onEnterBack: () => {
          active = true;
          void video.play().catch(() => {});
          if (rafId === null) rafId = window.requestAnimationFrame(render);
        },
      },
    });

    // Act 1 exit
    tl.to(
      act1Ref.current,
      { autoAlpha: 0, y: -32, filter: 'blur(8px)', duration: 0.14, ease: 'power2.in' },
      0.16
    );

    // Act 2 — Couture Eyewear Statement
    tl.to(
      act2Ref.current,
      { autoAlpha: 1, y: 0, filter: 'blur(0px)', duration: 0.08, ease: 'power2.out' },
      0.38
    );
    tl.to(
      act2Ref.current,
      { autoAlpha: 0, y: -22, filter: 'blur(10px)', duration: 0.07, ease: 'power2.in' },
      0.53
    );

    // Act 3 — Ophtalmic EYEWEAR Emblem + Reticle
    tl.to(
      reticleRef.current,
      { autoAlpha: 1, scale: 1, rotation: 0, duration: 0.12, ease: 'power2.out' },
      0.60
    );
    tl.to(
      act3Ref.current,
      { autoAlpha: 1, y: 0, filter: 'blur(0px)', duration: 0.08, ease: 'power2.out' },
      0.61
    );
    tl.to(
      act3Ref.current,
      { autoAlpha: 0, y: -18, filter: 'blur(10px)', duration: 0.06, ease: 'power2.in' },
      0.73
    );
    tl.to(
      reticleRef.current,
      { autoAlpha: 0, scale: 1.08, rotation: 16, duration: 0.08, ease: 'power2.in' },
      0.74
    );

    tl.to(vigRef.current, { opacity: 0, duration: 0.10, ease: 'none' }, 0.76);

    // Act 4 — Pure White Reveal
    tl.to(
      act4Ref.current,
      { autoAlpha: 1, y: 0, filter: 'blur(0px)', duration: 0.09, ease: 'power2.out' },
      0.81
    );
    tl.to(
      act4Ref.current,
      { autoAlpha: 0, y: -26, filter: 'blur(6px)', duration: 0.07, ease: 'power2.in' },
      0.93
    );

    // Ensure fresh ScrollTrigger geometry & active render loop after SPA route transitions
    const refreshId = window.requestAnimationFrame(() => {
      if (disposed) return;
      resize();
      ScrollTrigger.refresh();
      if (window.scrollY < 100) {
        targetP = 0;
        curP = 0;
        active = true;
        void video.play().catch(() => {});
        if (rafId === null) rafId = window.requestAnimationFrame(render);
      }
    });

    return () => {
      disposed = true;
      active = false;
      window.cancelAnimationFrame(refreshId);
      video.pause();
      video.removeAttribute('src');
      video.load();
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onMove);
      tl.scrollTrigger?.kill();
      tl.kill();
      if (gl) {
        textures.forEach((t) => t && gl.deleteTexture(t));
        if (vao) gl.deleteVertexArray(vao);
        if (prog) gl.deleteProgram(prog);
        gl.getExtension('WEBGL_lose_context')?.loseContext();
      }
    };
  }, []);

  return (
    <section
      ref={wrapRef}
      data-header-theme="dark"
      data-header-hide="scroll-driven"
      className="hero-wrapper lens-scroll-hero"
      aria-labelledby="montures-hero-heading"
    >
      <div
        ref={stageRef}
        className="hero-stage lens-scroll-stage"
        style={{ backgroundImage: "url('/images/master/montures-hero-poster.jpg')" }}
      >
        <canvas ref={canvasRef} className="hero-canvas" aria-hidden="true" />
        <div ref={vigRef} className="hero-vignette" aria-hidden="true" />

        {/* ACT 1 — MONUMENTAL OPENING OVER 120-FRAME SCROLL-SCRUBBED EYEWEAR SEQUENCE */}
        <div
          ref={act1Ref}
          className={`hero-layer hero-layer--s1-classic ${activeAct === 0 ? 'is-interactive' : ''}`}
        >
          <div className="hero-scene1-pure">
            <p className="lens-hero-kicker">
              {t('Ophtalmic Eyewear · Montures', 'Ophtalmic Eyewear · Frames')}
            </p>
            <h1 id="montures-hero-heading" className="display-hero">
              {t(
                <>
                  <span style={{ marginRight: '0.08em' }}>L’</span>ALLURE
                  <br />
                  DU REGARD.
                </>,
                <>
                  THE ALLURE
                  <br />
                  OF THE GAZE.
                </>
              )}
            </h1>
          </div>
        </div>

        {/* ACT 2 — COUTURE EYEWEAR STATEMENT */}
        <div
          ref={act2Ref}
          className="hero-layer hero-layer--cartier-bottom"
          aria-hidden={activeAct !== 1}
        >
          <div className="cartier-hero-stack">
            <p className="cartier-serif-statement">
              {t('L’élégance pour chaque visage.', 'Elegance for every face.')}
            </p>
          </div>
        </div>

        {/* ACT 3 — OPHTALMIC EYEWEAR EMBLEM + RETICLE */}
        <div ref={reticleRef} className="lens-scroll-reticle" aria-hidden="true">
          <svg viewBox="0 0 600 600" fill="none">
            <circle cx="300" cy="300" r="228" stroke="rgba(255,255,255,0.22)" strokeWidth="1" />
            <circle
              cx="300"
              cy="300"
              r="268"
              stroke="rgba(255,255,255,0.12)"
              strokeWidth="1"
              strokeDasharray="4 8"
            />
            <line x1="300" y1="20" x2="300" y2="54" stroke="rgba(255,255,255,0.45)" strokeWidth="1" />
            <line x1="300" y1="546" x2="300" y2="580" stroke="rgba(255,255,255,0.45)" strokeWidth="1" />
            <line x1="20" y1="300" x2="54" y2="300" stroke="rgba(255,255,255,0.45)" strokeWidth="1" />
            <line x1="546" y1="300" x2="580" y2="300" stroke="rgba(255,255,255,0.45)" strokeWidth="1" />
          </svg>
        </div>

        <div
          ref={act3Ref}
          className="hero-layer hero-layer--center mnt-hero-center"
          aria-hidden={activeAct !== 2}
        >
          <div className="mnt-hero-emblem-stack">
            <img
              src="/images/master/ophtalmic-eyewear-logo.png"
              alt="Ophtalmic Eyewear"
              className="mnt-hero-logo"
            />
          </div>
        </div>

        {/* ACT 4 — PURE STUDIO WHITE REVEAL */}
        <div
          ref={act4Ref}
          className="hero-layer hero-layer--center hero-layer--ink mnt-hero-center"
          aria-hidden={activeAct !== 3}
        >
          <div className="mnt-hero-emblem-stack">
            <img
              src="/images/master/ophtalmic-eyewear-logo.png"
              alt="Ophtalmic Eyewear"
              className="mnt-hero-logo mnt-hero-logo--ink"
            />
            <p className="cartier-hero-title cartier-hero-title--ink">
              {t('TOUTES LES MONTURES, UN SEUL ESPACE', 'EVERY FRAME, ONE SINGLE SPACE')}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
