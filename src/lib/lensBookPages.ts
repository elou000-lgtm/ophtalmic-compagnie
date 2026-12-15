import * as THREE from 'three';
import {
  LENS_BOOK_SPREADS,
  type BookCasePage,
} from '../data/lensBookSpreads';

const PAGE_PX_W = 1120;
const PAGE_PX_H = 700; // Exact 16:10

export interface LivePageSurface {
  texture: THREE.CanvasTexture;
  kind: 'sommaire' | 'editorial' | 'case' | 'back';
  side: 'left' | 'right';
  caseData?: BookCasePage;
  video?: HTMLVideoElement;
  boxImg?: HTMLImageElement;
  hovered: boolean;
  hoveredRow: number; // for sommaire
  needsRedraw: boolean;
  redraw: () => void;
  dispose: () => void;
}

function drawSpineShadow(
  ctx: CanvasRenderingContext2D,
  side: 'left' | 'right',
  dark: boolean
) {
  const w = PAGE_PX_W;
  const h = PAGE_PX_H;
  const gx = side === 'left' ? w : 0;
  const gEnd = side === 'left' ? w - 85 : 85;
  const g = ctx.createLinearGradient(gx, 0, gEnd, 0);
  g.addColorStop(0, dark ? 'rgba(0,0,0,0.68)' : 'rgba(14,12,10,0.28)');
  g.addColorStop(0.35, dark ? 'rgba(0,0,0,0.22)' : 'rgba(14,12,10,0.08)');
  g.addColorStop(1, 'transparent');
  ctx.fillStyle = g;
  ctx.fillRect(side === 'left' ? w - 85 : 0, 0, 85, h);
}

/**
 * Interactive Table of Contents (Sommaire) — Left Page of Spread 0
 */
export function createSommaireSurface(
  locale: 'fr' | 'en'
): LivePageSurface {
  const canvas = document.createElement('canvas');
  canvas.width = PAGE_PX_W;
  canvas.height = PAGE_PX_H;
  const ctx = canvas.getContext('2d')!;
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 8;

  const surface: LivePageSurface = {
    texture,
    kind: 'sommaire',
    side: 'left',
    hovered: false,
    hoveredRow: -1,
    needsRedraw: true,
    redraw() {
      const w = PAGE_PX_W;
      const h = PAGE_PX_H;

      // Warm museum paper
      ctx.fillStyle = '#f5f1e9';
      ctx.fillRect(0, 0, w, h);

      // Header
      ctx.fillStyle = '#8c6f3b';
      ctx.font = '500 15px Inter, -apple-system, sans-serif';
      ctx.fillText(
        locale === 'fr'
          ? 'OPHTALMIC CONTACTOLOGIE  ·  CATALOGUE 2026'
          : 'OPHTALMIC CONTACTOLOGY  ·  2026 CATALOG',
        76,
        74
      );

      ctx.fillStyle = '#0e0e11';
      ctx.font = 'italic 400 66px "Cormorant Garamond", Georgia, serif';
      ctx.fillText(locale === 'fr' ? 'Sommaire' : 'Contents', 74, 150);

      ctx.fillStyle = 'rgba(14,14,17,0.14)';
      ctx.fillRect(74, 178, w - 168, 1.5);

      // Interactive chapter rows (spreads 1..5)
      const startY = 216;
      const rowH = 78;
      LENS_BOOK_SPREADS.forEach((sp, idx) => {
        const y = startY + idx * rowH;
        const isHover = surface.hoveredRow === idx;

        if (isHover) {
          ctx.fillStyle = 'rgba(140, 111, 59, 0.12)';
          ctx.fillRect(62, y - 10, w - 144, rowH - 8);
        }

        ctx.fillStyle = isHover ? '#8c6f3b' : 'rgba(140, 111, 59, 0.8)';
        ctx.font = '600 15px Inter, -apple-system, sans-serif';
        ctx.fillText(String(idx + 1).padStart(2, '0'), 78, y + 26);

        ctx.fillStyle = '#0e0e11';
        ctx.font = '400 34px "Cormorant Garamond", Georgia, serif';
        ctx.fillText(
          locale === 'fr' ? sp.labelFr : sp.labelEn,
          132,
          y + 30
        );

        ctx.fillStyle = 'rgba(14,14,17,0.52)';
        ctx.font = '400 14px Inter, -apple-system, sans-serif';
        ctx.fillText(
          `${sp.left.title}  ·  ${sp.right.title}`,
          132,
          y + 52
        );

        ctx.fillStyle = isHover ? '#0e0e11' : 'rgba(14,14,17,0.35)';
        ctx.font = '500 20px Inter, -apple-system, sans-serif';
        ctx.textAlign = 'right';
        ctx.fillText(isHover ? '→' : `p. ${String(idx * 2 + 3).padStart(2, '0')}`, w - 102, y + 34);
        ctx.textAlign = 'left';

        ctx.fillStyle = 'rgba(14,14,17,0.08)';
        ctx.fillRect(74, y + rowH - 12, w - 168, 1);
      });

      // Bottom hint
      ctx.fillStyle = 'rgba(14,14,17,0.5)';
      ctx.font = '400 14px Inter, -apple-system, sans-serif';
      ctx.fillText(
        locale === 'fr'
          ? 'Cliquez sur une gamme pour y accéder directement  ·  Flèches ← → ou glissez le bord'
          : 'Click any collection to jump directly  ·  Arrow keys ← → or drag page edge',
        76,
        h - 46
      );

      drawSpineShadow(ctx, 'left', false);
      texture.needsUpdate = true;
      surface.needsRedraw = false;
    },
    dispose() {
      texture.dispose();
    },
  };

  surface.redraw();
  return surface;
}

