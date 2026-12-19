/**
 * OPHTALMIC COMPAGNIE — "THE ART OF VISION" (v3 — Haute Joaillerie / Optical Cinema Engine)
 * Inspired by Cartier's organic cloud-bloom, liquid caustic, bokeh-flare & dark-to-ivory blueprint transitions.
 *
 * Continuous WebGL2 GLSL choreography driven directly by scroll (uProgress 0 -> 1):
 *   0.00 - 0.22 : Scene 1 — The Eye (deep obsidian chiaroscuro, drifting liquid caustics & atmospheric light clouds)
 *   0.22 - 0.42 : Scene 2 — Enter the Eye (organic FBM cloud dissolve into macro iris + optical light flare)
 *   0.42 - 0.62 : Scene 3 — The Optical Lens (luminous optical bokeh flash resolving into floating crystal lens
 *                           surrounded by subtle liquid specular ripples, orbiting with scroll)
 *   0.62 - 0.80 : Scene 4 — Dark-to-Luminous Ivory Organic Bloom (an FBM cloud expands organically from the
 *                           center of the lens, transforming obsidian into fine-grained warm ivory stone paper #F7F7F5
 *                           with the sculptural lens centered for the technical blueprint overlay)
 *   0.80 - 1.00 : Scene 5 — Luminous Ivory Brand Reveal (lens drifts gently upward out of frame, leaving pure
 *                           textured warm ivory paper bathed in soft drifting white bokeh light orbs behind the
 *                           blur-to-sharp serif brand statement)
 */

