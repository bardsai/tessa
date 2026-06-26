import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap, prefersReducedMotion } from '../lib/gsap';
import { useMagnetic } from '../hooks/useMagnetic';

const Hero = () => {
  const containerRef = useRef<HTMLElement>(null);
  const topBarRef    = useRef<HTMLDivElement>(null);
  const line1Ref     = useRef<HTMLDivElement>(null);
  const line2Ref     = useRef<HTMLDivElement>(null);
  const descRef      = useRef<HTMLDivElement>(null);
  const bottomRef    = useRef<HTMLDivElement>(null);
  const bgNumRef     = useRef<HTMLDivElement>(null);
  const sideRef      = useRef<HTMLDivElement>(null);

  const primaryCtaRef = useMagnetic<HTMLAnchorElement>(0.28);
  const ghostCtaRef   = useMagnetic<HTMLAnchorElement>(0.28);

  useGSAP(() => {
    if (prefersReducedMotion()) return;

    const tl = gsap.timeline({ delay: 0.1 });

    tl.from(bgNumRef.current,  { scale: 1.1, opacity: 0, duration: 1.4, ease: 'expo.out' }, 0)
      .from(sideRef.current,   { opacity: 0, y: 10, duration: 0.8, ease: 'power3.out' }, 0.2)
      .from(topBarRef.current, { y: -16, opacity: 0, duration: 0.6, ease: 'power3.out' }, 0.15)
      .from(line1Ref.current,  { yPercent: 105, duration: 1, ease: 'expo.out' }, 0.2)
      .from(line2Ref.current,  { yPercent: 105, duration: 1, ease: 'expo.out' }, 0.32)
      .from(descRef.current,   { y: 22, opacity: 0, duration: 0.7, ease: 'power3.out' }, 0.6)
      .from(bottomRef.current, { y: 28, opacity: 0, duration: 0.7, ease: 'power3.out' }, 0.7);

  }, { scope: containerRef });

  return (
    <section ref={containerRef} className="relative min-h-svh flex flex-col overflow-hidden">

      {/* Background dot grid */}
      <div className="hero-grid absolute inset-0 pointer-events-none z-0" />

      {/* Decorative large background number */}
      <div
        ref={bgNumRef}
        className="absolute right-0 top-1/2 font-display font-black text-bone pointer-events-none select-none z-0"
        style={{
          fontSize: 'clamp(240px, 38vw, 520px)',
          lineHeight: 1,
          opacity: 0.028,
          transform: 'translateY(-50%)',
          letterSpacing: '-0.05em',
          right: '-2vw',
        }}
        aria-hidden="true"
      >
        01
      </div>

      {/* Vertical side label */}
      <div
        ref={sideRef}
        className="hidden xl:block absolute z-10 font-mono text-[9px] tracking-[0.22em] text-bone-dim uppercase select-none"
        style={{
          left: '18px',
          top: '50%',
          transform: 'translateY(-50%) rotate(-90deg)',
          whiteSpace: 'nowrap',
          opacity: 0.35,
        }}
        aria-hidden="true"
      >
        Ghostwriter · Web3 · Since 2024
      </div>

      {/* Top bar */}
      <div ref={topBarRef} className="relative z-10 flex items-center justify-between px-8 md:px-14 pt-8 pb-0">
        <div className="eyebrow font-mono text-[11px] font-bold tracking-[0.16em] text-violet uppercase">
          Available for new projects
        </div>
        <div className="font-mono text-[11px] tracking-[0.12em] text-bone-dim hidden sm:block">
          001 &mdash; PORTFOLIO
        </div>
      </div>

      {/* Headline block */}
      <div className="relative z-10 flex-1 flex flex-col justify-center px-8 md:px-14 py-8">

        <div className="headline" style={{ fontSize: 'clamp(66px, 13.5vw, 186px)' }}>

          <div className="overflow-hidden">
            <div ref={line1Ref} className="font-display font-black leading-[0.88] tracking-[-0.02em]">
              I GHOST,
            </div>
          </div>

          <div className="overflow-hidden">
            <div
              ref={line2Ref}
              className="line-stroke font-display font-black leading-[0.88] tracking-[-0.02em]"
              style={{ paddingLeft: 'clamp(30px, 8vw, 160px)' }}
            >
              YOU SHINE.
            </div>
          </div>

        </div>

        {/* Description + rule */}
        <div ref={descRef} className="mt-10 flex items-start gap-5 max-w-xl">
          <div className="w-8 h-px bg-bone mt-3 shrink-0" style={{ opacity: 0.25 }} />
          <p className="font-editorial text-[15px] leading-relaxed text-bone-dim">
            Ghostwriter for AI &amp; DeFi protocols. Web3 KOL and the person three projects trust with their Discord at 2am.
          </p>
        </div>

      </div>

      {/* Bottom action bar */}
      <div
        ref={bottomRef}
        className="relative z-10 border-t border-bone/8 px-8 md:px-14 py-5 flex flex-col sm:flex-row sm:items-center gap-5 justify-between"
      >
        <div className="flex flex-wrap items-center gap-x-6 gap-y-1 font-mono text-[10px] tracking-[0.14em] text-bone-dim uppercase">
          <span>@Tessara_C</span>
          <span className="opacity-30 hidden sm:inline">/</span>
          <span>Web3 · AI · DeFi</span>
          <span className="opacity-30 hidden sm:inline">/</span>
          <span>Since 2024</span>
        </div>
        <div className="flex gap-3 shrink-0">
          <a ref={primaryCtaRef} href="#work" className="btn primary magnetic">SEE THE RECEIPTS →</a>
          <a ref={ghostCtaRef}   href="#gm"   className="btn ghost magnetic">WORK WITH ME</a>
        </div>
      </div>

    </section>
  );
};

export default Hero;
