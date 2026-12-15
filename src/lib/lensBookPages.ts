import * as THREE from 'three';
import {
  LENS_BOOK_SPREADS,
  type BookCasePage,
} from '../data/lensBookSpreads';

const PAGE_PX_W = 1440;
const PAGE_PX_H = 900; // Exact 16:10 high-DPI

export interface LivePageSurface {
  texture: THREE.CanvasTexture;
  kind: 'sommaire' | 'editorial' | 'case' | 'back';
  side: 'left' | 'right';
  caseData?: BookCasePage;
  video?: HTMLVideoElement;
  boxImg?: HTMLImageElement;
  hovered: boolean;
  hoveredRow: number;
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
  const band = 120;
  const gx = side === 'left' ? w : 0;
  const gEnd = side === 'left' ? w - band : band;
  const g = ctx.createLinearGradient(gx, 0, gEnd, 0);
  g.addColorStop(0, dark ? 'rgba(0,0,0,0.78)' : 'rgba(14,12,10,0.34)');
  g.addColorStop(0.28, dark ? 'rgba(0,0,0,0.34)' : 'rgba(14,12,10,0.12)');
  g.addColorStop(0.6, dark ? 'rgba(0,0,0,0.08)' : 'rgba(14,12,10,0.03)');
  g.addColorStop(1, 'transparent');
  ctx.fillStyle = g;
  ctx.fillRect(side === 'left' ? w - band : 0, 0, band, h);

  // Subtle glossy coated-paper highlight near spine curve
  const hl = ctx.createLinearGradient(
    side === 'left' ? w - 160 : 40,
    0,
    side === 'left' ? w - 40 : 160,
    0
  );
  hl.addColorStop(0, 'transparent');
  hl.addColorStop(0.5, 'rgba(255,255,255,0.06)');
  hl.addColorStop(1, 'transparent');
  ctx.fillStyle = hl;
  ctx.fillRect(side === 'left' ? w - 160 : 40, 0, 120, h);
}

/**
 * Interactive Table of Contents (Sommaire) — Left Page of Spread 0
 */
