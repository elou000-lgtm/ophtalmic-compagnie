import { useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { getHistoriqueData } from '../data/historique';
import { useLocale } from '../i18n/LocaleContext';

gsap.registerPlugin(ScrollTrigger);

interface HistoriquePageProps {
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

// Interactive fluid Sapphire / Champagne / Amethyst optical wake over the 40 ans Hero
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

export function HistoriquePage({ onNavigateTo }: HistoriquePageProps) {
  const { locale, t } = useLocale();
  const { figures, eras } = getHistoriqueData(locale);

  const heroRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const voyageWrapRef = useRef<HTMLElement>(null);
  const voyageStageRef = useRef<HTMLDivElement>(null);
  const celebrationCanvasRef = useRef<HTMLCanvasElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const voyageTriggerRef = useRef<ScrollTrigger | null>(null);

  // Flatten all 29 milestones with their era metadata for the continuous horizontal time voyage
  const allMilestones = useMemo(
    () =>
      eras.flatMap((era, eraIdx) =>
        era.milestones.map((ms) => ({
          ...ms,
          eraIdx,
          eraId: era.id,
          eraIndex: era.index,
          eraPeriod: era.period,
          eraTitle: era.title,
          eraImage: era.image,
        }))
      ),
    [eras]
  );

  // First milestone index for each era (for clickable era jump buttons)
  const eraStartIndices = useMemo(() => {
    const map: Record<string, number> = {};
    allMilestones.forEach((m, i) => {
      if (map[m.eraId] === undefined) map[m.eraId] = i;
    });
    return map;
  }, [allMilestones]);

  const [activeIdx, setActiveIdx] = useState(0);
  const [voyageProgress, setVoyageProgress] = useState(0);
  const [expandedYear, setExpandedYear] = useState<string | null>(null);

  const activeItem = allMilestones[activeIdx] ?? allMilestones[0];
  const isFortyYears = activeIdx === allMilestones.length - 1;

  // 40th Anniversary (2026) luxury celebration canvas: champagne-gold ribbons, optical starbursts & embers
  useEffect(() => {
    if (!isFortyYears) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const canvas = celebrationCanvasRef.current;
    const stage = voyageStageRef.current;
    if (!canvas || !stage) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let width = stage.clientWidth;
    let height = stage.clientHeight;

    const resize = () => {
      width = stage.clientWidth;
      height = stage.clientHeight;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    type ParticleKind = 'ribbon' | 'spark' | 'ember';
    interface CelebrationParticle {
      kind: ParticleKind;
      x: number;
      y: number;
      vx: number;
      vy: number;
      size: number;
      aspect: number;
      rot: number;
      vRot: number;
      tilt: number;
      vTilt: number;
      color: string;
      alpha: number;
      life: number;
      maxLife: number;
      drag: number;
      gravity: number;
    }

    const palette = [
      '#F4D08A', // Champagne gold
      '#E2B35B', // Warm 18k gold
      '#F9F5EC', // Pearl ivory
      '#58A8F8', // Ophtalmic sapphire
      '#C58BF0', // Optical amethyst
      '#FFE7B5', // Light gold glint
    ];

    const particles: CelebrationParticle[] = [];

    const spawnRibbonFountain = (originX: number, originY: number, dirX: number, count: number) => {
      for (let i = 0; i < count; i++) {
        const angle = -Math.PI * 0.5 + dirX * (0.18 + Math.random() * 0.58) + (Math.random() - 0.5) * 0.24;
        const speed = 7.5 + Math.random() * 9.5;
        particles.push({
          kind: 'ribbon',
          x: originX + (Math.random() - 0.5) * 24,
          y: originY + (Math.random() - 0.5) * 18,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          size: 5 + Math.random() * 6.5,
          aspect: 0.36 + Math.random() * 0.34,
          rot: Math.random() * Math.PI * 2,
          vRot: (Math.random() - 0.5) * 0.14,
          tilt: Math.random() * Math.PI * 2,
          vTilt: 0.08 + Math.random() * 0.14,
          color: palette[Math.floor(Math.random() * palette.length)],
          alpha: 1,
          life: 0,
          maxLife: 135 + Math.random() * 90,
          drag: 0.982,
          gravity: 0.135,
        });
      }
    };

    const spawnStarburst = (cx: number, cy: number, count: number, ringColor?: string) => {
      for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.14;
        const speed = 2.4 + Math.random() * 5.2;
        particles.push({
          kind: 'spark',
          x: cx,
          y: cy,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          size: 1.8 + Math.random() * 2.4,
          aspect: 1,
          rot: angle,
          vRot: 0,
          tilt: Math.random() * Math.PI * 2,
          vTilt: 0.18,
          color: ringColor ?? palette[Math.floor(Math.random() * palette.length)],
          alpha: 1,
          life: 0,
          maxLife: 65 + Math.random() * 45,
          drag: 0.962,
          gravity: 0.045,
        });
      }
      // Floating champagne embers left in the wake
      for (let i = 0; i < 16; i++) {
        particles.push({
          kind: 'ember',
          x: cx + (Math.random() - 0.5) * 90,
          y: cy + (Math.random() - 0.5) * 60,
          vx: (Math.random() - 0.5) * 0.9,
          vy: -0.35 - Math.random() * 0.7,
          size: 1.2 + Math.random() * 2.2,
          aspect: 1,
          rot: 0,
          vRot: 0,
          tilt: Math.random() * Math.PI * 2,
          vTilt: 0.08 + Math.random() * 0.08,
          color: '#F6D799',
          alpha: 0.9,
          life: 0,
          maxLife: 110 + Math.random() * 80,
          drag: 0.992,
          gravity: -0.004,
        });
      }
    };

    // Wave 1 (immediate): Dual luxury fountain bursts framing the 2026 card
    spawnRibbonFountain(width * 0.22, height * 0.74, 0.55, 36);
    spawnRibbonFountain(width * 0.78, height * 0.74, -0.55, 36);

    const timers: number[] = [];
    // Wave 2: Elevated champagne & sapphire starbursts
    timers.push(
      window.setTimeout(() => {
        spawnStarburst(width * 0.28, height * 0.28, 34, '#F4D08A');
        spawnStarburst(width * 0.72, height * 0.26, 34, '#58A8F8');
      }, 280)
    );
    // Wave 3: Crown burst above the 2026 card
    timers.push(
      window.setTimeout(() => {
        spawnStarburst(width * 0.5, height * 0.2, 42);
        spawnRibbonFountain(width * 0.5, height * 0.62, 0, 28);
      }, 680)
    );

    let rafId = 0;
    const render = () => {
      ctx.clearRect(0, 0, width, height);

      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.life += 1;
        if (p.life >= p.maxLife) {
          particles.splice(i, 1);
          continue;
        }

        p.vx *= p.drag;
        p.vy = p.vy * p.drag + p.gravity;
        p.x += p.vx;
        p.y += p.vy;
        p.rot += p.vRot;
        p.tilt += p.vTilt;

        const progress = p.life / p.maxLife;
        const fade = progress > 0.62 ? 1 - (progress - 0.62) / 0.38 : 1;

        ctx.save();
        if (p.kind === 'ribbon') {
          const flutter = Math.cos(p.tilt);
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rot);
          ctx.scale(1, Math.max(0.18, Math.abs(flutter)));
          ctx.globalAlpha = fade * 0.92;
          ctx.fillStyle = p.color;
          ctx.fillRect(-p.size * 0.5, -p.size * p.aspect * 0.5, p.size, p.size * p.aspect);
        } else if (p.kind === 'spark') {
          ctx.globalAlpha = fade * 0.95;
          ctx.strokeStyle = p.color;
          ctx.lineWidth = p.size * 0.75;
          ctx.lineCap = 'round';
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(p.x - p.vx * 2.6, p.y - p.vy * 2.6);
          ctx.stroke();

          ctx.fillStyle = '#FFFFFF';
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size * 0.55, 0, Math.PI * 2);
          ctx.fill();
        } else {
          const twinkle = 0.45 + 0.55 * Math.sin(p.tilt * 2.2);
          ctx.globalAlpha = fade * twinkle * 0.85;
          ctx.fillStyle = p.color;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }

      if (particles.length > 0) {
        rafId = window.requestAnimationFrame(render);
      } else {
        ctx.clearRect(0, 0, width, height);
        rafId = 0;
      }
    };

    rafId = window.requestAnimationFrame(render);
    window.addEventListener('resize', resize);

    return () => {
      timers.forEach((t) => window.clearTimeout(t));
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      ctx.clearRect(0, 0, width, height);
    };
  }, [isFortyYears]);

  // WebGL2 interactive mouse cloud in Hero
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

  // GSAP Pinned Horizontal Scroll-Driven Time Voyage (1986 -> 2026)
  useEffect(() => {
    const wrap = voyageWrapRef.current;
    const stage = voyageStageRef.current;
    const track = trackRef.current;
    if (!wrap || !stage || !track) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const total = allMilestones.length;
    let lastIndex = 0;

    const ctx = gsap.context(() => {
      // Hero HQ parallax
      const heroImg = heroRef.current?.querySelector<HTMLElement>('.hist-hero-bg-img');
      if (heroImg && heroRef.current) {
        gsap.fromTo(
          heroImg,
          { scale: 1.06, yPercent: -2 },
          {
            scale: 1.16,
            yPercent: 8,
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

      const getDistance = () => Math.max(0, track.scrollWidth - stage.clientWidth);

      const tween = gsap.to(track, {
        x: () => -getDistance(),
        ease: 'none',
        scrollTrigger: {
          trigger: wrap,
          start: 'top top',
          end: () => `+=${Math.max(getDistance() * 0.36, window.innerHeight * 3.2)}`,
          pin: stage,
          scrub: 0.4,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            const p = self.progress;
            setVoyageProgress(p);
            const idx = Math.min(total - 1, Math.max(0, Math.round(p * (total - 1))));
            if (idx !== lastIndex) {
              lastIndex = idx;
              setActiveIdx(idx);
            }
          },
        },
      });

      voyageTriggerRef.current = tween.scrollTrigger ?? null;
    });

    const refreshTimer = window.setTimeout(() => ScrollTrigger.refresh(), 180);

    return () => {
      window.clearTimeout(refreshTimer);
      voyageTriggerRef.current = null;
      ctx.revert();
    };
  }, [allMilestones.length]);

  const scrollToMilestoneIndex = (targetIdx: number) => {
    const st = voyageTriggerRef.current;
    if (!st) return;
    const ratio = targetIdx / Math.max(allMilestones.length - 1, 1);
    const y = st.start + (st.end - st.start) * ratio;
    window.scrollTo({ top: y, behavior: 'smooth' });
  };

  return (
    <div className="hist-page">
      {/* ── MONUMENTAL 40-YEAR OPENING HERO ───────────────────────────────── */}
      <header ref={heroRef} className="section-dark hist-hero" data-header-theme="dark">
        <div className="hist-hero-media" aria-hidden="true">
          <video
            src="/videos/teaser-batiment-2021.mp4"
            poster="/images/master/historique-hq-hero.webp?v=2"
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            className="hist-hero-bg-img"
          />
          <div className="hist-hero-scrim" />
          <canvas ref={canvasRef} className="hist-hero-canvas" />
        </div>

        <div className="shell hist-hero-content">
          <div className="hist-hero-bottom">
            <div className="hist-hero-titles">
              <p className="lens-hero-kicker">Ophtalmic Compagnie · 1986 — 2026</p>
              <h1 className="display-hero hist-hero-h1">
                {t('40 ANS', '40 YEARS')}
                <br />
                {t('D’EXIGENCE OPTIQUE.', 'OF OPTICAL EXCELLENCE.')}
              </h1>
              <p className="hist-hero-lead">
                {t(
                  'Partenaire indépendant de la vue des Français depuis 1986 — parcourez quatre décennies d’innovation au fil du scroll.',
                  'An independent French partner in visual health since 1986 — explore four decades of optical innovation as you scroll.'
                )}
              </p>
            </div>

            <div className="hist-hero-dial" aria-hidden="true">
              <span className="hist-dial-year">1986</span>
              <span className="hist-dial-line" />
              <span className="hist-dial-year hist-dial-year--now">2026</span>
            </div>
          </div>
        </div>
      </header>

      {/* ── OFFICIAL KEY FIGURES BENTO BAND ───────────────────────────────── */}
      <section
        className="section-ivory hist-figures-section"
        data-header-theme="light"
        aria-labelledby="hist-figures-heading"
      >
        <div className="shell">
          <div className="hist-figures-head">
            <p className="eyebrow eyebrow--light">
              <span className="eyebrow-rule" />
              {t('Chiffres clés officiels · 2025 — 2026', 'Official key figures · 2025 — 2026')}
            </p>
            <h2 id="hist-figures-heading" className="hist-figures-title">
              {t('L’empreinte d’un ', 'The footprint of an ')}
              <em>{t('acteur français indépendant.', 'independent French optical house.')}</em>
            </h2>
          </div>

          <div className="hist-figures-grid">
            {figures.map((fig, i) => (
              <div
                key={i}
                className={`hist-figure-card ${i < 3 ? 'hist-figure-card--major' : 'hist-figure-card--minor'} ${i === 0 ? 'hist-figure-card--featured' : ''}`}
              >
                <span className="hist-figure-val">{fig.value}</span>
                <span className="hist-figure-label">{fig.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SPECTACULAR PINNED SCROLL-DRIVEN TIME VOYAGE (1986 -> 2026) ───── */}
      <section
        ref={voyageWrapRef}
        className="section-dark hist-voyage-wrap"
        data-header-theme="dark"
        aria-label={t('Voyage chronologique de 1986 à 2026', 'Chronological journey from 1986 to 2026')}
      >
        <div
          ref={voyageStageRef}
          className={`hist-voyage-stage ${isFortyYears ? 'is-anniversary-40' : ''}`}
        >
          {/* 40th Anniversary Celebration Layer (fires on 2026 milestone) */}
          <canvas
            ref={celebrationCanvasRef}
            className="hist-celebration-canvas"
            aria-hidden="true"
          />

          {/* Dynamic Era Crossfading Backdrops */}
          <div className="hist-voyage-backdrops" aria-hidden="true">
            {eras.map((era, idx) => (
              <img
                key={era.id}
                src={era.image}
                alt=""
                className={`hist-voyage-bg ${activeItem.eraIdx === idx ? 'is-active' : ''}`}
              />
            ))}
            <div className="hist-voyage-scrim" />
            <div className="hist-voyage-prism" />
          </div>

          {/* Monumental Background Watermark Year */}
          <div className="hist-voyage-watermark" aria-hidden="true">
            <span key={activeItem.year} className="hist-watermark-num">
              {activeItem.year}
            </span>
          </div>

          {/* Top Bar: Active Era + Clickable Decade Navigation */}
          <div className="shell hist-voyage-topbar">
            <div className="hist-voyage-era-info">
              <span className="hist-voyage-era-num">
                {activeItem.eraIndex} · {activeItem.eraPeriod}
              </span>
              <h2 className="hist-voyage-era-title">{activeItem.eraTitle}</h2>
            </div>

            <div className="hist-voyage-era-pills" role="tablist" aria-label={t('Sauter à une époque', 'Jump to an era')}>
              {eras.map((era) => {
                const isCurrent = activeItem.eraId === era.id;
                return (
                  <button
                    key={era.id}
                    type="button"
                    role="tab"
                    aria-selected={isCurrent}
                    className={`hist-era-pill ${isCurrent ? 'is-active' : ''}`}
                    onClick={() => scrollToMilestoneIndex(eraStartIndices[era.id] ?? 0)}
                  >
                    <span>{era.period}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Horizontal Scroll-Scrubbed Exhibition Track */}
          <div className="hist-voyage-viewport">
            <div ref={trackRef} className="hist-voyage-track">
              {allMilestones.map((ms, idx) => {
                const isFocused = idx === activeIdx;
                const isCard40 = idx === allMilestones.length - 1;
                const isExpanded = expandedYear === ms.year;
                const hasMore = ms.paragraphs.length > 2;
                const visibleParagraphs = isExpanded ? ms.paragraphs : ms.paragraphs.slice(0, 2);

                return (
                  <article
                    key={`${ms.eraId}-${ms.year}`}
                    className={`hist-voyage-card ${isFocused ? 'is-focused' : ''} ${ms.highlight ? 'is-highlight' : ''} ${isCard40 && isFocused ? 'is-anniversary-40-card' : ''}`}
                    onClick={() => {
                      if (!isFocused) scrollToMilestoneIndex(idx);
                    }}
                  >
                    <div className="hist-vcard-top">
                      <span className="hist-vcard-year">{ms.year}</span>
                      <span className="hist-vcard-tag">
                        {isCard40
                          ? t('40 ans · 1986 — 2026', '40 years · 1986 — 2026')
                          : ms.highlight
                            ? t('Date clé', 'Key milestone')
                            : ms.eraTitle}
                      </span>
                    </div>

                    <h3 className="hist-vcard-title">{ms.title}</h3>

                    <div
                      className={`hist-vcard-body ${isExpanded ? 'is-expanded' : ''}`}
                      data-lenis-prevent={isExpanded ? '' : undefined}
                      onWheel={(e) => {
                        if (!isExpanded) return;
                        const el = e.currentTarget;
                        const canScroll = el.scrollHeight > el.clientHeight + 2;
                        if (!canScroll) return;
                        const atTop = el.scrollTop <= 0 && e.deltaY < 0;
                        const atBottom =
                          el.scrollTop + el.clientHeight >= el.scrollHeight - 1 && e.deltaY > 0;
                        if (!atTop && !atBottom) {
                          e.stopPropagation();
                        }
                      }}
                    >
                      {visibleParagraphs.map((p, pIdx) => (
                        <p key={pIdx}>{p}</p>
                      ))}
                    </div>

                    {hasMore && (
                      <button
                        type="button"
                        className="hist-vcard-more"
                        onClick={(e) => {
                          e.stopPropagation();
                          setExpandedYear(isExpanded ? null : ms.year);
                        }}
                      >
                        {isExpanded
                          ? t('Réduire −', 'Show less −')
                          : t(
                              `Lire la suite (+${ms.paragraphs.length - 2} paragraphes) +`,
                              `Read more (+${ms.paragraphs.length - 2} ${ms.paragraphs.length - 2 > 1 ? 'paragraphs' : 'paragraph'}) +`
                            )}
                      </button>
                    )}

                    <div className="hist-vcard-foot">
                      <span>
                        {String(idx + 1).padStart(2, '0')} / {String(allMilestones.length).padStart(2, '0')}
                      </span>
                      <span>{ms.eraPeriod}</span>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>

          {/* Bottom Interactive Precision Timeline Ruler */}
          <div className="shell hist-voyage-ruler">
            <div className="hist-ruler-track">
              <div
                className="hist-ruler-fill"
                style={{ transform: `scaleX(${Math.max(0.015, voyageProgress)})` }}
              />
              <div className="hist-ruler-dots">
                {allMilestones.map((ms, idx) => {
                  const isCurrent = idx === activeIdx;
                  const showLabel =
                    idx === 0 ||
                    idx === allMilestones.length - 1 ||
                    ms.highlight;
                  return (
                    <button
                      key={`dot-${ms.year}`}
                      type="button"
                      className={`hist-ruler-dot ${isCurrent ? 'is-active' : ''} ${ms.highlight ? 'is-key' : ''}`}
                      onClick={() => scrollToMilestoneIndex(idx)}
                      aria-label={t(`Aller à l’année ${ms.year}`, `Jump to year ${ms.year}`)}
                      title={`${ms.year} — ${ms.title}`}
                    >
                      <span className="hist-ruler-pip" />
                      {showLabel && <span className="hist-ruler-yr">{ms.year}</span>}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 40 ANS PANORAMIC CLOSING SHOWCASE ─────────────────────────────── */}
      <section className="section-dark hist-closing" data-header-theme="dark">
        <div className="shell hist-closing-inner">
          <div className="hist-closing-media">
            <video
              src="/videos/historique-hero.mp4"
              poster="/images/master/historique-40ans-hq.webp"
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
              style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
            />
          </div>

          <div className="hist-closing-copy">
            <p className="eyebrow">
              <span className="eyebrow-rule" />
              {t('1986 — 2026 · Cap sur demain', '1986 — 2026 · Looking ahead')}
            </p>
            <h2 className="hist-closing-title">
              {t('Quarante ans d’indépendance, ', 'Forty years of independence, ')}
              <em>{t('au service de chaque regard.', 'dedicated to every gaze.')}</em>
            </h2>
            <p className="hist-closing-text">
              {t(
                'De la contactologie aux verres ophtalmiques, de la santé oculaire aux instruments de précision, Ophtalmic Compagnie poursuit son développement avec une ambition intacte : accompagner durablement les professionnels de la vue et améliorer la qualité de vision de chaque patient.',
                'From contactology to ophthalmic lenses, from ocular health to precision instruments, Ophtalmic Compagnie continues to grow with an undiminished ambition: supporting eye care professionals for the long term and elevating the visual quality of every patient.'
              )}
            </p>

            <div className="hist-closing-links">
              <button
                type="button"
                className="cta-luxury"
                onClick={() => onNavigateTo('/verres-et-montures')}
              >
                <span>{t('Verres & Montures', 'Lenses & Frames')}</span>
                <span className="cta-arrow" aria-hidden="true">→</span>
              </button>
              <button
                type="button"
                className="news-action-ghost"
                onClick={() => onNavigateTo('/lentilles-de-contact')}
              >
                <span>{t('Lentilles de contact', 'Contact Lenses')}</span>
                <span aria-hidden="true">→</span>
              </button>
              <button
                type="button"
                className="news-action-ghost"
                onClick={() => onNavigateTo('/actualites')}
              >
                <span>{t('Actualités 2026', '2026 News')}</span>
                <span aria-hidden="true">→</span>
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
