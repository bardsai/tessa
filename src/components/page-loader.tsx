import { useRef, useEffect } from 'react';
import { gsap } from '../lib/gsap';

interface PageLoaderProps {
  onComplete: () => void;
}

/*
  Ghost T mark — same as nav logo, reproduced here to avoid import coupling
  between loader (mounts first) and nav (loaded after).
*/
const LoaderMark = () => (
  <svg viewBox="0 0 28 33" width="28" height="33" aria-hidden="true">
    <defs>
      <linearGradient id="ldr-fill" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%"   stopColor="var(--color-bone)" stopOpacity="1"   />
        <stop offset="52%"  stopColor="var(--color-bone)" stopOpacity="1"   />
        <stop offset="78%"  stopColor="var(--color-bone)" stopOpacity="0.2" />
        <stop offset="100%" stopColor="var(--color-bone)" stopOpacity="0"   />
      </linearGradient>
      <linearGradient id="ldr-stroke" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="40%"  stopColor="var(--color-violet)" stopOpacity="0"   />
        <stop offset="72%"  stopColor="var(--color-violet)" stopOpacity="0.6" />
        <stop offset="100%" stopColor="var(--color-orchid)" stopOpacity="0.9" />
      </linearGradient>
    </defs>
    <path d="M0 0H28V7H18V33H10V7H0Z" fill="url(#ldr-fill)" />
    <path d="M0 0H28V7H18V33H10V7H0Z" fill="none" stroke="url(#ldr-stroke)" strokeWidth="1.5" />
  </svg>
);

export default function PageLoader({ onComplete }: PageLoaderProps) {
  const topRef     = useRef<HTMLDivElement>(null);
  const bottomRef  = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const counterRef = useRef<HTMLSpanElement>(null);
  const barRef     = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const top     = topRef.current;
    const bottom  = bottomRef.current;
    const content = contentRef.current;
    const counter = counterRef.current;
    const bar     = barRef.current;
    if (!top || !bottom || !content || !counter || !bar) return;

    // Establish initial states
    gsap.set(content, { opacity: 0, y: 24 });
    gsap.set(bar,     { scaleX: 0, transformOrigin: 'left center' });
    gsap.set([top, bottom], { yPercent: 0 });

    const obj = { val: 0 };

    const tl = gsap.timeline({ onComplete });

    tl
      // ── Enter ──────────────────────────────────────────────
      .to(content, { opacity: 1, y: 0, duration: 0.5, ease: 'power3.out' }, 0)
      .to(bar,     { scaleX: 1,       duration: 1.7, ease: 'power2.inOut' }, 0.1)
      .to(obj,     {
        val:      100,
        duration: 1.7,
        ease:     'power2.inOut',
        onUpdate() {
          counter.textContent = String(Math.floor(obj.val)).padStart(3, '0');
        },
      }, 0.1)

      // ── Hold at 100 (0.4s gap before next tween) ──────────
      .to(content, { opacity: 0, y: -16, duration: 0.28, ease: 'power3.in' }, '+=0.4')

      // ── Split exit ─────────────────────────────────────────
      .to(top,    { yPercent: -100, duration: 0.7, ease: 'expo.inOut' }, '-=0.1')
      .to(bottom, { yPercent:  100, duration: 0.7, ease: 'expo.inOut' }, '<');

    return () => { tl.kill(); };
  }, [onComplete]);

  return (
    <div aria-hidden="true" style={{ position: 'fixed', inset: 0, zIndex: 9999 }}>

      {/* Top half panel */}
      <div
        ref={topRef}
        style={{
          position: 'fixed', top: 0, left: 0,
          width: '100%', height: '50%',
          background: 'var(--color-ink)',
          zIndex: 9999,
        }}
      />

      {/* Bottom half panel */}
      <div
        ref={bottomRef}
        style={{
          position: 'fixed', top: '50%', left: 0,
          width: '100%', height: '50%',
          background: 'var(--color-ink)',
          zIndex: 9999,
        }}
      />

      {/* Centered content (above panels) */}
      <div
        ref={contentRef}
        style={{
          position: 'fixed', inset: 0,
          zIndex: 10000,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '10px',
          pointerEvents: 'none',
        }}
      >
        <LoaderMark />

        <span
          ref={counterRef}
          style={{
            fontFamily:    'var(--font-display)',
            fontWeight:    900,
            fontSize:      'clamp(88px, 16vw, 180px)',
            lineHeight:    1,
            letterSpacing: '-0.04em',
            color:         'var(--color-bone)',
            marginTop:     '4px',
          }}
        >
          000
        </span>

        <span
          style={{
            fontFamily:    'var(--font-mono)',
            fontSize:      '11px',
            letterSpacing: '0.18em',
            textTransform: 'uppercase',
            color:         'var(--color-bone-dim)',
            opacity:        0.5,
          }}
        >
          @tessara_c · loading
        </span>
      </div>

      {/* Progress bar — attached to the bottom of the screen, inside content so it fades with it */}
      <div
        ref={barRef}
        style={{
          position:        'fixed',
          bottom:           0,
          left:             0,
          height:           '2px',
          width:            '100%',
          background:       'var(--color-violet)',
          transformOrigin:  'left center',
          zIndex:           10001,
        }}
      />

    </div>
  );
}
