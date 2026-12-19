import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useLocale } from '../i18n/LocaleContext';

gsap.registerPlugin(ScrollTrigger);

const FRAME_COUNT = 120;
const frameUrl = (idx: number) =>
  `/images/sunglasses-seq/frame-${String(idx + 1).padStart(3, '0')}.webp?v=4k`;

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

// Transparent-alpha organic FBM watercolor ink-bloom curtain:
// 0.00 -> 0.28: Ivory #F7F7F5 overtaken by obsidian ink cloud + Sapphire/Champagne/Amethyst tendrils
// 0.20 -> 0.38: Obsidian mist organically parts from center (alpha -> 0) unveiling the scroll-driven video
const FRAG_SRC = `#version 300 es
precision highp float;

in vec2 vUv;
out vec4 fragColor;

uniform vec2 uResolution;
uniform float uProgress;
uniform float uTime;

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

float sstep(float a, float b, float x) {
  float t = clamp((x - a) / max(b - a, 0.0001), 0.0, 1.0);
  return t * t * (3.0 - 2.0 * t);
}

vec3 sumptuousEdgeGradient(vec2 uv, float t, float n) {
  vec3 sapphire  = vec3(0.24, 0.56, 0.90);
  vec3 champagne = vec3(0.94, 0.77, 0.48);
  vec3 amethyst  = vec3(0.66, 0.36, 0.78);
  float k = fract(uv.x * 0.85 - uv.y * 0.45 + n * 0.65 + sin(t * 0.25) * 0.25);
  if (k < 0.3333) return mix(sapphire, champagne, smoothstep(0.0, 0.3333, k));
  if (k < 0.6666) return mix(champagne, amethyst, smoothstep(0.3333, 0.6666, k));
  return mix(amethyst, sapphire, smoothstep(0.6666, 1.0, k));
}

void main() {
  vec2 uv = vec2(vUv.x, 1.0 - vUv.y);
  float aspect = uResolution.x / max(uResolution.y, 1.0);
  float prog = clamp(uProgress, 0.0, 1.0);

  vec3 ivory = vec3(0.9686, 0.9686, 0.9608);
  vec3 obsidian = vec3(0.03137);

  vec2 p = (uv - vec2(0.5, 0.58)) * vec2(aspect * 0.82, 1.0);
  vec2 q = vec2(
    fbm(p * 1.9 + vec2(uTime * 0.05, -uTime * 0.03)),
    fbm(p * 1.9 + vec2(4.2 - uTime * 0.04, 1.9 + uTime * 0.04))
  );
  float organicField = fbm(p * 2.2 + q * 1.45);

  // Phase 1 (0.00 -> 0.27): Organic obsidian ink bloom overtakes ivory paper
  float dist = length((uv - vec2(0.5, mix(1.08, 0.46, sstep(0.0, 0.27, prog)))) * vec2(aspect * 0.68, 1.05));
  float radius = mix(-0.18, 2.05, pow(sstep(0.0, 0.28, prog), 1.06));

  float fieldVal = dist + (organicField - 0.5) * 0.62;
  float inkMask = 1.0 - smoothstep(radius - 0.28, radius + 0.14, fieldVal);
  inkMask *= sstep(0.0, 0.04, prog);
  inkMask = max(inkMask, sstep(0.24, 0.30, prog));

  float paperMicro = (noise(uv * vec2(26.0 * aspect, 26.0)) - 0.5) * 0.012;
  vec3 ivoryCol = ivory + vec3(paperMicro) * (1.0 - inkMask);

  float edgeBand = exp(-pow((fieldVal - (radius - 0.05)) * 5.2, 2.0)) * sin(sstep(0.02, 0.29, prog) * 3.14159265);
  float causticRipple = pow(clamp(1.0 - abs(fbm(p * 3.6 + q * 1.8 - uTime * 0.06) * 2.0 - 1.0), 0.0, 1.0), 3.0);
  vec3 luxGlow = sumptuousEdgeGradient(uv, uTime, organicField);

  vec3 inkInterior = obsidian + luxGlow * causticRipple * 0.14 * (1.0 - sstep(0.24, 0.38, prog));
  vec3 col = mix(ivoryCol, inkInterior, inkMask);
  col += luxGlow * edgeBand * (0.20 + causticRipple * 0.28) * (1.0 - sstep(0.24, 0.30, prog));

  // Phase 2 (0.19 -> 0.38): Obsidian mist parts organically from center revealing the full-width video!
  float revealT = sstep(0.19, 0.38, prog);
  float cDist = length((uv - vec2(0.5, 0.46)) * vec2(aspect * 0.62, 1.0));
  float openRadius = mix(-0.22, 1.98, revealT);
  float openMask = 1.0 - smoothstep(openRadius - 0.36, openRadius + 0.16, cDist + (organicField - 0.5) * 0.52);
  float curtainAlpha = 1.0 - max(openMask * inkMask * sstep(0.19, 0.27, prog), sstep(0.33, 0.39, prog));

  float veilEdge = openMask * (1.0 - openMask) * 4.0 * inkMask * (1.0 - sstep(0.32, 0.39, prog));
  col += luxGlow * veilEdge * 0.15;

  fragColor = vec4(clamp(col, 0.0, 1.0), clamp(curtainAlpha, 0.0, 1.0));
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

interface ObsidianCloudTransitionProps {
  onNavigateTo?: (selector: string) => void;
}

export function ObsidianCloudTransition({ onNavigateTo }: ObsidianCloudTransitionProps) {
  const { t } = useLocale();
  const wrapRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const seqCanvasRef = useRef<HTMLCanvasElement>(null);
  const curtainCanvasRef = useRef<HTMLCanvasElement>(null);
  const captionBarRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    const wrap = wrapRef.current;
    const stage = stageRef.current;
    const seqCanvas = seqCanvasRef.current;
    const curtainCanvas = curtainCanvasRef.current;
    if (!wrap || !stage || !seqCanvas || !curtainCanvas) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    // ── 1) WebGL2 Organic Watercolor Ink-Bloom Curtain ──────────────────────
    const gl = curtainCanvas.getContext('webgl2', {
      alpha: true,
      premultipliedAlpha: false,
      antialias: false,
      depth: false,
      stencil: false,
      powerPreference: 'high-performance',
    });

    let glProg: WebGLProgram | null = null;
    let vao: WebGLVertexArrayObject | null = null;
    let uRes: WebGLUniformLocation | null = null;
    let uProg: WebGLUniformLocation | null = null;
    let uTime: WebGLUniformLocation | null = null;

    if (gl) {
      const vs = compileShader(gl, gl.VERTEX_SHADER, VERT_SRC);
      const fs = compileShader(gl, gl.FRAGMENT_SHADER, FRAG_SRC);
      if (vs && fs) {
        glProg = gl.createProgram();
        if (glProg) {
          gl.attachShader(glProg, vs);
          gl.attachShader(glProg, fs);
          gl.linkProgram(glProg);
          if (gl.getProgramParameter(glProg, gl.LINK_STATUS)) {
            vao = gl.createVertexArray();
            gl.useProgram(glProg);
            uRes = gl.getUniformLocation(glProg, 'uResolution');
            uProg = gl.getUniformLocation(glProg, 'uProgress');
            uTime = gl.getUniformLocation(glProg, 'uTime');
          } else {
            glProg = null;
          }
        }
      }
    }

    // ── 2) 60fps Apple-Grade Scroll-Scrubbed 2D Video Frame Sequence ────────
    const ctx = seqCanvas.getContext('2d', { alpha: false });
    const frames: (HTMLImageElement | null)[] = new Array(FRAME_COUNT).fill(null);
    const loaded: boolean[] = new Array(FRAME_COUNT).fill(false);
    let preloadStarted = false;
    let disposed = false;

    let currentP = 0;
    let targetP = 0;
    let currentFrame = 0;
    let targetFrame = 0;
    let lastDrawnFrame = -1;
    let active = false;
    let rafId: number | null = null;
    const t0 = performance.now();

    const findNearestLoaded = (idx: number): HTMLImageElement | null => {
      if (loaded[idx] && frames[idx]) return frames[idx];
      for (let d = 1; d < FRAME_COUNT; d++) {
        if (idx - d >= 0 && loaded[idx - d] && frames[idx - d]) return frames[idx - d];
        if (idx + d < FRAME_COUNT && loaded[idx + d] && frames[idx + d]) return frames[idx + d];
      }
      return null;
    };

    const drawCoverImage = (img: HTMLImageElement, alpha: number) => {
      if (!ctx) return;
      const cw = seqCanvas.width;
      const ch = seqCanvas.height;
      const iw = img.naturalWidth || 1280;
      const ih = img.naturalHeight || 720;
      const viewAspect = cw / Math.max(ch, 1);
      // Keep full sunglasses width comfortably inside narrow portrait phone screens
      const coverScale = Math.max(cw / iw, ch / ih);
      const scale = viewAspect < 0.72 ? coverScale * 0.82 : coverScale;
      const dw = iw * scale;
      const dh = ih * scale;
      const dx = (cw - dw) * 0.5;
      const dy = (ch - dh) * (viewAspect < 0.72 ? 0.44 : 0.5);
      ctx.globalAlpha = alpha;
      ctx.drawImage(img, dx, dy, dw, dh);
    };

    const renderSequence = (force = false) => {
      if (!ctx) return;
      if (!force && Math.abs(currentFrame - lastDrawnFrame) < 0.004) return;

      const fClamped = Math.max(0, Math.min(FRAME_COUNT - 1, currentFrame));
      const idxA = Math.floor(fClamped);
      const idxB = Math.min(FRAME_COUNT - 1, idxA + 1);
      const frac = fClamped - idxA;

      const imgA = findNearestLoaded(idxA);
      if (!imgA) return;

      ctx.globalAlpha = 1;
      ctx.fillStyle = '#080808';
      ctx.fillRect(0, 0, seqCanvas.width, seqCanvas.height);
      drawCoverImage(imgA, 1);

      // Sub-frame optical crossfade between adjacent frames for silky slow-scroll motion!
      if (frac > 0.015 && idxB !== idxA && loaded[idxB] && frames[idxB]) {
        drawCoverImage(frames[idxB]!, frac);
      }
      ctx.globalAlpha = 1;
      lastDrawnFrame = currentFrame;
    };

    const loadSingleFrame = (idx: number): Promise<void> =>
      new Promise((resolve) => {
        if (disposed || frames[idx]) {
          resolve();
          return;
        }
        const img = new Image();
        img.decoding = 'async';
        img.onload = () => {
          if (disposed) return resolve();
          loaded[idx] = true;
          if (idx === 0 || Math.abs(idx - currentFrame) < 6) {
            renderSequence(true);
          }
          resolve();
        };
        img.onerror = () => resolve();
        frames[idx] = img;
        img.src = frameUrl(idx);
      });

    // Progressive 2-pass preloader: keyframes first for instant full-timeline scrub, then fill all 120 frames!
    const startPreload = async () => {
      if (preloadStarted || disposed) return;
      preloadStarted = true;

      // Pass 1: Every 6th keyframe first (20 frames -> instant coverage across all 8 seconds)
      const pass1: number[] = [];
      const pass2: number[] = [];
      for (let i = 0; i < FRAME_COUNT; i++) {
        if (i % 6 === 0 || i === FRAME_COUNT - 1) pass1.push(i);
        else pass2.push(i);
      }

      const runQueue = async (indices: number[], concurrency: number) => {
        let cursor = 0;
        const workers = Array.from({ length: concurrency }, async () => {
          while (!disposed && cursor < indices.length) {
            const nextIdx = indices[cursor++];
            await loadSingleFrame(nextIdx);
          }
        });
        await Promise.all(workers);
      };

      await runQueue(pass1, 6);
      await runQueue(pass2, 8);
    };

    // Load opening frame immediately so poster is always crisp
    void loadSingleFrame(0);

    // Begin full sequence preload cleanly once user scrolls within 1600px of the section
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          void startPreload();
          io.disconnect();
        }
      },
      { rootMargin: '1600px 0px' }
    );
    io.observe(wrap);

    const renderCurtain = () => {
      if (gl && glProg && vao) {
        gl.useProgram(glProg);
        gl.bindVertexArray(vao);
        gl.clearColor(0, 0, 0, 0);
        gl.clear(gl.COLOR_BUFFER_BIT);
        gl.uniform2f(uRes, curtainCanvas.width, curtainCanvas.height);
        gl.uniform1f(uProg, currentP);
        gl.uniform1f(uTime, (performance.now() - t0) * 0.001);
        gl.drawArrays(gl.TRIANGLES, 0, 3);
      }
    };

    const resize = () => {
      const rect = stage.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const w = Math.max(1, Math.round(rect.width * dpr));
      const h = Math.max(1, Math.round(rect.height * dpr));
      if (curtainCanvas.width !== w || curtainCanvas.height !== h) {
        curtainCanvas.width = w;
        curtainCanvas.height = h;
      }
      if (seqCanvas.width !== w || seqCanvas.height !== h) {
        seqCanvas.width = w;
        seqCanvas.height = h;
      }
      if (gl) gl.viewport(0, 0, w, h);
      renderSequence(true);
      renderCurtain();
    };

    const tick = () => {
      if (disposed || !active) {
        rafId = null;
        return;
      }

      currentP += (targetP - currentP) * 0.18;
      if (Math.abs(targetP - currentP) < 0.0003) currentP = targetP;

      currentFrame += (targetFrame - currentFrame) * 0.22;
      if (Math.abs(targetFrame - currentFrame) < 0.005) currentFrame = targetFrame;

      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const cw = Math.max(1, Math.round((seqCanvas.clientWidth || window.innerWidth) * dpr));
      const ch = Math.max(1, Math.round((seqCanvas.clientHeight || window.innerHeight) * dpr));
      const resized = seqCanvas.width !== cw || seqCanvas.height !== ch;
      if (resized) {
        seqCanvas.width = cw;
        seqCanvas.height = ch;
        curtainCanvas.width = cw;
        curtainCanvas.height = ch;
        if (gl) gl.viewport(0, 0, cw, ch);
      }

      renderSequence(resized);

      // Only execute WebGL2 ink curtain shader while curtain is still visible (prog < 0.42)
      if (currentP < 0.42 || targetP < 0.42) {
        renderCurtain();
      } else if (gl) {
        gl.clearColor(0, 0, 0, 0);
        gl.clear(gl.COLOR_BUFFER_BIT);
      }

      const settled =
        Math.abs(targetP - currentP) < 0.0004 &&
        Math.abs(targetFrame - currentFrame) < 0.01 &&
        currentP >= 0.42;

      if (settled) {
        active = false;
        rafId = null;
        return;
      }

      rafId = window.requestAnimationFrame(tick);
    };

    const wake = () => {
      if (disposed) return;
      active = true;
      if (rafId === null) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    resize();
    window.addEventListener('resize', resize);

    // Subtle pointer parallax depth on desktop
    const onPointerMove = (e: PointerEvent) => {
      if (window.innerWidth <= 768) return;
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = (e.clientY / window.innerHeight) * 2 - 1;
      gsap.to(seqCanvas, {
        x: -nx * 8,
        y: -ny * 5,
        duration: 1.0,
        ease: 'power2.out',
        overwrite: 'auto',
      });
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });

    gsap.set(seqCanvas, { scale: 1.04 });
    gsap.set(captionBarRef.current, { opacity: 0, y: 20 });
    gsap.set(ctaRef.current, { opacity: 0, y: 14 });

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: wrap,
        start: 'top top',
        end: '+=280%',
        pin: stage,
        scrub: 0.55,
        anticipatePin: 1,
        onEnter: () => {
          void startPreload();
          wake();
        },
        onEnterBack: () => {
          void startPreload();
          wake();
        },
        onLeave: () => {
          targetP = 1;
          currentP = 1;
          targetFrame = FRAME_COUNT - 1;
          currentFrame = FRAME_COUNT - 1;
          renderSequence(true);
          if (gl) {
            gl.clearColor(0, 0, 0, 0);
            gl.clear(gl.COLOR_BUFFER_BIT);
          }
          active = false;
        },
        onLeaveBack: () => {
          targetP = 0;
          currentP = 0;
          targetFrame = 0;
          currentFrame = 0;
          renderSequence(true);
          renderCurtain();
          active = false;
        },
        onUpdate: (self) => {
          const p = self.progress;
          targetP = p;
          if (wrapRef.current) {
            wrapRef.current.dataset.headerTheme = p >= 0.14 ? 'dark' : 'light';
          }
          // Map scroll [0.22 .. 0.96] across ALL 120 frames of the sunglasses transformation!
          const seqT = Math.max(0, Math.min(1, (p - 0.22) / 0.74));
          targetFrame = seqT * (FRAME_COUNT - 1);
          wake();
        },
      },
    });

    tl.to(seqCanvas, { scale: 1.0, duration: 0.72, ease: 'power1.out' }, 0.22);
    tl.to(captionBarRef.current, { opacity: 1, y: 0, duration: 0.16, ease: 'power2.out' }, 0.34);
    tl.to(ctaRef.current, { opacity: 1, y: 0, duration: 0.16, ease: 'power2.out' }, 0.54);
    tl.to({}, { duration: 0.08 }, 0.92);

    return () => {
      disposed = true;
      io.disconnect();
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onPointerMove);
      tl.scrollTrigger?.kill();
      tl.kill();
      if (gl && glProg) gl.deleteProgram(glProg);
    };
  }, []);

  return (
    <div ref={wrapRef} data-header-theme="light" data-header-hide="scroll-driven" className="ink-portal-wrap">
      <div ref={stageRef} className="ink-portal-stage">
        {/* Full-Width 60fps Scroll-Driven Eyewear Sequence Canvas */}
        <div className="fashion-stage-viewport" aria-hidden="true">
          <canvas ref={seqCanvasRef} className="fashion-seq-canvas" />
          <img
            src="/images/sunglasses-seq/frame-024.webp"
            alt=""
            className="fashion-reduced-fallback"
            loading="lazy"
          />
          <div className="fashion-stage-vignette" />
        </div>

        {/* Seamless Organic FBM Watercolor Ink-Bloom Curtain on top */}
        <canvas ref={curtainCanvasRef} className="ink-portal-canvas" aria-hidden="true" />

        {/* Discreet Full-Width Cinema Signature Bar */}
        <div ref={captionBarRef} className="ink-cinema-bar">
          <div className="ink-cinema-left">
            <p className="ink-cinema-kicker">
              {t(
                'NOUVEAU CHEZ OPHTALMIC · OPHTALMIC EYEWEAR',
                'NEW AT OPHTALMIC · OPHTALMIC EYEWEAR'
              )}
            </p>
            <h2 id="savoir-heading" className="ink-cinema-title">
              {t(
                <>
                  Un <em>nouveau</em> chapitre pour la monture.
                </>,
                <>
                  A <em>new</em> chapter for eyewear.
                </>
              )}
            </h2>
          </div>

          <a
            ref={ctaRef}
            href="/montures"
            className="ink-cinema-cta"
            onClick={(e) => {
              if (!onNavigateTo) return;
              e.preventDefault();
              onNavigateTo('/montures');
            }}
          >
            <span>{t('Découvrir Ophtalmic Eyewear', 'Discover Ophtalmic Eyewear')}</span>
            <span aria-hidden="true">→</span>
          </a>
        </div>
      </div>
    </div>
  );
}
