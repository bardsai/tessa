import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap, prefersReducedMotion } from '../lib/gsap';

/**
 * Pins the wrapper and drags the track horizontally as the user scrolls
 * vertically through it (the classic GSAP "horizontal scroll" recipe).
 * Adds a subtle skew driven by scroll velocity so fast scrolling reads
 * as motion, not just a slide — settles back to 0 when scrolling stops.
 * On reduced motion / small screens it falls back to native horizontal
 * scroll (the .gallery-pin wrapper should have overflow-x:auto as a
 * fallback in that case — see the component for the conditional class).
 */
export function usePinnedGallery<W extends HTMLElement, T extends HTMLElement>() {
  const wrapperRef = useRef<W>(null);
  const trackRef = useRef<T>(null);

  useGSAP(() => {
    const wrapper = wrapperRef.current;
    const track = trackRef.current;
    if (!wrapper || !track || prefersReducedMotion()) return;
    if (window.innerWidth < 768) return; // let mobile scroll natively

    const getDistance = () => track.scrollWidth - window.innerWidth + 64;

    const tween = gsap.to(track, {
      x: () => -getDistance(),
      ease: 'none',
      scrollTrigger: {
        trigger: wrapper,
        start: 'top top',
        end: () => `+=${getDistance()}`,
        scrub: true,
        pin: true,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          const velocity = self.getVelocity() / 1000;
          const skew = gsap.utils.clamp(-8, 8, velocity * -1);
          gsap.to(track, { skewX: skew, duration: 0.4, overwrite: true });
        },
        onLeave: () => gsap.to(track, { skewX: 0, duration: 0.3 }),
        onLeaveBack: () => gsap.to(track, { skewX: 0, duration: 0.3 }),
      },
    });

    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
    };
  }, []);

  return { wrapperRef, trackRef };
}
