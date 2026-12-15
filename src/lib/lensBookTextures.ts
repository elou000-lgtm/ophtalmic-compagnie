import * as THREE from 'three';

/**
 * Procedural lacquered black oak wood-grain textures (color + bump + roughness)
 */
export function createBlackOakTextures() {
  const w = 1024;
  const h = 1024;
  const colorCanvas = document.createElement('canvas');
  colorCanvas.width = w;
  colorCanvas.height = h;
  const ctx = colorCanvas.getContext('2d')!;

  const bumpCanvas = document.createElement('canvas');
  bumpCanvas.width = w;
  bumpCanvas.height = h;
  const bCtx = bumpCanvas.getContext('2d')!;

  // Base deep lacquered ebony oak
  ctx.fillStyle = '#0e0d0c';
  ctx.fillRect(0, 0, w, h);

  bCtx.fillStyle = '#808080';
  bCtx.fillRect(0, 0, w, h);

  // Horizontal oak grain bands + fine pores
  for (let y = 0; y < h; y += 2) {
    const wave = Math.sin(y * 0.028) * 0.5 + Math.sin(y * 0.11) * 0.3 + Math.cos(y * 0.007) * 0.2;
    const lum = Math.round(13 + wave * 6 + (Math.random() - 0.5) * 4);
    ctx.fillStyle = `rgb(${lum + 2}, ${lum + 1}, ${lum})`;
    ctx.fillRect(0, y, w, 2);

    const bLum = Math.round(128 + wave * 28 + (Math.random() - 0.5) * 20);
    bCtx.fillStyle = `rgb(${bLum}, ${bLum}, ${bLum})`;
    bCtx.fillRect(0, y, w, 2);
  }

  // Fine dark wood fiber streaks
  for (let i = 0; i < 650; i++) {
    const x = Math.random() * w;
    const y = Math.random() * h;
    const len = 40 + Math.random() * 220;
    const alpha = 0.08 + Math.random() * 0.16;
    ctx.fillStyle = Math.random() > 0.45 ? `rgba(28, 25, 22, ${alpha})` : `rgba(4, 4, 4, ${alpha})`;
    ctx.fillRect(x, y, len, 1 + Math.random() * 1.5);

    bCtx.fillStyle = `rgba(65, 65, 65, ${alpha * 1.4})`;
    bCtx.fillRect(x, y, len, 1.2);
  }

  const map = new THREE.CanvasTexture(colorCanvas);
  map.wrapS = THREE.RepeatWrapping;
  map.wrapT = THREE.RepeatWrapping;
  map.repeat.set(2.4, 1.8);
  map.colorSpace = THREE.SRGBColorSpace;

  const bumpMap = new THREE.CanvasTexture(bumpCanvas);
  bumpMap.wrapS = THREE.RepeatWrapping;
  bumpMap.wrapT = THREE.RepeatWrapping;
  bumpMap.repeat.set(2.4, 1.8);

  return { map, bumpMap };
}

/**
 * Matte-black linen bookbinding hardcover with champagne-gold foil embossing
 */
