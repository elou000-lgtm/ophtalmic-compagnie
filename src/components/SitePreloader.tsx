import { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

interface SitePreloaderProps {
  onDone?: () => void;
}

export function SitePreloader({ onDone }: SitePreloaderProps) {
  const [done, setDone] = useState(() => {
    if (typeof window === 'undefined') return true;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  const rootRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const exitingRef = useRef(false);

  const finish = useCallback(() => {
    document.body.style.overflow = '';
    setDone(true);
    onDone?.();
  }, [onDone]);

  const fadeOut = useCallback(() => {
    if (exitingRef.current) return;
    exitingRef.current = true;
    const root = rootRef.current;
    if (!root) {
      finish();
      return;
    }
    gsap.to(root, {
      opacity: 0,
      duration: 0.75,
      ease: 'power2.inOut',
      onComplete: finish,
    });
  }, [finish]);

  useEffect(() => {
    if (done) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const video = videoRef.current;
    if (video) {
      video.playbackRate = 2.6;
      void video.play().catch(() => {
        // Fallback if autoplay is blocked
        fadeOut();
      });
    }

    // Safety fallback so the preloader can never get stuck
    const fallbackTimer = window.setTimeout(fadeOut, 9000);

    return () => {
      window.clearTimeout(fallbackTimer);
      document.body.style.overflow = prevOverflow;
    };
  }, [done, fadeOut]);

  if (done) return null;

  return (
    <div ref={rootRef} className="site-preloader" aria-hidden="true">
      <video
        ref={videoRef}
        src="/videos/preloader.mp4?v=2"
        className="site-preloader-video"
        autoPlay
        muted
        playsInline
        preload="auto"
        onLoadedMetadata={(e) => {
          e.currentTarget.playbackRate = 2.6;
        }}
        onPlay={(e) => {
          e.currentTarget.playbackRate = 2.6;
        }}
        onEnded={fadeOut}
        onError={fadeOut}
      />
      <div className="site-preloader-overlay" aria-hidden="true" />
    </div>
  );
}