export interface HeroEngineAssets {
  eye: string;
  eyeHover?: string;
  eyeSequence?: {
    basePath: string;
    frameCount: number;
  };
  iris: string;
  lens: string;
  lab: string;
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

uniform sampler2D uTexEye;
uniform sampler2D uTexEyeHover;
uniform sampler2D uTexIris;
uniform sampler2D uTexLens;
uniform sampler2D uTexLab;
uniform float uHasEyeHover;

uniform vec2 uResolution;
uniform vec2 uEyeSize;
uniform vec2 uIrisSize;
uniform vec2 uLensSize;
uniform vec2 uLabSize;

uniform float uProgress;
uniform float uTime;
uniform vec2 uPointer;
uniform vec2 uMouse;
uniform vec2 uVel;
uniform float uHover;
uniform vec2 uTrail[6];
uniform float uMobile;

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

// Smooth 4-octave FBM for organic watercolor / silk-cloud mask edges
float fbm(vec2 p) {
  float v = 0.0;
  float a = 0.5;
  mat2 rot = mat2(0.80, -0.60, 0.60, 0.80);
  for (int i = 0; i < 4; i++) {
    v += a * noise(p);
    p = rot * p * 2.02 + vec2(13.7, 7.3);
    a *= 0.5;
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

// Subtle liquid optical caustic shimmer (inspired by Cartier underwater/glass specular waves)
float liquidCaustic(vec2 p, float t) {
  float n1 = fbm(p * 2.6 + vec2(t * 0.12, -t * 0.08));
  float n2 = fbm(p * 3.8 - vec2(t * 0.09, t * 0.11) + n1 * 1.4);
  float ridge = 1.0 - abs(n2 * 2.0 - 1.0);
  return pow(clamp(ridge, 0.0, 1.0), 4.0);
}

// Soft floating white optical bokeh light orbs on luminous paper
float bokehLayer(vec2 p, float t) {
  float b = 0.0;
  vec2 c1 = vec2(-0.55 + sin(t * 0.22) * 0.08, -0.18 + cos(t * 0.18) * 0.06);
  vec2 c2 = vec2( 0.58 + cos(t * 0.19) * 0.07,  0.22 + sin(t * 0.21) * 0.08);
  vec2 c3 = vec2( 0.34 + sin(t * 0.27) * 0.06, -0.30 + cos(t * 0.23) * 0.05);
  vec2 c4 = vec2(-0.38 + cos(t * 0.24) * 0.05,  0.34 + sin(t * 0.17) * 0.06);
  b += smoothstep(0.32, 0.02, length(p - c1)) * 0.35;
  b += smoothstep(0.38, 0.03, length(p - c2)) * 0.38;
  b += smoothstep(0.20, 0.02, length(p - c3)) * 0.28;
  b += smoothstep(0.24, 0.02, length(p - c4)) * 0.25;
  return b;
}

// Sumptuous 3-color haute-joaillerie luminous gradient for the drifting liquid caustic glows:
// 1. Royal Sapphire Blue   (#3B84D1)
// 2. Warm Champagne Gold   (#E8C17A)
// 3. Nocturnal Amethyst    (#A05CB8)
vec3 sumptuousGradient(vec2 uv, float t, float waveNoise) {
  vec3 sapphire  = vec3(0.24, 0.56, 0.90);
  vec3 champagne = vec3(0.94, 0.77, 0.48);
  vec3 amethyst  = vec3(0.66, 0.36, 0.78);

  // Smooth diagonal + organic fluid phase cycling across the 3 sumptuous hues
  float phase = uv.x * 1.15 - uv.y * 0.65 + waveNoise * 0.75 + sin(t * 0.28) * 0.35;
  float k = fract(phase * 0.45 + 0.5);

  if (k < 0.3333) {
    return mix(sapphire, champagne, smoothstep(0.0, 0.3333, k));
  } else if (k < 0.6666) {
    return mix(champagne, amethyst, smoothstep(0.3333, 0.6666, k));
  } else {
    return mix(amethyst, sapphire, smoothstep(0.6666, 1.0, k));
  }
}

void main() {
  vec2 uv = vec2(vUv.x, 1.0 - vUv.y);
  float aspect = uResolution.x / max(uResolution.y, 1.0);
  vec2 center = vec2(0.5, mix(0.46, 0.40, uMobile));
  vec2 p = (uv - center) * vec2(aspect, 1.0);
  float dist = length(p);
  vec2 parallax = uPointer * mix(0.011, 0.0, uMobile);

  vec3 obsidian = vec3(0.03137);          // #080808
  vec3 ivoryPaper = vec3(0.953, 0.953, 0.941); // #F3F3F0 fine warm architectural stone paper

  float prog = clamp(uProgress, 0.0, 1.0);
  float cloudNoise = fbm(p * 2.4 + vec2(uTime * 0.04, -uTime * 0.03));
  float fineGrain = (hash(gl_FragCoord.xy + fract(uTime) * 10.0) - 0.5) * 0.018;
  vec3 luxGrad = sumptuousGradient(uv, uTime, cloudNoise);

  // ── SCENE 1: SCROLL-SCRUBBED PORTRAIT PUSH-IN WITH 3-COLOR LIQUID CAUSTIC GLOWS (0.00 -> 0.24)
  float eyeZoom = mix(1.0, 1.14, pow(sstep(0.0, 0.28, prog), 1.35)) * (1.0 + sin(uTime * 0.5) * 0.004);
  vec2 eyeUv = coverUv(uv, uEyeSize, uResolution, eyeZoom, parallax * 0.65);
  vec3 colEye = texture(uTexEye, clamp(eyeUv, 0.001, 0.999)).rgb;

  // Interactive optical-lens hover reveal of the glasses portrait on Act 1 (fades cleanly on scroll)
  float act1HoverEnv = uHasEyeHover * uHover * (1.0 - sstep(0.025, 0.11, prog)) * (1.0 - uMobile);
  if (act1HoverEnv > 0.002) {
    vec2 pScreenH = (uv - 0.5) * vec2(aspect, 1.0);
    vec2 mPosH = (uMouse - 0.5) * vec2(aspect, 1.0);
    float dHover = length(pScreenH - mPosH);
    float edgeNoise = (cloudNoise - 0.5) * 0.055;
    float revealMask = (1.0 - smoothstep(0.14, 0.34, dHover + edgeNoise)) * act1HoverEnv;
    vec3 colEyeHover = texture(uTexEyeHover, clamp(eyeUv, 0.001, 0.999)).rgb;
    colEye = mix(colEye, colEyeHover, revealMask);
    float rim = exp(-pow((dHover + edgeNoise - 0.23) * 18.0, 2.0)) * act1HoverEnv * 0.18;
    colEye += mix(vec3(0.95, 0.96, 1.0), luxGrad, 0.55) * rim;
  }

  // Preserve organic liquid caustic waves + infuse them with the sumptuous 3-color gradient glow
  float cWave1 = liquidCaustic(p * 0.92, uTime);
  float cSoft1 = fbm(p * 1.45 - vec2(uTime * 0.07, -uTime * 0.05));
  float surroundMask = smoothstep(0.16, 0.62, dist) * (1.0 - sstep(0.18, 0.28, prog));
  // Subtle glowing aurora veil + sharp liquid specular caustics in sapphire / champagne gold / amethyst
  vec3 eyeGlow = luxGrad * (cWave1 * 0.52 + pow(cSoft1, 2.4) * 0.22) + vec3(0.10) * cWave1;
  colEye += eyeGlow * surroundMask;

  // ── SCENE 2: ENTER THE IRIS VIA ORGANIC CLOUD BLOOM (0.18 -> 0.44) ────
  float s2In = sstep(0.17, 0.34, prog);
  float irisT = sstep(0.18, 0.46, prog);
  float rotIris = mix(-0.04, 0.05, irisT);
  mat2 rMat = mat2(cos(rotIris), -sin(rotIris), sin(rotIris), cos(rotIris));
  vec2 uvIris = (rMat * p) / vec2(aspect, 1.0) + center;
  vec2 irisUv = coverUv(uvIris, uIrisSize, uResolution, mix(0.94, 1.18, irisT), parallax * 0.85);
  vec3 colIris = texture(uTexIris, clamp(irisUv, 0.001, 0.999)).rgb;
  // Subtle sumptuous chromatic rim glow in the iris periphery
  colIris += luxGrad * cWave1 * smoothstep(0.14, 0.60, dist) * 0.28;

  // Organic FBM cloud mask expanding softly from center pupil
  float cloudMask2 = 1.0 - smoothstep(mix(-0.25, 1.35, s2In) - 0.26, mix(-0.25, 1.35, s2In) + 0.18, dist + (cloudNoise - 0.5) * 0.42);
  vec3 stage12 = mix(colEye, colIris, cloudMask2 * sstep(0.16, 0.22, prog));

  // ── LUMINOUS OPTICAL BOKEH FLARE TRANSITION INTO SCENE 3 (0.38 -> 0.48)
  float flarePeak = sin(sstep(0.37, 0.49, prog) * 3.14159265);
  float bokehFlare = pow(flarePeak, 1.8) * (0.45 + 0.55 * bokehLayer(p * 1.15, uTime * 2.0));

  // ── SCENE 3: FLOATING CRYSTAL LENS + SUMPTUOUS 3-COLOR CAUSTICS (0.42 -> 0.66)
  float lensIn = sstep(0.41, 0.48, prog);
  float lensOrbit = sstep(0.43, 0.72, prog);
  float lensDriftUp = sstep(0.88, 1.0, prog) * 0.42;

  vec2 lp = (uv - vec2(0.5, 0.47 - lensDriftUp)) * vec2(aspect, 1.0);
  float persp = 1.0 + lp.x * mix(-0.18, 0.18, lensOrbit) * (1.0 - sstep(0.64, 0.74, prog));
  float roll = mix(-0.06, 0.06, lensOrbit) * (1.0 - sstep(0.64, 0.74, prog));
  vec2 lp3d = (mat2(cos(roll), -sin(roll), sin(roll), cos(roll)) * lp) / max(persp, 0.7);
  vec2 uvLens = lp3d / vec2(aspect, 1.0) + vec2(0.5, 0.47);
  float lensZoom = mix(0.96, 1.10, sstep(0.42, 0.64, prog)) * mix(1.0, 0.88, sstep(0.64, 0.76, prog));
  vec2 lensUv = coverUv(uvLens, uLensSize, uResolution, lensZoom, parallax * 0.95);
  vec3 colLensDark = texture(uTexLens, clamp(lensUv, 0.001, 0.999)).rgb;

  // Shimmering liquid caustics bathed in the sumptuous 3-color gradient around the floating lens
  float cWave3 = liquidCaustic(p * 1.25, uTime * 1.2);
  float lDist = length(lp);
  float ringLight = exp(-pow((lDist - 0.27) * 16.0, 2.0)) * 0.26;
  float lensDarkEnv = 1.0 - sstep(0.62, 0.74, prog);
  colLensDark += (mix(vec3(1.0), luxGrad, 0.72) * cWave3 * 0.48 + luxGrad * pow(cSoft1, 2.5) * 0.18) * smoothstep(0.14, 0.64, lDist) * lensDarkEnv;
  colLensDark += mix(vec3(1.0), luxGrad, 0.45) * ringLight * lensDarkEnv;

  vec3 darkStage = mix(stage12, colLensDark, lensIn);
  darkStage += mix(vec3(0.95, 0.94, 0.92), luxGrad, 0.35) * bokehFlare * 0.68;

  // Interactive fluid vortex & 6-node optical cloud wake reacting to pointer movement (same tuned signature as /actualites)
  if (uHover > 0.002 && uMobile < 0.5) {
    vec2 pScreen = (uv - 0.5) * vec2(aspect, 1.0);
    vec2 mPos = (uMouse - 0.5) * vec2(aspect, 1.0);
    vec2 toCursor = pScreen - mPos;
    float distCursor = length(toCursor);
    float speed = clamp(length(uVel) * 18.0, 0.0, 1.6);

    float swirlInfluence = exp(-distCursor * distCursor * 6.5) * uHover;
    float swirlAngle = swirlInfluence * (0.72 + speed * 0.85);
    float cs = cos(swirlAngle);
    float sn = sin(swirlAngle);
    vec2 swirled = mat2(cs, -sn, sn, cs) * toCursor + mPos;
    vec2 pWarped = mix(pScreen, swirled, 0.50) - uVel * swirlInfluence * 2.4;

    vec2 qMouse = vec2(
      fbm(pWarped * 1.85 + vec2(uTime * 0.055, -uTime * 0.038)),
      fbm(pWarped * 1.85 + vec2(4.2 - uTime * 0.042, 1.9 + uTime * 0.048))
    );
    float mCloud = fbm(pWarped * 2.15 + qMouse * 1.65);
    float mCaustic = pow(
      clamp(1.0 - abs(fbm(pWarped * 3.8 + qMouse * 2.0 - uTime * 0.065) * 2.0 - 1.0), 0.0, 1.0),
      2.9
    );

    float trailEnergy = 0.0;
    float mField = distCursor + (mCloud - 0.5) * 0.24;
    trailEnergy = max(trailEnergy, (1.0 - smoothstep(0.02, 0.36, mField)) * (0.92 + speed * 0.22));

    for (int i = 0; i < 6; i++) {
      vec2 tPos = (uTrail[i] - 0.5) * vec2(aspect, 1.0);
      float fi = float(i + 1) / 6.0;
      float weight = 1.0 - fi * 0.66;
      float rad = mix(0.24, 0.11, fi);
      float f = length(pScreen - tPos) + (mCloud - 0.5) * 0.26;
      trailEnergy = max(trailEnergy, (1.0 - smoothstep(rad - 0.16, rad + 0.14, f)) * weight * 0.85);
    }

    float cursorRim = exp(-pow((distCursor - (0.11 + speed * 0.03)) * 12.5, 2.0)) * uHover * (0.16 + speed * 0.20);
    float mEnergy = trailEnergy * uHover * (0.66 + mCloud * 0.60 + speed * 0.30) + cursorRim;
    vec3 mGrad = sumptuousGradient(uv + (uMouse - 0.5) * 0.32 + qMouse * 0.12, uTime * 1.1, mCloud);
    vec3 mouseCloudRgb = mGrad * mEnergy * 0.54 + mix(vec3(1.0), mGrad, 0.35) * mCaustic * mEnergy * 0.26;
    darkStage += mouseCloudRgb * (1.0 - sstep(0.60, 0.72, prog));
  }

  // ── SCENE 4 & 5: ORGANIC CENTER CLOUD BLOOM -> LUMINOUS FINE IVORY PAPER (0.62 -> 1.00)
  // Exactly like Cartier 00:10 -> 00:11 -> 00:12!
  float bloomT = sstep(0.61, 0.75, prog);
  float cloudEdge = mix(-0.18, 1.48, pow(bloomT, 1.1));
  float organicPaperMask = 1.0 - smoothstep(
    cloudEdge - 0.22,
    cloudEdge + 0.16,
    length(p) + (cloudNoise - 0.5) * 0.46
  );
  organicPaperMask *= sstep(0.60, 0.64, prog);

  // Fine stone paper texture + sunlit diagonal sheen + drifting soft white bokeh orbs
  float paperTex = (fbm(uv * vec2(18.0 * aspect, 18.0)) - 0.5) * 0.022 + fineGrain;
  float diagonalSun = smoothstep(-0.35, 0.65, sin((uv.x * 1.15 + uv.y * 0.65) * 3.8)) * 0.026;
  vec3 paperBase = ivoryPaper + vec3(paperTex + diagonalSun);
  paperBase += vec3(0.055) * bokehLayer(p, uTime * 0.8) * sstep(0.74, 0.92, prog);

  // Sculptural transparent crystal optical lens resting on luminous ivory paper (zero dark fill!)
  float lensRadius = mix(0.224, 0.206, uMobile);
  float lensSphereMask = 1.0 - smoothstep(lensRadius - 0.008, lensRadius + 0.010, lDist);
  float lensShadow = smoothstep(lensRadius + 0.08, lensRadius - 0.02, length(lp - vec2(0.014, 0.026))) * 0.075;
  // Extract only the crisp silver/platinum specular bevel & glass sheen from the lens photo
  float glassSpec = pow(clamp(colLensDark.r, 0.0, 1.0), 0.78);
  // Transparent crystal glass: shows luminous ivory paper through the lens with subtle refraction & bright specular rim
  float domeCurve = smoothstep(0.0, lensRadius, lDist);
  vec3 crystalTint = mix(paperBase + vec3(0.025, 0.028, 0.032), paperBase * 0.91, domeCurve * 0.65);
  // Crisp thin graphite-silver bevel contour + pure white specular gleams
  float thinBevel = exp(-pow((lDist - (lensRadius - 0.004)) * 95.0, 2.0));
  vec3 lensOnIvory = mix(crystalTint, vec3(0.52, 0.54, 0.57), thinBevel * 0.42);
  lensOnIvory += vec3(0.26) * pow(glassSpec, 1.35);
  lensOnIvory -= vec3(0.11) * smoothstep(0.18, 0.55, glassSpec) * (1.0 - smoothstep(0.55, 0.92, glassSpec));
  // Fade lens cleanly out right as hero unpins into BrandStatement
  float lensVisibleOnIvory = 1.0 - sstep(0.90, 0.99, prog);

  vec3 ivoryStage = paperBase - vec3(lensShadow * (1.0 - lensSphereMask * 0.65) * lensVisibleOnIvory);
  ivoryStage = mix(ivoryStage, lensOnIvory, lensSphereMask * lensVisibleOnIvory);

  // Subtle glowing cloud rim right along the dark-to-ivory organic transition boundary
  float bloomHalo = exp(-pow((length(p) + (cloudNoise - 0.5) * 0.46 - cloudEdge) * 6.5, 2.0)) * sin(bloomT * 3.14159) * 0.28;

  vec3 finalCol = mix(darkStage, ivoryStage, organicPaperMask) + vec3(bloomHalo);

  // Obsidian perimeter vignette ONLY on dark scenes (Scenes 1-3), lifting seamlessly to pure luminous ivory in Scenes 4-5!
  float darkVig = smoothstep(1.42, 0.52, dist);
  vec3 darkFramed = mix(obsidian, finalCol, mix(0.75, 1.0, darkVig));
  finalCol = mix(darkFramed, finalCol, organicPaperMask);

  fragColor = vec4(clamp(finalCol, 0.0, 1.0), 1.0);
}
`;

function compileShader(gl: WebGL2RenderingContext, type: number, src: string): WebGLShader | null {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, src);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    console.warn('Hero v3 shader warning:', gl.getShaderInfoLog(shader));
    gl.deleteShader(shader);
    return null;
  }
  return shader;
}

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.decoding = 'async';
    img.onload = () => resolve(img);
    img.onerror = (e) => reject(e);
    img.src = src;
  });
}

export class HeroOpticalEngine {
  private canvas: HTMLCanvasElement;
  private gl: WebGL2RenderingContext | null = null;
  private ctx2d: CanvasRenderingContext2D | null = null;
  private program: WebGLProgram | null = null;
  private vao: WebGLVertexArrayObject | null = null;

  private textures: Record<'eye' | 'eyeHover' | 'iris' | 'lens' | 'lab', WebGLTexture | null> = {
    eye: null,
    eyeHover: null,
    iris: null,
    lens: null,
    lab: null,
  };
  private images: Partial<Record<'eye' | 'eyeHover' | 'iris' | 'lens' | 'lab', HTMLImageElement>> = {};
  private eyeFrames: Array<HTMLImageElement | null> = [];
  private eyeFrameCount = 0;
  private lastUploadedEyeFrame = -1;
  private sizes: Record<'eye' | 'eyeHover' | 'iris' | 'lens' | 'lab', [number, number]> = {
    eye: [1920, 1080],
    eyeHover: [1280, 720],
    iris: [1600, 900],
    lens: [1920, 1080],
    lab: [1920, 1080],
  };

  private uniforms: Record<string, WebGLUniformLocation | null> = {};
  private progress = 0;
  private targetProgress = 0;
  private pointerX = 0;
  private pointerY = 0;
  private targetPointerX = 0;
  private targetPointerY = 0;
  private mouseX = 0.5;
  private mouseY = 0.5;
  private targetMouseX = 0.5;
  private targetMouseY = 0.5;
  private velX = 0;
  private velY = 0;
  private hover = 0;
  private targetHover = 0;
  private trail = new Float32Array(12).fill(0.5);
  private startTime = performance.now();
  private rafId: number | null = null;
  private active = true;
  private disposed = false;
  private isMobile = false;

  constructor(canvas: HTMLCanvasElement, assets: HeroEngineAssets, isMobile: boolean) {
    this.canvas = canvas;
    this.isMobile = isMobile;
    this.initContext();
    this.resize();
    this.loadAssets(assets);
    this.startLoop();
  }

  private initContext() {
    const gl = this.canvas.getContext('webgl2', {
      alpha: false,
      antialias: false,
      depth: false,
      stencil: false,
      powerPreference: 'high-performance',
      preserveDrawingBuffer: false,
    });

    if (gl) {
      const vs = compileShader(gl, gl.VERTEX_SHADER, VERT_SRC);
      const fs = compileShader(gl, gl.FRAGMENT_SHADER, FRAG_SRC);
      if (vs && fs) {
        const prog = gl.createProgram();
        if (prog) {
          gl.attachShader(prog, vs);
          gl.attachShader(prog, fs);
          gl.linkProgram(prog);
          if (gl.getProgramParameter(prog, gl.LINK_STATUS)) {
            this.gl = gl;
            this.program = prog;
            this.vao = gl.createVertexArray();
            gl.useProgram(prog);

            const names = [
              'uTexEye',
              'uTexEyeHover',
              'uTexIris',
              'uTexLens',
              'uTexLab',
              'uHasEyeHover',
              'uResolution',
              'uEyeSize',
              'uIrisSize',
              'uLensSize',
              'uLabSize',
              'uProgress',
              'uTime',
              'uPointer',
              'uMouse',
              'uVel',
              'uHover',
              'uTrail',
              'uMobile',
            ];
            for (const n of names) {
              this.uniforms[n] = gl.getUniformLocation(prog, n);
            }

            const keys: Array<'eye' | 'iris' | 'lens' | 'lab' | 'eyeHover'> = [
              'eye',
              'iris',
              'lens',
              'lab',
              'eyeHover',
            ];
            keys.forEach((k, idx) => {
              const tex = gl.createTexture();
              gl.activeTexture(gl.TEXTURE0 + idx);
              gl.bindTexture(gl.TEXTURE_2D, tex);
              gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
              gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
              gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
              gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
              gl.texImage2D(
                gl.TEXTURE_2D,
                0,
                gl.RGBA,
                1,
                1,
                0,
                gl.RGBA,
                gl.UNSIGNED_BYTE,
                new Uint8Array([8, 8, 8, 255])
              );
              this.textures[k] = tex;
            });

            gl.uniform1i(this.uniforms.uTexEye, 0);
            gl.uniform1i(this.uniforms.uTexIris, 1);
            gl.uniform1i(this.uniforms.uTexLens, 2);
            gl.uniform1i(this.uniforms.uTexLab, 3);
            gl.uniform1i(this.uniforms.uTexEyeHover, 4);
            gl.uniform1f(this.uniforms.uHasEyeHover, 0.0);
            return;
          }
        }
      }
    }

    this.ctx2d = this.canvas.getContext('2d', { alpha: false });
  }

  private async loadAssets(assets: HeroEngineAssets) {
    const order: Array<['eye' | 'eyeHover' | 'iris' | 'lens' | 'lab', string, number]> = [
      ['eye', assets.eye, 0],
      ...(assets.eyeHover ? ([['eyeHover', assets.eyeHover, 4]] as Array<['eyeHover', string, number]>) : []),
      ['iris', assets.iris, 1],
      ['lens', assets.lens, 2],
      ['lab', assets.lab, 3],
    ];

    for (const [key, src, unit] of order) {
      try {
        const img = await loadImage(src);
        if (this.disposed) return;
        this.images[key] = img;
        this.sizes[key] = [img.naturalWidth || 1920, img.naturalHeight || 1080];
        if (key === 'eye' && assets.eyeSequence) {
          this.eyeFrameCount = assets.eyeSequence.frameCount;
          this.eyeFrames = new Array<HTMLImageElement | null>(this.eyeFrameCount).fill(null);
          this.eyeFrames[0] = img;
          this.lastUploadedEyeFrame = 0;
        }
        if (this.gl && this.textures[key]) {
          const gl = this.gl;
          gl.activeTexture(gl.TEXTURE0 + unit);
          gl.bindTexture(gl.TEXTURE_2D, this.textures[key]);
          gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
          if (key === 'eyeHover') {
            gl.useProgram(this.program);
            gl.uniform1f(this.uniforms.uHasEyeHover, 1.0);
          }
        }
        this.renderFrame();
      } catch (err) {
        console.warn(`Hero texture failed (${key}):`, err);
      }
    }

    if (assets.eyeSequence && !this.disposed) {
      void this.preloadEyeSequence(assets.eyeSequence.basePath, assets.eyeSequence.frameCount);
    }
  }

  private async preloadEyeSequence(basePath: string, frameCount: number) {
    // Load evenly spaced keyframes first so early scrubbing is immediately smooth, then fill remaining frames
    const indices: number[] = [];
    for (let i = 1; i < frameCount; i += 4) indices.push(i);
    for (let i = 1; i < frameCount; i++) {
      if (i % 4 !== 1) indices.push(i);
    }

    const concurrency = 6;
    let cursor = 0;

    const worker = async () => {
      while (cursor < indices.length && !this.disposed) {
        const idx = indices[cursor++];
        const num = String(idx + 1).padStart(3, '0');
        try {
          const img = await loadImage(`${basePath}${num}.webp`);
          if (this.disposed) return;
          this.eyeFrames[idx] = img;
        } catch {
          // Ignore individual frame failure; nearest loaded frame will be used
        }
      }
    };

    await Promise.all(Array.from({ length: concurrency }, () => worker()));
  }

  private syncEyeSequenceTexture() {
    if (!this.gl || !this.textures.eye || this.eyeFrameCount <= 1) return;
    // Map Scene 1 scroll window (0.00 -> 0.25) across all frames of the push-in sequence
    const seqT = Math.max(0, Math.min(1, this.progress / 0.25));
    const targetIdx = Math.round(seqT * (this.eyeFrameCount - 1));

    let chosenIdx = -1;
    if (this.eyeFrames[targetIdx]) {
      chosenIdx = targetIdx;
    } else {
      for (let d = 1; d < this.eyeFrameCount; d++) {
        if (targetIdx - d >= 0 && this.eyeFrames[targetIdx - d]) {
          chosenIdx = targetIdx - d;
          break;
        }
        if (targetIdx + d < this.eyeFrameCount && this.eyeFrames[targetIdx + d]) {
          chosenIdx = targetIdx + d;
          break;
        }
      }
    }

    if (chosenIdx !== -1 && chosenIdx !== this.lastUploadedEyeFrame) {
      const frame = this.eyeFrames[chosenIdx];
      if (!frame) return;
      const gl = this.gl;
      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, this.textures.eye);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, frame);
      this.lastUploadedEyeFrame = chosenIdx;
    }
  }

  public setProgress(p: number) {
    this.targetProgress = Math.max(0, Math.min(1, p));
  }

  public setPointer(nx: number, ny: number) {
    this.targetPointerX = Math.max(-1, Math.min(1, nx));
    this.targetPointerY = Math.max(-1, Math.min(1, ny));
    this.targetMouseX = (this.targetPointerX + 1) * 0.5;
    this.targetMouseY = (this.targetPointerY + 1) * 0.5;
    this.targetHover = 1;
  }

  public setActive(isActive: boolean) {
    this.active = isActive;
    if (isActive && this.rafId === null && !this.disposed) {
      this.startLoop();
    }
  }

  public resize() {
    const rect = this.canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 1.75);
    const w = Math.max(1, Math.round(rect.width * dpr));
    const h = Math.max(1, Math.round(rect.height * dpr));
    if (this.canvas.width !== w || this.canvas.height !== h) {
      this.canvas.width = w;
      this.canvas.height = h;
    }
    this.isMobile = window.innerWidth <= 768;
    if (this.gl) {
      this.gl.viewport(0, 0, w, h);
    }
    this.renderFrame();
  }

  private startLoop() {
    const tick = () => {
      if (this.disposed || !this.active) {
        this.rafId = null;
        return;
      }
      this.progress += (this.targetProgress - this.progress) * 0.16;
      if (Math.abs(this.targetProgress - this.progress) < 0.0002) {
        this.progress = this.targetProgress;
      }
      this.pointerX += (this.targetPointerX - this.pointerX) * 0.07;
      this.pointerY += (this.targetPointerY - this.pointerY) * 0.07;

      const prevMX = this.mouseX;
      const prevMY = this.mouseY;
      this.mouseX += (this.targetMouseX - this.mouseX) * 0.22;
      this.mouseY += (this.targetMouseY - this.mouseY) * 0.22;
      this.velX = this.velX * 0.84 + (this.mouseX - prevMX) * 0.65;
      this.velY = this.velY * 0.84 + (this.mouseY - prevMY) * 0.65;
      this.hover += (this.targetHover - this.hover) * (this.targetHover > this.hover ? 0.16 : 0.045);

      let lx = this.mouseX;
      let ly = this.mouseY;
      for (let i = 0; i < 6; i++) {
        const follow = 0.22 - i * 0.02;
        this.trail[i * 2] += (lx - this.trail[i * 2]) * follow;
        this.trail[i * 2 + 1] += (ly - this.trail[i * 2 + 1]) * follow;
        lx = this.trail[i * 2];
        ly = this.trail[i * 2 + 1];
      }

      this.renderFrame();
      this.rafId = window.requestAnimationFrame(tick);
    };
    this.rafId = window.requestAnimationFrame(tick);
  }

  private renderFrame() {
    const dpr = Math.min(window.devicePixelRatio || 1, 1.75);
    const cw = Math.max(1, Math.round((this.canvas.clientWidth || window.innerWidth) * dpr));
    const ch = Math.max(1, Math.round((this.canvas.clientHeight || window.innerHeight) * dpr));
    if (this.canvas.width !== cw || this.canvas.height !== ch) {
      this.canvas.width = cw;
      this.canvas.height = ch;
      this.isMobile = window.innerWidth <= 768;
      if (this.gl) this.gl.viewport(0, 0, cw, ch);
    }
    const w = this.canvas.width;
    const h = this.canvas.height;
    const elapsed = (performance.now() - this.startTime) * 0.001;

    if (this.gl && this.program && this.vao) {
      this.syncEyeSequenceTexture();
      const gl = this.gl;
      gl.useProgram(this.program);
      gl.bindVertexArray(this.vao);

      gl.uniform2f(this.uniforms.uResolution, w, h);
      gl.uniform2f(this.uniforms.uEyeSize, this.sizes.eye[0], this.sizes.eye[1]);
      gl.uniform2f(this.uniforms.uIrisSize, this.sizes.iris[0], this.sizes.iris[1]);
      gl.uniform2f(this.uniforms.uLensSize, this.sizes.lens[0], this.sizes.lens[1]);
      gl.uniform2f(this.uniforms.uLabSize, this.sizes.lab[0], this.sizes.lab[1]);
      gl.uniform1f(this.uniforms.uProgress, this.progress);
      gl.uniform1f(this.uniforms.uTime, elapsed);
      gl.uniform2f(this.uniforms.uPointer, this.pointerX, this.pointerY);
      gl.uniform2f(this.uniforms.uMouse, this.mouseX, this.mouseY);
      gl.uniform2f(this.uniforms.uVel, this.velX, this.velY);
      gl.uniform1f(this.uniforms.uHover, this.hover);
      gl.uniform2fv(this.uniforms.uTrail, this.trail);
      gl.uniform1f(this.uniforms.uMobile, this.isMobile ? 1.0 : 0.0);

      gl.drawArrays(gl.TRIANGLES, 0, 3);
      return;
    }

    if (this.ctx2d) {
      const ctx = this.ctx2d;
      ctx.fillStyle = this.progress > 0.68 ? '#F3F3F0' : '#080808';
      ctx.fillRect(0, 0, w, h);
    }
  }

  public dispose() {
    this.disposed = true;
    if (this.rafId !== null) {
      window.cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
    if (this.gl) {
      Object.values(this.textures).forEach((t) => {
        if (t) this.gl?.deleteTexture(t);
      });
      if (this.program) this.gl.deleteProgram(this.program);
      if (this.vao) this.gl.deleteVertexArray(this.vao);
    }
  }
}
