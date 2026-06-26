import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap, prefersReducedMotion } from '../lib/gsap';

interface RevealOptions {
  /** CSS selector for the children to reveal, relative to the container */
  selector: string;
  y?: number;
  stagger?: number;
}

/**
 * Fades + slides a group of children up, staggered, as the container
 * scrolls into view. Use one of these per "grid" of cards/rows
 * (stat tiles, guild cards, writing rows) rather than one per child —
 * that's what gives the staggered "arriving together" feel.
 */
export function useRevealGroup<T extends HTMLElement>({
  selector,
  y = 36,
  stagger = 0.08,
}: RevealOptions) {
  const ref = useRef<T>(null);

  useGSAP(() => {
    const container = ref.current;
    if (!container) return;
    const items = container.querySelectorAll(selector);
    if (!items.length) return;

    if (prefersReducedMotion()) {
      gsap.set(items, { opacity: 1, y: 0 });
      return;
    }

    const tween = gsap.from(items, {
      y,
      opacity: 0,
      duration: 0.8,
      ease: 'power3.out',
      stagger,
      scrollTrigger: {
        trigger: container,
        start: 'top 82%',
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