export function createHardcoverTexture(locale: 'fr' | 'en'): THREE.CanvasTexture {
  const w = 1024;
  const h = 640; // 16:10
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d')!;

  // Matte obsidian linen base
  const grad = ctx.createLinearGradient(0, 0, w, h);
  grad.addColorStop(0, '#141416');
  grad.addColorStop(0.5, '#0c0c0e');
  grad.addColorStop(1, '#121113');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, w, h);

  // Fine linen cross-hatch texture
  ctx.strokeStyle = 'rgba(255,255,255,0.025)';
  ctx.lineWidth = 1;
  for (let x = 0; x < w; x += 4) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, h);
    ctx.stroke();
  }
  for (let y = 0; y < h; y += 4) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(w, y);
    ctx.stroke();
  }

  // Spine binding crease on left edge
  const spineGrad = ctx.createLinearGradient(0, 0, 56, 0);
  spineGrad.addColorStop(0, 'rgba(0,0,0,0.75)');
  spineGrad.addColorStop(0.45, 'rgba(255,255,255,0.06)');
  spineGrad.addColorStop(0.65, 'rgba(0,0,0,0.45)');
  spineGrad.addColorStop(1, 'transparent');
  ctx.fillStyle = spineGrad;
  ctx.fillRect(0, 0, 56, h);

  // Subtle gold hairline border frame
  ctx.strokeStyle = 'rgba(214, 193, 147, 0.32)';
  ctx.lineWidth = 1.5;
  ctx.strokeRect(78, 52, w - 122, h - 104);

  // Gold foil eyebrow
  ctx.fillStyle = '#d6c193';
  ctx.font = '500 18px Inter, -apple-system, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('O P H T A L M I C   C O M P A G N I E', w * 0.52, 165);

  // Horizontal hairline rule
  ctx.fillStyle = 'rgba(214, 193, 147, 0.5)';
  ctx.fillRect(w * 0.52 - 44, 194, 88, 1.5);

  // Main embossed serif title
  ctx.fillStyle = '#f4efe4';
  ctx.font = 'italic 400 72px "Cormorant Garamond", Georgia, serif';
  ctx.fillText(locale === 'fr' ? 'Contactologie' : 'Contactology', w * 0.52, 315);

  ctx.fillStyle = '#d6c193';
  ctx.font = '400 22px Inter, -apple-system, sans-serif';
  ctx.fillText(
    locale === 'fr'
      ? 'CATALOGUE INTERACTIF DES GAMMES'
      : 'INTERACTIVE LENS COLLECTION',
    w * 0.52,
    378
  );

  // Bottom edition stamp
  ctx.fillStyle = 'rgba(214, 193, 147, 0.65)';
  ctx.font = '400 15px Inter, -apple-system, sans-serif';
  ctx.fillText('PARIS  ·  1986 — 2026', w * 0.52, h - 98);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  return tex;
}

/**
 * Latte art cappuccino foam texture
 */
export function createLatteArtTexture(): THREE.CanvasTexture {
  const size = 256;
  const c = document.createElement('canvas');
  c.width = size;
  c.height = size;
  const ctx = c.getContext('2d')!;

  const rad = ctx.createRadialGradient(128, 128, 12, 128, 128, 128);
  rad.addColorStop(0, '#c28d57');
  rad.addColorStop(0.7, '#996234');
  rad.addColorStop(1, '#6d411f');
  ctx.fillStyle = rad;
  ctx.fillRect(0, 0, size, size);

  // Creamy heart foam
  ctx.save();
  ctx.translate(128, 134);
  ctx.fillStyle = '#f5eadb';
  ctx.beginPath();
  ctx.moveTo(0, 48);
  ctx.bezierCurveTo(-58, 14, -64, -44, -22, -46);
  ctx.bezierCurveTo(-4, -46, 0, -24, 0, -24);
  ctx.bezierCurveTo(0, -24, 4, -46, 22, -46);
  ctx.bezierCurveTo(64, -44, 58, 14, 0, 48);
  ctx.closePath();
  ctx.fill();

  // Inner subtle rosetta swirl
  ctx.strokeStyle = 'rgba(153, 98, 52, 0.35)';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.arc(0, -10, 22, 0.2, Math.PI - 0.2);
  ctx.stroke();
  ctx.restore();

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * Ophtalmic Compagnie business card texture
 */
export function createBusinessCardTexture(): THREE.CanvasTexture {
  const w = 512;
  const h = 300;
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const ctx = c.getContext('2d')!;

  ctx.fillStyle = '#f6f3ec';
  ctx.fillRect(0, 0, w, h);

  ctx.strokeStyle = 'rgba(140, 111, 59, 0.35)';
  ctx.lineWidth = 2;
  ctx.strokeRect(18, 18, w - 36, h - 36);

  ctx.fillStyle = '#0e0e11';
  ctx.font = '600 28px Inter, -apple-system, sans-serif';
  ctx.fillText('OPHTALMIC', 42, 92);

  ctx.fillStyle = '#8c6f3b';
  ctx.font = '500 13px Inter, -apple-system, sans-serif';
  ctx.fillText('C O M P A G N I E  ·  P A R I S', 42, 118);

  ctx.fillStyle = 'rgba(14, 14, 17, 0.58)';
  ctx.font = '400 13px Inter, -apple-system, sans-serif';
  ctx.fillText('Division Contactologie', 42, 210);
  ctx.fillText('ophtalmic-compagnie.fr', 42, 234);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}
