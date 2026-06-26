import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap, prefersReducedMotion } from '../lib/gsap';
import { useMagnetic } from '../hooks/useMagnetic';

const Footer = () => {
  const sectionRef  = useRef<HTMLElement>(null);
  const ruleRef     = useRef<HTMLDivElement>(null);
  const hl1Ref      = useRef<HTMLDivElement>(null);
  const hl2Ref      = useRef<HTMLDivElement>(null);
  const subRef      = useRef<HTMLDivElement>(null);
  const ctaRef      = useRef<HTMLDivElement>(null);
  const bottomRef   = useRef<HTMLDivElement>(null);
  const magneticRef = useMagnetic<HTMLAnchorElement>(0.3);

  useGSAP(() => {
    if (prefersReducedMotion()) return;

    const ruleTrigger = { trigger: ruleRef.current, start: 'top 85%', once: true };

    gsap.from(ruleRef.current, {
      scaleX: 0, transformOrigin: 'left', duration: 0.9, ease: 'expo.out',
      scrollTrigger: ruleTrigger,
    });
    gsap.from([hl1Ref.current, hl2Ref.current], {
      yPercent: 105, duration: 1, ease: 'expo.out', stagger: 0.12,
      scrollTrigger: { trigger: hl1Ref.current, start: 'top 88%', once: true },
    });
    gsap.from(subRef.current, {
      y: 20, opacity: 0, duration: 0.7, ease: 'power3.out',
      scrollTrigger: { trigger: subRef.current, start: 'top 85%', once: true },
    });
    gsap.from(ctaRef.current, {
      y: 20, opacity: 0, duration: 0.7, ease: 'power3.out', delay: 0.1,
      scrollTrigger: { trigger: ctaRef.current, start: 'top 85%', once: true },
    });
    gsap.from(bottomRef.current, {
      y: 16, opacity: 0, duration: 0.6, ease: 'power3.out',
      scrollTrigger: { trigger: bottomRef.current, start: 'top 90%', once: true },
    });
  }, { scope: sectionRef });

  return (
    <footer ref={sectionRef} id="gm" className="relative overflow-hidden">

      {/* Ambient glow */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-150 h-100 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse, color-mix(in srgb, var(--color-violet) 14%, transparent) 0%, transparent 70%)',
          filter: 'blur(40px)',
        }}
      />

      <div className="max-w-310 mx-auto px-8 md:px-14 pt-20 md:pt-28 pb-10 md:pb-12 relative z-10">

        {/* Top rule */}
        <div ref={ruleRef} className="h-px bg-bone mb-10 md:mb-14" style={{ opacity: 0.1 }} />

        {/* Status eyebrow */}
        <div className="eyebrow font-mono text-[11px] font-bold tracking-[0.16em] text-violet uppercase mb-8">
          Status: online &amp; available
        </div>

        {/* CTA headline */}
        <div
          className="font-display font-black leading-[0.88] tracking-[-0.02em] mb-8"
          style={{ fontSize: 'clamp(52px, 10vw, 140px)' }}
        >
          <div className="overflow-hidden">
            <div ref={hl1Ref}>LET'S</div>
          </div>
          <div className="overflow-hidden">
            <div
              ref={hl2Ref}
              style={{ color: 'transparent', WebkitTextStroke: '2px var(--color-orchid)' }}
            >
              BUILD.
            </div>
          </div>
        </div>

        <div ref={subRef} className="mb-10 max-w-sm">
          <p className="font-editorial text-[16px] text-bone-dim leading-relaxed">
            Open for ghostwriting gigs, ambassador roles, and threads that actually convert. Slide in — I'm fast.
          </p>
        </div>

        <div ref={ctaRef} className="flex flex-wrap gap-3 mb-20 md:mb-24">
          <a
            ref={magneticRef}
            href="https://t.me/Tessara_C"
            className="btn primary magnetic"
          >
            SLIDE INTO THE INBOX →
          </a>
          <a
            href="mailto:tavewoventures@gmail.com"
            className="btn ghost magnetic"
          >
            EMAIL TESSA
          </a>
        </div>

        {/* Bottom bar */}
        <div
          ref={bottomRef}
          className="border-t border-bone/8 pt-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-5"
        >
          <div className="flex flex-wrap gap-6 font-mono text-[11px] tracking-widest uppercase">
            <a href="#" className="text-bone-dim hover:text-bone transition-colors duration-200">X / @Tessara_C</a>
            <a href="https://t.me/Tessara_C" className="text-bone-dim hover:text-bone transition-colors duration-200">Telegram</a>
            <a href="#" className="text-bone-dim hover:text-bone transition-colors duration-200">Discord</a>
          </div>
          <span className="font-mono text-[10px] text-bone-dim uppercase tracking-widest" style={{ opacity: 0.4 }}>
            © 2026 Tessara_C · I Ghost, You Shine.
          </span>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
