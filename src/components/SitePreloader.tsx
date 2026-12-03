import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

export function SitePreloader() {
  const [done, setDone] = useState(() => {
    if (typeof window === 'undefined') return true;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  const rootRef = useRef<HTMLDivElement>(null);
  const logoRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    if (done) return;
    const root = rootRef.current;
    const logo = logoRef.current;
    if (!root || !logo) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    gsap.set(logo, { opacity: 0, scale: 0.94, filter: 'blur(12px)' });

    const tl = gsap.timeline({
      onComplete: () => {
        document.body.style.overflow = prevOverflow;
        setDone(true);
      },
    });

    // 1. Pure optical focus-in of the Ophtalmic logo
    tl.to(
      logo,
      {
        opacity: 1,
        scale: 1,
        filter: 'blur(0px)',
        duration: 0.95,
        ease: 'power3.out',
      },
      0.1
    );

    // 2. Poised hold, then silky optical fade-out into the site
    tl.to(
      logo,
      {
        opacity: 0,
        scale: 1.03,
        filter: 'blur(6px)',
        duration: 0.48,
        ease: 'power2.inOut',
      },
      1.15
    );

    tl.to(
      root,
      {
        opacity: 0,
        duration: 0.75,
        ease: 'power2.inOut',
      },
      1.35
    );

    return () => {
      tl.kill();
      document.body.style.overflow = prevOverflow;
    };
  }, [done]);

  if (done) return null;

  return (
    <div ref={rootRef} className="site-preloader" aria-hidden="true">
      <div className="site-preloader-glow" />
      <img
        ref={logoRef}
        src="/images/brand/ophtalmic-logo-white.png?v=2"
        alt="Ophtalmic Compagnie"
        className="site-preloader-logo-pure"
      />
    </div>
  );
}
