import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap, prefersReducedMotion } from '../lib/gsap';

interface ProximityOptions {
  selector: string;
  radius?: number;
  maxScale?: number;
}

/**
 * Scales up children of the container as the cursor gets close to them,
 * easing back to 1 as it moves away. Good for grids of cards where you
 * want the grid to feel alive without a hover state on each card alone.
 */
export function useProximityScale<T extends HTMLElement>({
  selector,
  radius = 220,
  maxScale = 1.06,
}: ProximityOptions) {
  const ref = useRef<T>(null);

  useGSAP(() => {
    const container = ref.current;
    if (!container || prefersReducedMotion()) return;
    const items = Array.from(container.querySelectorAll<HTMLElement>(selector));
    if (!items.length) return;

    const scalers = items.map((item) =>
      gsap.quickTo(item, 'scale', { duration: 0.35, ease: 'power2' })
    );

    const handleMove = (e: MouseEvent) => {
      items.forEach((item, i) => {
        const rect = item.getBoundingClientRect();
        const cx = rect.left + rect.width / 2;
        const cy = rect.top + rect.height / 2;
        const dist = Math.hypot(e.clientX - cx, e.clientY - cy);
        const falloff = Math.max(0, 1 - dist / radius);
        scalers[i](1 + falloff * (maxScale - 1));
      });
    };

    const handleLeave = () => {
      scalers.forEach((scaler) => scaler(1));
    };

    container.addEventListener('mousemove', handleMove);
    container.addEventListener('mouseleave', handleLeave);

    return () => {
      container.removeEventListener('mousemove', handleMove);
      container.removeEventListener('mouseleave', handleLeave);
    };
  }, []);

  return ref;
}