export function createSommaireSurface(locale: 'fr' | 'en'): LivePageSurface {
  const canvas = document.createElement('canvas');
  canvas.width = PAGE_PX_W;
  canvas.height = PAGE_PX_H;
  const ctx = canvas.getContext('2d')!;
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 16;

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

      // Warm museum coated paper
      const bg = ctx.createLinearGradient(0, 0, w, h);
      bg.addColorStop(0, '#f8f4ec');
      bg.addColorStop(1, '#eee8dc');
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, w, h);

      // Top metadata line
      ctx.fillStyle = '#8c6f3b';
      ctx.font = '600 18px Inter, -apple-system, sans-serif';
      ctx.fillText(
        locale === 'fr'
          ? 'OPHTALMIC CONTACTOLOGIE  ·  CATALOGUE 2026'
          : 'OPHTALMIC CONTACTOLOGY  ·  2026 CATALOG',
        92,
        94
      );

      ctx.fillStyle = '#0e0e11';
      ctx.font = 'italic 400 88px "Cormorant Garamond", Georgia, serif';
      ctx.fillText(locale === 'fr' ? 'Sommaire' : 'Contents', 88, 192);

      ctx.fillStyle = 'rgba(14,14,17,0.16)';
      ctx.fillRect(92, 226, w - 210, 1.5);

      // Interactive chapter rows (spreads 1..5)
      const startY = 270;
      const rowH = 104;
      LENS_BOOK_SPREADS.forEach((sp, idx) => {
        const y = startY + idx * rowH;
        const isHover = surface.hoveredRow === idx;

        if (isHover) {
          ctx.fillStyle = 'rgba(140, 111, 59, 0.13)';
          ctx.beginPath();
          ctx.roundRect(74, y - 10, w - 178, rowH - 10, 8);
          ctx.fill();
        }

        // Accent color dot
        ctx.fillStyle = sp.left.accent;
        ctx.beginPath();
        ctx.arc(102, y + 34, isHover ? 7 : 5, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = isHover ? '#8c6f3b' : 'rgba(140, 111, 59, 0.85)';
        ctx.font = '600 18px Inter, -apple-system, sans-serif';
        ctx.fillText(String(idx + 1).padStart(2, '0'), 124, y + 40);

        ctx.fillStyle = '#0e0e11';
        ctx.font = '400 44px "Cormorant Garamond", Georgia, serif';
        ctx.fillText(locale === 'fr' ? sp.labelFr : sp.labelEn, 178, y + 42);

        ctx.fillStyle = 'rgba(14,14,17,0.56)';
        ctx.font = '400 18px Inter, -apple-system, sans-serif';
        ctx.fillText(`${sp.left.title}  ·  ${sp.right.title}`, 178, y + 70);

        ctx.fillStyle = isHover ? '#0e0e11' : 'rgba(14,14,17,0.38)';
        ctx.font = '500 24px Inter, -apple-system, sans-serif';
        ctx.textAlign = 'right';
        ctx.fillText(
          isHover ? '→' : `p. ${String(idx * 2 + 3).padStart(2, '0')}`,
          w - 130,
          y + 44
        );
        ctx.textAlign = 'left';

        ctx.fillStyle = 'rgba(14,14,17,0.09)';
        ctx.fillRect(92, y + rowH - 14, w - 210, 1);
      });

      // Bottom hint
      ctx.fillStyle = 'rgba(14,14,17,0.52)';
      ctx.font = '400 17px Inter, -apple-system, sans-serif';
      ctx.fillText(
        locale === 'fr'
          ? 'Cliquez sur une gamme pour y accéder directement  ·  Flèches ← → ou glissez le bord'
          : 'Click any collection to jump directly  ·  Arrow keys ← → or drag page edge',
        92,
        h - 56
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
  texture.anisotropy = 16;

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
      grad.addColorStop(0, '#0a0b0e');
      grad.addColorStop(0.6, '#141312');
      grad.addColorStop(1, '#1d1812');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);

      // Warm golden radial light pool
      const rad = ctx.createRadialGradient(w * 0.68, h * 0.36, 20, w * 0.68, h * 0.36, 560);
      rad.addColorStop(0, 'rgba(214, 193, 147, 0.22)');
      rad.addColorStop(0.55, 'rgba(214, 193, 147, 0.06)');
      rad.addColorStop(1, 'transparent');
      ctx.fillStyle = rad;
      ctx.fillRect(0, 0, w, h);

      ctx.strokeStyle = 'rgba(214, 193, 147, 0.24)';
      ctx.lineWidth = 1.5;
      ctx.strokeRect(92, 68, w - 168, h - 136);

      ctx.fillStyle = '#d6c193';
      ctx.font = '600 18px Inter, -apple-system, sans-serif';
      ctx.fillText(
        locale === 'fr'
          ? 'SAVOIR-FAIRE FRANÇAIS DEPUIS 1986'
          : 'FRENCH EXPERTISE SINCE 1986',
        140,
        166
      );

      ctx.fillStyle = '#ffffff';
      ctx.font = '400 84px "Cormorant Garamond", Georgia, serif';
      ctx.fillText(
        locale === 'fr' ? 'La haute précision' : 'High-precision',
        140,
        292
      );
      ctx.font = 'italic 400 86px "Cormorant Garamond", Georgia, serif';
      ctx.fillStyle = '#d6c193';
      ctx.fillText(
        locale === 'fr' ? 'au contact du regard.' : 'contactology.',
        140,
        384
      );

      ctx.fillStyle = 'rgba(246, 244, 239, 0.78)';
      ctx.font = '300 25px Inter, -apple-system, sans-serif';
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
      lines.forEach((ln, i) => ctx.fillText(ln, 140, 488 + i * 44));

      // Three metrics
      const stats = [
        ['Dk/t 140', locale === 'fr' ? 'Oxygénation' : 'Oxygenation'],
        ['40 ans', locale === 'fr' ? 'D’indépendance' : 'Independence'],
        ['16:10', locale === 'fr' ? 'Vidéos au survol' : 'Hover videos'],
      ];
      stats.forEach(([val, lbl], i) => {
        const sx = 140 + i * 355;
        ctx.fillStyle = '#d6c193';
        ctx.font = '400 48px "Cormorant Garamond", Georgia, serif';
        ctx.fillText(val, sx, 718);
        ctx.fillStyle = 'rgba(246, 244, 239, 0.56)';
        ctx.font = '500 15px Inter, -apple-system, sans-serif';
        ctx.fillText(lbl.toUpperCase(), sx, 752);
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
 * Magazine-grade 16:10 Case Page with full-bleed hover video + floating lens box podium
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
  texture.anisotropy = 16;

  const boxImg = new Image();
  boxImg.crossOrigin = 'anonymous';
  boxImg.src = caseData.boxImage;

  const video = document.createElement('video');
  video.src = caseData.videoSrc;
  video.muted = true;
  video.loop = true;
  video.playsInline = true;
  video.preload = 'auto';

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
      const padX = side === 'left' ? 84 : 112;

      // Rich full-bleed editorial gradient backdrop
      const grad = ctx.createLinearGradient(0, 0, w, h);
      grad.addColorStop(0, caseData.bgDark);
      grad.addColorStop(1, caseData.bgLight);
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);

      // Full-bleed case video frame (crisp still when idle, vivid motion on hover!)
      if (video.readyState >= 2) {
        const vw = video.videoWidth || 16;
        const vh = video.videoHeight || 9;
        const scale = Math.max(w / vw, h / vh);
        const dw = vw * scale;
        const dh = vh * scale;
        ctx.save();
        ctx.globalAlpha = surface.hovered ? 0.94 : 0.62;
        ctx.drawImage(video, (w - dw) / 2, (h - dh) / 2, dw, dh);
        ctx.restore();
      }

      // Dramatic cinematic vignette scrim
      const scrim = ctx.createLinearGradient(0, 0, 0, h);
      scrim.addColorStop(0, 'rgba(5, 7, 10, 0.72)');
      scrim.addColorStop(0.38, 'rgba(5, 7, 10, 0.14)');
      scrim.addColorStop(0.68, 'rgba(5, 7, 10, 0.34)');
      scrim.addColorStop(1, 'rgba(5, 7, 10, 0.92)');
      ctx.fillStyle = scrim;
      ctx.fillRect(0, 0, w, h);

      // Subtle colored studio rim glow behind the box
      const glow = ctx.createRadialGradient(
        w - padX - 240,
        h * 0.44,
        20,
        w - padX - 240,
        h * 0.44,
        360
      );
      glow.addColorStop(0, `${caseData.accent}44`);
      glow.addColorStop(1, 'transparent');
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, w, h);

      // Top bar: Chapter & Family
      ctx.fillStyle = caseData.accent;
      ctx.font = '600 17px Inter, -apple-system, sans-serif';
      ctx.fillText(
        `${caseData.chapterNum}  ·  ${
          locale === 'fr' ? caseData.familyFr : caseData.familyEn
        }`,
        padX,
        80
      );

      // Top-right glossy pill indicator (like the reference!)
      const pillText = surface.hovered
        ? locale === 'fr'
          ? '● VIDÉO EN LECTURE'
          : '● PLAYING VIDEO'
        : locale === 'fr'
          ? '▶ SURVOLER POUR LIRE'
          : '▶ HOVER TO PLAY';
      ctx.font = '600 14px Inter, -apple-system, sans-serif';
      const pillW = ctx.measureText(pillText).width + 40;
      const pillX = w - padX - pillW;
      ctx.fillStyle = surface.hovered
        ? '#ffffff'
        : 'rgba(10, 12, 16, 0.72)';
      ctx.beginPath();
      ctx.roundRect(pillX, 52, pillW, 40, 20);
      ctx.fill();
      ctx.fillStyle = surface.hovered ? '#0a0a0c' : '#f4efe4';
      ctx.fillText(pillText, pillX + 20, 77);

      // Real Contact Lens Box presented in a crisp museum showcase card
      if (boxImg.complete && boxImg.naturalWidth > 0) {
        const cardW = 470;
        const cardH = 335;
        const cardX = w - padX - cardW;
        const cardY = 205;

        ctx.save();
        ctx.fillStyle = 'rgba(255, 255, 255, 0.97)';
        ctx.shadowColor = 'rgba(0, 0, 0, 0.55)';
        ctx.shadowBlur = 46;
        ctx.shadowOffsetY = 20;
        ctx.beginPath();
        ctx.roundRect(cardX, cardY, cardW, cardH, 14);
        ctx.fill();
        ctx.restore();

        const ratio = Math.min(
          (cardW - 44) / boxImg.naturalWidth,
          (cardH - 44) / boxImg.naturalHeight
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

      // Monumental magazine serif title at bottom-left
      ctx.fillStyle = '#ffffff';
      ctx.font = 'italic 400 78px "Cormorant Garamond", Georgia, serif';
      ctx.fillText(caseData.title, padX, h - 164);

      ctx.fillStyle = 'rgba(246, 244, 239, 0.88)';
      ctx.font = '300 25px Inter, -apple-system, sans-serif';
      ctx.fillText(
        locale === 'fr' ? caseData.subtitleFr : caseData.subtitleEn,
        padX,
        h - 110
      );

      // Spec badge bottom-left
      ctx.fillStyle = caseData.accent;
      ctx.font = '600 17px Inter, -apple-system, sans-serif';
      ctx.fillText(caseData.specBadge.toUpperCase(), padX, h - 60);

      // Crisp rounded CTA pill bottom-right (matching reference aesthetic)
      const ctaLabel = locale === 'fr' ? 'Ophtalmic Contactologie' : 'Ophtalmic Contactology';
      ctx.font = '500 15px Inter, -apple-system, sans-serif';
      const ctaW = ctx.measureText(ctaLabel).width + 38;
      const ctaX = w - padX - ctaW;
      ctx.fillStyle = 'rgba(255, 255, 255, 0.14)';
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.34)';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.roundRect(ctaX, h - 92, ctaW, 42, 21);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#ffffff';
      ctx.fillText(ctaLabel, ctaX + 19, h - 66);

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
  video.onloadedmetadata = () => {
    try {
      video.currentTime = Math.min(0.8, (video.duration || 1) * 0.15);
    } catch {
      // ignore
    }
  };
  video.onseeked = () => {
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
      ctx.font = 'italic 400 58px "Cormorant Garamond", Georgia, serif';
      ctx.fillText('Ophtalmic Compagnie', PAGE_PX_W / 2, PAGE_PX_H / 2 - 14);
      ctx.fillStyle = 'rgba(246, 244, 239, 0.58)';
      ctx.font = '500 18px Inter, -apple-system, sans-serif';
      ctx.fillText(
        locale === 'fr'
          ? 'FIN DU CATALOGUE CONTACTOLOGIE'
          : 'END OF CONTACTOLOGY CATALOG',
        PAGE_PX_W / 2,
        PAGE_PX_H / 2 + 40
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