/**
 * Opening Editorial Right Page (Spread 0 Right)
 */
export function createEditorialSurface(locale: 'fr' | 'en'): LivePageSurface {
  const canvas = document.createElement('canvas');
  canvas.width = PAGE_PX_W;
  canvas.height = PAGE_PX_H;
  const ctx = canvas.getContext('2d')!;
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 8;

  const surface: LivePageSurface = {
    texture,
    kind: 'editorial',
    side: 'right',
    hovered: false,
    hoveredRow: -1,
    needsRedraw: true,
    redraw() {
      const w = PAGE_PX_W;
      const h = PAGE_PX_H;

      const grad = ctx.createLinearGradient(0, 0, w, h);
      grad.addColorStop(0, '#0d0e11');
      grad.addColorStop(1, '#181614');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);

      // Subtle champagne radial glow
      const rad = ctx.createRadialGradient(w * 0.65, h * 0.4, 20, w * 0.65, h * 0.4, 420);
      rad.addColorStop(0, 'rgba(214, 193, 147, 0.16)');
      rad.addColorStop(1, 'transparent');
      ctx.fillStyle = rad;
      ctx.fillRect(0, 0, w, h);

      ctx.strokeStyle = 'rgba(214, 193, 147, 0.25)';
      ctx.lineWidth = 1.5;
      ctx.strokeRect(72, 56, w - 132, h - 112);

      ctx.fillStyle = '#d6c193';
      ctx.font = '500 15px Inter, -apple-system, sans-serif';
      ctx.fillText(
        locale === 'fr' ? 'SAVOIR-FAIRE FRANÇAIS DEPUIS 1986' : 'FRENCH EXPERTISE SINCE 1986',
        110,
        136
      );

      ctx.fillStyle = '#ffffff';
      ctx.font = '400 62px "Cormorant Garamond", Georgia, serif';
      ctx.fillText(
        locale === 'fr' ? 'La haute précision' : 'High-precision',
        110,
        236
      );
      ctx.font = 'italic 400 64px "Cormorant Garamond", Georgia, serif';
      ctx.fillStyle = '#d6c193';
      ctx.fillText(
        locale === 'fr' ? 'au contact du regard.' : 'contactology.',
        110,
        308
      );

      ctx.fillStyle = 'rgba(246, 244, 239, 0.76)';
      ctx.font = '300 20px Inter, -apple-system, sans-serif';
      const lines =
        locale === 'fr'
          ? [
              'Explorez nos gammes de lentilles de contact : journalières,',
              'mensuelles Silicone-Hydrogel, biomimétiques, freination',
              'de la myopie et géométries sur mesure RX Universel.',
            ]
          : [
              'Explore our contact lens collections: daily disposable,',
              'monthly Silicone-Hydrogel, biomimetic comfort, myopia',
              'management, and bespoke RX Universel geometries.',
            ];
      lines.forEach((ln, i) => ctx.fillText(ln, 110, 388 + i * 34));

      // Three metrics
      const stats = [
        ['Dk/t 140', locale === 'fr' ? 'Oxygénation' : 'Oxygenation'],
        ['40 ans', locale === 'fr' ? 'D’indépendance' : 'Independence'],
        ['16:10', locale === 'fr' ? 'Vidéos au survol' : 'Hover videos'],
      ];
      stats.forEach(([val, lbl], i) => {
        const sx = 110 + i * 280;
        ctx.fillStyle = '#d6c193';
        ctx.font = '400 36px "Cormorant Garamond", Georgia, serif';
        ctx.fillText(val, sx, 560);
        ctx.fillStyle = 'rgba(246, 244, 239, 0.56)';
        ctx.font = '400 13px Inter, -apple-system, sans-serif';
        ctx.fillText(lbl.toUpperCase(), sx, 588);
      });

      drawSpineShadow(ctx, 'right', true);
      texture.needsUpdate = true;
      surface.needsRedraw = false;
    },
    dispose() {
      texture.dispose();
    },
  };

  surface.redraw();
  return surface;
}

