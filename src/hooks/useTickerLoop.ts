import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap, prefersReducedMotion } from '../lib/gsap';

/**
 * Loops the ticker track infinitely to the left. Expects the track's
 * content to be rendered TWICE in the JSX (back to back) so that the
 * -50% loop point lines up seamlessly. Pauses on hover.
 */
export function useTickerLoop<T extends HTMLElement>(duration = 22) {
  const ref = useRef<T>(null);

  useGSAP(() => {
    const el = ref.current;
    if (!el) return;

    if (prefersReducedMotion()) return;

    const tween = gsap.to(el, {
      xPercent: -50,
      duration,
      ease: 'none',
      repeat: -1,
    });

    const pause = () => tween.pause();
    const resume = () => tween.resume();
    el.addEventListener('mouseenter', pause);
    el.addEventListener('mouseleave', resume);

    return () => {
      el.removeEventListener('mouseenter', pause);
      el.removeEventListener('mouseleave', resume);
      tween.kill();
    };
  }, []);

  return ref;
}
