import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap, prefersReducedMotion } from '../lib/gsap';

/**
 * Counts a number up from 0 to the element's data-count value once it
 * scrolls into view. Formats with commas. If reduced motion is preferred,
 * it jumps straight to the final value.
 */
export function useCountUp<T extends HTMLElement>() {
  const ref = useRef<T>(null);

  useGSAP(() => {
    const el = ref.current;
    if (!el) return;
    const target = Number(el.dataset.count ?? el.textContent ?? 0);
    if (!target) return;

    if (prefersReducedMotion()) {
      el.textContent = target.toLocaleString();
      return;
    }

    const counter = { value: 0 };
    const tween = gsap.to(counter, {
      value: target,
      duration: 1.6,
      ease: 'power1.out',
      onUpdate: () => {
        el.textContent = Math.round(counter.value).toLocaleString();
      },
      scrollTrigger: {
        trigger: el,
        start: 'top 85%',
        once: true,
      },
    });

    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
    };
  }, []);

  return ref;
}