/**
 * 16:10 Case Page with real contact lens box packshot + live video on hover!
 */
export function createCasePageSurface(
  caseData: BookCasePage,
  side: 'left' | 'right',
  locale: 'fr' | 'en'
): LivePageSurface {
  const canvas = document.createElement('canvas');
  canvas.width = PAGE_PX_W;
  canvas.height = PAGE_PX_H;
  const ctx = canvas.getContext('2d')!;
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 8;

  // Preload box packshot image
  const boxImg = new Image();
  boxImg.crossOrigin = 'anonymous';
  boxImg.src = caseData.boxImage;

  // Lazy video element (starts playing on hover!)
  const video = document.createElement('video');
  video.src = caseData.videoSrc;
  video.muted = true;
  video.loop = true;
  video.playsInline = true;
  video.preload = 'metadata';

  const surface: LivePageSurface = {
    texture,
    kind: 'case',
    side,
    caseData,
    video,
    boxImg,
    hovered: false,
    hoveredRow: -1,
    needsRedraw: true,
    redraw() {
      const w = PAGE_PX_W;
      const h = PAGE_PX_H;

      // Rich editorial background
      const grad = ctx.createLinearGradient(0, 0, w, h);
      grad.addColorStop(0, caseData.bgDark);
      grad.addColorStop(1, caseData.bgLight);
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);

      // Full-bleed case video background when ready
      if (video.readyState >= 2) {
        const vw = video.videoWidth || 16;
        const vh = video.videoHeight || 9;
        const scale = Math.max(w / vw, h / vh);
        const dw = vw * scale;
        const dh = vh * scale;
        ctx.save();
        ctx.globalAlpha = surface.hovered ? 0.88 : 0.42;
        ctx.drawImage(video, (w - dw) / 2, (h - dh) / 2, dw, dh);
        ctx.restore();
      }

      // Editorial gradient scrim for crisp legibility
      const scrim = ctx.createLinearGradient(0, 0, 0, h);
      scrim.addColorStop(0, 'rgba(6, 8, 12, 0.72)');
      scrim.addColorStop(0.42, 'rgba(6, 8, 12, 0.16)');
      scrim.addColorStop(1, 'rgba(6, 8, 12, 0.88)');
      ctx.fillStyle = scrim;
      ctx.fillRect(0, 0, w, h);

      // Top bar: Chapter & Family + Play indicator
      const padX = side === 'left' ? 68 : 88;
      ctx.fillStyle = caseData.accent;
      ctx.font = '600 14px Inter, -apple-system, sans-serif';
      ctx.fillText(
        `${caseData.chapterNum}  ·  ${
          locale === 'fr' ? caseData.familyFr : caseData.familyEn
        }`,
        padX,
        66
      );

      // Hover video status pill (top-right)
      const pillText = surface.hovered
        ? locale === 'fr'
          ? '● LECTURE VIDÉO'
          : '● PLAYING VIDEO'
        : locale === 'fr'
          ? '▶ SURVOLER POUR LIRE'
          : '▶ HOVER TO PLAY';
      ctx.font = '500 12px Inter, -apple-system, sans-serif';
      const pillW = ctx.measureText(pillText).width + 32;
      const pillX = w - padX - pillW;
      ctx.fillStyle = surface.hovered
        ? 'rgba(214, 193, 147, 0.92)'
        : 'rgba(10, 12, 16, 0.65)';
      ctx.beginPath();
      ctx.roundRect(pillX, 44, pillW, 32, 16);
      ctx.fill();
      ctx.fillStyle = surface.hovered ? '#0a0a0c' : '#f4efe4';
      ctx.fillText(pillText, pillX + 16, 64);

      // Real Contact Lens Box Packshot card floating cleanly in center-right
      if (boxImg.complete && boxImg.naturalWidth > 0) {
        const cardW = 360;
        const cardH = 260;
        const cardX = w - padX - cardW;
        const cardY = 178;

        ctx.save();
        ctx.fillStyle = 'rgba(255, 255, 255, 0.96)';
        ctx.shadowColor = 'rgba(0, 0, 0, 0.45)';
        ctx.shadowBlur = 32;
        ctx.shadowOffsetY = 14;
        ctx.beginPath();
        ctx.roundRect(cardX, cardY, cardW, cardH, 8);
        ctx.fill();
        ctx.restore();

        const ratio = Math.min(
          (cardW - 36) / boxImg.naturalWidth,
          (cardH - 36) / boxImg.naturalHeight
        );
        const iw = boxImg.naturalWidth * ratio;
        const ih = boxImg.naturalHeight * ratio;
        ctx.drawImage(
          boxImg,
          cardX + (cardW - iw) / 2,
          cardY + (cardH - ih) / 2,
          iw,
          ih
        );
      }

      // Bottom-left giant title & specs
      ctx.fillStyle = '#ffffff';
      ctx.font = 'italic 400 58px "Cormorant Garamond", Georgia, serif';
      ctx.fillText(caseData.title, padX, h - 134);

      ctx.fillStyle = 'rgba(246, 244, 239, 0.84)';
      ctx.font = '300 20px Inter, -apple-system, sans-serif';
      ctx.fillText(
        locale === 'fr' ? caseData.subtitleFr : caseData.subtitleEn,
        padX,
        h - 92
      );

      // Spec badge
      ctx.fillStyle = caseData.accent;
      ctx.font = '500 14px Inter, -apple-system, sans-serif';
      ctx.fillText(caseData.specBadge.toUpperCase(), padX, h - 52);

      drawSpineShadow(ctx, side, true);
      texture.needsUpdate = true;
      surface.needsRedraw = false;
    },
    dispose() {
      video.pause();
      video.removeAttribute('src');
      video.load();
      texture.dispose();
    },
  };

  boxImg.onload = () => {
    surface.needsRedraw = true;
  };
  video.onloadeddata = () => {
    surface.needsRedraw = true;
  };

  surface.redraw();
  return surface;
}

