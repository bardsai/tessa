import { useEffect, useRef } from 'react';
import { gsap } from '../lib/gsap';
import { prefersReducedMotion } from '../lib/gsap';

const GLYPHS = ['✦', '✧'];

export default function CursorTrail() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const isTouch = window.matchMedia('(pointer: coarse)').matches;
    if (isTouch) return;

    const dot = dotRef.current;
    const ring = ringRef.current;
    const container = containerRef.current;
    if (!dot || !ring) return;

    // Center the elements on cursor
    gsap.set([dot, ring], { xPercent: -50, yPercent: -50 });

    const dotX = gsap.quickSetter(dot, 'x', 'px');
    const dotY = gsap.quickSetter(dot, 'y', 'px');
    const ringX = gsap.quickTo(ring, 'x', { duration: 0.14, ease: 'power2.out' });
    const ringY = gsap.quickTo(ring, 'y', { duration: 0.14, ease: 'power2.out' });

    let lastSpawn = 0;

    const handleMove = (e: MouseEvent) => {
      dotX(e.clientX);
      dotY(e.clientY);
      ringX(e.clientX);
      ringY(e.clientY);

      if (prefersReducedMotion() || !container) return;
      const now = performance.now();
      if (now - lastSpawn < 85) return;
      lastSpawn = now;

      const spark = document.createElement('span');
      spark.className = 'cursor-spark';
      spark.textContent = GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
      spark.style.fontSize = `${9 + Math.random() * 7}px`;
      container.appendChild(spark);

      gsap.fromTo(
        spark,
        { x: e.clientX, y: e.clientY, opacity: 0.75, scale: 0.5 },
        {
          x: e.clientX + (Math.random() * 22 - 11),
          y: e.clientY - 22 - Math.random() * 16,
          opacity: 0,
          scale: 1,
          duration: 0.72,
          ease: 'power1.out',
          onComplete: () => spark.remove(),
        }
      );
    };

    const handleDocOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const isInteractive = !!target.closest('a, button, [data-cursor="hover"]');
      gsap.to(ring, {
        scale: isInteractive ? 1.6 : 1,
        opacity: isInteractive ? 0.6 : 1,
        duration: 0.2,
      });
    };

    window.addEventListener('mousemove', handleMove);
    document.addEventListener('mouseover', handleDocOver);

    return () => {
      window.removeEventListener('mousemove', handleMove);
      document.removeEventListener('mouseover', handleDocOver);
      if (container) container.innerHTML = '';
    };
  }, []);

  return (
    <>
      <div ref={dotRef} className="cursor-dot" aria-hidden="true" />
      <div ref={ringRef} className="cursor-ring" aria-hidden="true" />
      <div ref={containerRef} aria-hidden="true" />
    </>
  );
}
