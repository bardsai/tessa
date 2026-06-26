import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap, prefersReducedMotion } from '../lib/gsap';
import { useTickerLoop } from '../hooks/useTickerLoop';

const tweets = [
  { text: "I read Velvet Capital's entire DeFi roadmap so you don't have to. Thread 🧵", likes: '12.4K', rt: '3.1K', views: '480K' },
  { text: "Everyone calling QLabs \"just another AI chain\" is missing the actual story. Here's what's really going on.", likes: '8.7K', rt: '2.2K', views: '310K' },
  { text: 'gm to the T3 Kit community. yes I saw your message at 2am. no I am not always awake, I just have notifications on.', likes: '21K', rt: '4.6K', views: '610K' },
  { text: 'A non-technical guide to how AI agents and DeFi protocols actually talk to each other. No, I will not explain it again after this.', likes: '9.9K', rt: '1.8K', views: '290K' },
  { text: "Running Global Afriverse's socials taught me more about community than any growth course ever did. Thread on what actually works.", likes: '15.2K', rt: '3.9K', views: '440K' },
];

const ACCENTS = [
  'var(--color-violet)',
  'var(--color-orchid)',
  'var(--color-lilac)',
  'var(--color-violet)',
  'var(--color-orchid)',
];

const ThreadCard = ({ text, likes, rt, views, index }: typeof tweets[0] & { index: number }) => (
  <div
    className="shrink-0 flex flex-col"
    style={{
      width: '308px',
      minHeight: '200px',
      background: 'var(--color-ink-2)',
      border: '1px solid color-mix(in srgb, var(--color-bone) 7%, transparent)',
      borderLeft: `3px solid ${ACCENTS[index % ACCENTS.length]}`,
      padding: '22px 20px 18px',
      position: 'relative',
      overflow: 'hidden',
    }}
  >
    {/* Faded index watermark */}
    <div
      className="absolute top-2 right-3 font-display font-black text-bone pointer-events-none select-none"
      style={{ fontSize: '60px', lineHeight: 1, opacity: 0.04, letterSpacing: '-0.04em' }}
      aria-hidden="true"
    >
      {String(index + 1).padStart(2, '0')}
    </div>

    {/* Text */}
    <p className="font-editorial text-[15px] leading-snug text-bone flex-1 mb-5 pr-2">
      {text}
    </p>

    {/* Stats */}
    <div className="border-t pt-4 flex gap-6" style={{ borderColor: 'color-mix(in srgb, var(--color-bone) 8%, transparent)' }}>
      {([['LIKES', likes], ['RT', rt], ['VIEWS', views]] as const).map(([label, val]) => (
        <div key={label}>
          <div className="font-display font-black text-[17px] leading-none text-bone">{val}</div>
          <div className="font-mono text-[9px] tracking-[0.13em] text-bone-dim mt-1.5 uppercase">{label}</div>
        </div>
      ))}
    </div>
  </div>
);

const Receipts = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const ruleRef    = useRef<HTMLDivElement>(null);
  const eyebrowRef = useRef<HTMLDivElement>(null);
  const hl1Ref     = useRef<HTMLDivElement>(null);
  const hl2Ref     = useRef<HTMLDivElement>(null);
  const hl3Ref     = useRef<HTMLDivElement>(null);
  const statsRef   = useRef<HTMLDivElement>(null);
  const trackRef   = useTickerLoop<HTMLDivElement>(38);

  useGSAP(() => {
    if (prefersReducedMotion()) return;

    const trigger = { trigger: ruleRef.current, start: 'top 82%', once: true };

    gsap.from(ruleRef.current,   { scaleX: 0, transformOrigin: 'left', duration: 0.8, ease: 'expo.out', scrollTrigger: trigger });
    gsap.from(eyebrowRef.current,{ y: 12, opacity: 0, duration: 0.6, ease: 'power3.out', delay: 0.15, scrollTrigger: trigger });
    gsap.from([hl1Ref.current, hl2Ref.current, hl3Ref.current], {
      yPercent: 105,
      duration: 0.9,
      ease: 'expo.out',
      stagger: 0.1,
      scrollTrigger: { trigger: hl1Ref.current, start: 'top 85%', once: true },
    });
    gsap.from(statsRef.current, { x: 24, opacity: 0, duration: 0.7, ease: 'power3.out', scrollTrigger: { trigger: statsRef.current, start: 'top 80%', once: true } });

  }, { scope: sectionRef });

  return (
    <section ref={sectionRef} className="overflow-hidden" id="work">

      {/* Header */}
      <div className="max-w-310 mx-auto px-8 md:px-14 pt-20 md:pt-32 pb-12 md:pb-16">

        <div ref={ruleRef} className="h-px bg-bone mb-8" style={{ opacity: 0.1 }} />

        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-10">

          {/* Left: eyebrow + headline */}
          <div className="flex-1">
            <div ref={eyebrowRef} className="font-mono text-[11px] font-bold tracking-[0.16em] text-orchid uppercase mb-6">
              02 / Proof of work
            </div>

            <div
              className="font-display font-black leading-[0.88] tracking-[-0.02em]"
              style={{ fontSize: 'clamp(36px, 5.8vw, 78px)' }}
            >
              <div className="overflow-hidden">
                <div ref={hl1Ref}>THREADS THAT</div>
              </div>
              <div className="overflow-hidden">
                <div ref={hl2Ref}>BROKE CRYPTO</div>
              </div>
              <div className="overflow-hidden">
                <div
                  ref={hl3Ref}
                  style={{ color: 'transparent', WebkitTextStroke: '2px var(--color-orchid)' }}
                >
                  TWITTER.
                </div>
              </div>
            </div>
          </div>

          {/* Right: aggregate stats */}
          <div ref={statsRef} className="flex gap-8 lg:gap-10 shrink-0 lg:pb-1">
            {[
              { val: '1.9M+', label: 'Total Reach' },
              { val: '67K+',  label: 'Total Likes' },
              { val: '15K+',  label: 'Total RTs'   },
            ].map(({ val, label }) => (
              <div key={label}>
                <div className="font-display font-black leading-none" style={{ fontSize: 'clamp(26px, 3vw, 38px)' }}>{val}</div>
                <div className="font-mono text-[10px] tracking-[0.12em] text-bone-dim mt-1.5 uppercase">{label}</div>
              </div>
            ))}
          </div>

        </div>
      </div>

      {/* Marquee */}
      <div className="overflow-hidden pb-20 md:pb-32">
        <div
          ref={trackRef}
          className="flex gap-4 items-stretch"
          style={{ width: 'max-content' }}
        >
          {[...tweets, ...tweets].map((t, i) => (
            <ThreadCard key={i} {...t} index={i % tweets.length} />
          ))}
        </div>
      </div>

    </section>
  );
};

export default Receipts;