/**
 * Clean dark endpaper (inside back cover)
 */
export function createBackEndpaperSurface(locale: 'fr' | 'en'): LivePageSurface {
  const canvas = document.createElement('canvas');
  canvas.width = PAGE_PX_W;
  canvas.height = PAGE_PX_H;
  const ctx = canvas.getContext('2d')!;
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;

  const surface: LivePageSurface = {
    texture,
    kind: 'back',
    side: 'right',
    hovered: false,
    hoveredRow: -1,
    needsRedraw: true,
    redraw() {
      ctx.fillStyle = '#111113';
      ctx.fillRect(0, 0, PAGE_PX_W, PAGE_PX_H);
      ctx.fillStyle = '#d6c193';
      ctx.textAlign = 'center';
      ctx.font = 'italic 400 44px "Cormorant Garamond", Georgia, serif';
      ctx.fillText('Ophtalmic Compagnie', PAGE_PX_W / 2, PAGE_PX_H / 2 - 12);
      ctx.fillStyle = 'rgba(246, 244, 239, 0.55)';
      ctx.font = '400 15px Inter, -apple-system, sans-serif';
      ctx.fillText(
        locale === 'fr' ? 'FIN DU CATALOGUE CONTACTOLOGIE' : 'END OF CONTACTOLOGY CATALOG',
        PAGE_PX_W / 2,
        PAGE_PX_H / 2 + 30
      );
      ctx.textAlign = 'left';
      drawSpineShadow(ctx, 'right', true);
      texture.needsUpdate = true;
      surface.needsRedraw = false;
    },
    dispose() {
      texture.dispose();
    },
  };
  surface.redraw();
  return surface;
}
