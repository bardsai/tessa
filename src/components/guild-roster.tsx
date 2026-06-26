import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap, prefersReducedMotion } from '../lib/gsap';
import { useRevealGroup } from '../hooks/useRevealGroup';

const guilds = [
  { num: '01', name: 'Velvet Capital',   role: 'Ambassador',           period: '2024 → Now', open: false },
  { num: '02', name: 'QLabs',            role: 'Ambassador',           period: '2024 → Now', open: false },
  { num: '03', name: 'T3 Kit',           role: 'Moderator',            period: '2024 → Now', open: false },
  { num: '04', name: 'Global Afriverse', role: 'Social Media Manager', period: '2024 → Now', open: false },
  { num: '05', name: 'Yours?',           role: 'Open for new guilds',  period: 'Now',         open: true  },
];

const ArrowIcon = () => (
  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M7 17L17 7M17 7H7M17 7v10" />
  </svg>
);

type GuildItem = typeof guilds[0];

const GuildRow = ({ num, name, role, period, open }: GuildItem) => (
  <div
    className={[
      'guild-row group relative flex items-center gap-4 md:gap-8 py-5 md:py-6 cursor-pointer border-b',
      open ? 'border-dashed border-bone/5' : 'border-bone/8',
    ].join(' ')}
  >
    {/* Hover background reveal */}
    <div
      className={[
        'absolute inset-0 origin-left scale-x-0 group-hover:scale-x-100',
        'transition-transform duration-300 ease-out pointer-events-none',
        open ? 'bg-orchid/5.5' : 'bg-violet/5.5',
      ].join(' ')}
    />

    {/* Index */}
    <span className="relative z-10 font-mono text-[11px] text-bone-dim shrink-0 w-7">
      {num}
    </span>

    {/* Name */}
    <div
      className={[
        'relative z-10 font-display font-black leading-none flex-1',
        'transition-colors duration-200',
        open
          ? 'text-bone-dim group-hover:text-orchid'
          : 'text-bone group-hover:text-violet',
      ].join(' ')}
      style={{ fontSize: 'clamp(22px, 3.2vw, 40px)' }}
    >
      {name}
    </div>

    {/* Role */}
    <span
      className={[
        'relative z-10 hidden md:block font-mono text-[11px] tracking-widest uppercase shrink-0',
        open ? 'text-orchid' : 'text-bone-dim',
      ].join(' ')}
    >
      {role}
    </span>

    {/* Period */}
    <span className="relative z-10 hidden sm:block font-mono text-[11px] text-bone-dim w-28 text-right shrink-0">
      {period}
    </span>

    {/* Arrow */}
    <span
      className={[
        'relative z-10 shrink-0 transition-all duration-200',
        'group-hover:translate-x-0.5 group-hover:-translate-y-0.5',
        open ? 'text-orchid/40 group-hover:text-orchid' : 'text-bone/25 group-hover:text-bone',
      ].join(' ')}
    >
      <ArrowIcon />
    </span>
  </div>
);

const GuildRoster = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const ruleRef    = useRef<HTMLDivElement>(null);
  const eyebrowRef = useRef<HTMLDivElement>(null);
  const hl1Ref     = useRef<HTMLDivElement>(null);
  const hl2Ref     = useRef<HTMLDivElement>(null);
  const counterRef = useRef<HTMLDivElement>(null);

  const rosterRef = useRevealGroup<HTMLDivElement>({ selector: '.guild-row', y: 22, stagger: 0.07 });

  useGSAP(() => {
    if (prefersReducedMotion()) return;

    const ruleTrigger = { trigger: ruleRef.current, start: 'top 82%', once: true };

    gsap.from(ruleRef.current, {
      scaleX: 0, transformOrigin: 'left', duration: 0.9, ease: 'expo.out',
      scrollTrigger: ruleTrigger,
    });
    gsap.from(eyebrowRef.current, {
      y: 14, opacity: 0, duration: 0.6, ease: 'power3.out', delay: 0.1,
      scrollTrigger: ruleTrigger,
    });
    gsap.from([hl1Ref.current, hl2Ref.current], {
      yPercent: 105, duration: 0.9, ease: 'expo.out', stagger: 0.1,
      scrollTrigger: { trigger: hl1Ref.current, start: 'top 85%', once: true },
    });
    gsap.from(counterRef.current, {
      x: 24, opacity: 0, duration: 0.7, ease: 'power3.out',
      scrollTrigger: { trigger: counterRef.current, start: 'top 80%', once: true },
    });
  }, { scope: sectionRef });

  return (
    <section ref={sectionRef} className="bg-ink-2" id="guild">
      <div className="max-w-310 mx-auto px-8 md:px-14 pt-20 md:pt-32 pb-20 md:pb-32">

        {/* Header */}
        <div ref={ruleRef} className="h-px bg-bone mb-8" style={{ opacity: 0.1 }} />

        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-10 mb-12 md:mb-16">

          <div className="flex-1">
            <div ref={eyebrowRef} className="font-mono text-[11px] font-bold tracking-[0.16em] text-orchid uppercase mb-6">
              03 / Guild Roster
            </div>

            <div
              className="font-display font-black leading-[0.88] tracking-[-0.02em]"
              style={{ fontSize: 'clamp(36px, 5.8vw, 78px)' }}
            >
              <div className="overflow-hidden">
                <div ref={hl1Ref}>PROTOCOLS THAT</div>
              </div>
              <div className="overflow-hidden">
                <div
                  ref={hl2Ref}
                  style={{ color: 'transparent', WebkitTextStroke: '2px var(--color-violet)' }}
                >
                  TRUSTED ME.
                </div>
              </div>
            </div>
          </div>

          <div ref={counterRef} className="shrink-0 lg:pb-1">
            <div
              className="font-display font-black leading-none"
              style={{ fontSize: 'clamp(26px, 3vw, 38px)' }}
            >
              04
            </div>
            <div className="font-mono text-[10px] tracking-[0.12em] text-bone-dim mt-1.5 uppercase">
              Active Guilds
            </div>
          </div>

        </div>

        {/* Roster */}
        <div ref={rosterRef} className="border-t border-bone/8">
          {guilds.map(g => <GuildRow key={g.num} {...g} />)}
        </div>

      </div>
    </section>
  );
};

export default GuildRoster;
