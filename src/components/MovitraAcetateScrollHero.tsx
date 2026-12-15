import { useEffect, useRef } from 'react';
import { useLocale } from '../i18n/LocaleContext';

// Official Movitra FW26-27 Acetate scroll-driven sequence (229 frames sampled from 000..909)
const START_FRAME = 14; // Skip initial pure-black fade frames so frame silhouette is immediately visible
const TOTAL_FILES = 229;
const ACTIVE_COUNT = TOTAL_FILES - START_FRAME;

function frameUrl(idx: number) {
  return `/images/movitra/acetate-hero/frame-${String(idx).padStart(3, '0')}.jpg`;
}

export function MovitraAcetateScrollHero() {
  const { t } = useLocale();
  const containerRef = useRef<HTMLElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const imagesRef = useRef<Array<HTMLImageElement | null>>(new Array(TOTAL_FILES).fill(null));
  const animRef = useRef({
    target: START_FRAME,
    current: START_FRAME,
    lastDrawn: -1,
  });

  useEffect(() => {
    let cancelled = false;

    const drawFrame = (fileIdx: number) => {
      const canvas = canvasRef.current;
      const img = imagesRef.current[fileIdx];
      if (!canvas || !img || !img.complete || img.naturalWidth === 0) return;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const cw = Math.round(canvas.clientWidth * dpr);
      const ch = Math.round(canvas.clientHeight * dpr);
      if (cw === 0 || ch === 0) return;
      if (canvas.width !== cw || canvas.height !== ch) {
        canvas.width = cw;
        canvas.height = ch;
      }

      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      ctx.fillStyle = '#000000';
      ctx.fillRect(0, 0, cw, ch);

      // Cover fit exactly like movitra.com/collezione-prodotto/acetate/
      const imgRatio = img.naturalWidth / img.naturalHeight;
      const canvasRatio = cw / ch;
      let dw = cw;
      let dh = ch;
      if (canvasRatio > imgRatio) {
        dw = cw;
        dh = cw / imgRatio;
      } else {
        dh = ch;
        dw = ch * imgRatio;
      }
      const dx = (cw - dw) * 0.5;
      const dy = (ch - dh) * 0.5;
      ctx.drawImage(img, dx, dy, dw, dh);
      animRef.current.lastDrawn = fileIdx;
    };

    const loadFrame = (fileIdx: number) => {
      const img = new Image();
      img.decoding = 'async';
      img.src = frameUrl(fileIdx);
      img.onload = () => {
        if (cancelled) return;
        imagesRef.current[fileIdx] = img;
        if (fileIdx === START_FRAME && animRef.current.lastDrawn === -1) {
          drawFrame(START_FRAME);
        }
      };
    };

    // Load first visible frame immediately, then all frames progressively
    loadFrame(START_FRAME);
    for (let i = START_FRAME + 1; i < TOTAL_FILES; i++) {
      loadFrame(i);
    }

    let rafId = 0;
    const onResize = () => {
      animRef.current.lastDrawn = -1;
    };
    window.addEventListener('resize', onResize);

    const tick = () => {
      rafId = window.requestAnimationFrame(tick);
      const el = containerRef.current;
      if (!el) return;

      const rect = el.getBoundingClientRect();
      const totalScroll = Math.max(1, el.offsetHeight - window.innerHeight);
      const scrolled = Math.max(0, Math.min(totalScroll, -rect.top));
      const p = scrolled / totalScroll;

      const st = animRef.current;
      st.target = START_FRAME + p * (ACTIVE_COUNT - 1);
      st.current += (st.target - st.current) * 0.18;
      if (Math.abs(st.target - st.current) < 0.05) {
        st.current = st.target;
      }

      const idx = Math.max(START_FRAME, Math.min(TOTAL_FILES - 1, Math.round(st.current)));
      if (idx !== st.lastDrawn) {
        let drawIdx = idx;
        if (!imagesRef.current[drawIdx]) {
          for (let offset = 1; offset < 16; offset++) {
            if (idx - offset >= START_FRAME && imagesRef.current[idx - offset]) {
              drawIdx = idx - offset;
              break;
            }
            if (idx + offset < TOTAL_FILES && imagesRef.current[idx + offset]) {
              drawIdx = idx + offset;
              break;
            }
          }
        }
        drawFrame(drawIdx);
      }
    };

    rafId = window.requestAnimationFrame(tick);
    return () => {
      cancelled = true;
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  return (
    <section
      ref={containerRef}
      data-header-theme="dark"
      className="mvt-acetate-track"
      aria-label={t(
        'Séquence scroll-driven Movitra Acétate FW26-27',
        'Movitra Acetate FW26-27 scroll-driven sequence'
      )}
    >
      <div className="mvt-acetate-sticky">
        <canvas ref={canvasRef} className="mvt-acetate-canvas" />
      </div>

      <div className="mvt-acetate-cue" aria-hidden="true">
        <span className="mvt-acetate-cue-line" />
        <span className="mvt-acetate-cue-label">Scroll</span>
      </div>
    </section>
  );
}
