import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap, prefersReducedMotion } from '../lib/gsap';

const facts = [
  { label: 'Craft',    value: 'Ghostwriting · Thread Strategy · Community' },
  { label: 'Sector',   value: 'Web3 · AI · DeFi · On-chain' },
  { label: 'Handle',   value: '@Tessara_C' },
  { label: 'Status',   value: 'Available for new projects' },
  { label: 'Since',    value: '2024' },
];

const About = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const ruleRef    = useRef<HTMLDivElement>(null);
  const eyebrowRef = useRef<HTMLDivElement>(null);
  const hl1Ref     = useRef<HTMLDivElement>(null);
  const hl2Ref     = useRef<HTMLDivElement>(null);
  const hl3Ref     = useRef<HTMLDivElement>(null);
  const bioRef     = useRef<HTMLDivElement>(null);
  const factsRef   = useRef<HTMLDivElement>(null);
  const avatarRef  = useRef<HTMLDivElement>(null);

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
    gsap.from([hl1Ref.current, hl2Ref.current, hl3Ref.current], {
      yPercent: 105, duration: 0.95, ease: 'expo.out', stagger: 0.1,
      scrollTrigger: { trigger: hl1Ref.current, start: 'top 85%', once: true },
    });
    gsap.from(avatarRef.current, {
      scale: 0.88, opacity: 0, duration: 1.1, ease: 'expo.out',
      scrollTrigger: { trigger: avatarRef.current, start: 'top 80%', once: true },
    });
    gsap.from(bioRef.current, {
      y: 24, opacity: 0, duration: 0.7, ease: 'power3.out',
      scrollTrigger: { trigger: bioRef.current, start: 'top 82%', once: true },
    });
    gsap.from('.about-fact', {
      y: 18, opacity: 0, duration: 0.6, ease: 'power3.out', stagger: 0.07,
      scrollTrigger: { trigger: factsRef.current, start: 'top 80%', once: true },
    });
  }, { scope: sectionRef });

  return (
    <section ref={sectionRef} className="bg-ink-2" id="about">
      <div className="max-w-310 mx-auto px-8 md:px-14 pt-20 md:pt-32 pb-20 md:pb-32">

        {/* Header */}
        <div ref={ruleRef} className="h-px bg-bone mb-8" style={{ opacity: 0.1 }} />

        <div ref={eyebrowRef} className="font-mono text-[11px] font-bold tracking-[0.16em] text-violet uppercase mb-10">
          05 / About
        </div>

        {/* Two-column layout */}
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_380px] gap-16 xl:gap-24 items-start">

          {/* Left: headline + bio */}
          <div>
            <div
              className="font-display font-black leading-[0.88] tracking-[-0.02em] mb-10"
              style={{ fontSize: 'clamp(38px, 6.5vw, 88px)' }}
            >
              <div className="overflow-hidden">
                <div ref={hl1Ref}>THE PERSON</div>
              </div>
              <div className="overflow-hidden">
                <div ref={hl2Ref} style={{ color: 'transparent', WebkitTextStroke: '2px var(--color-violet)' }}>
                  BEHIND THE
                </div>
              </div>
              <div className="overflow-hidden">
                <div ref={hl3Ref}>WORDS.</div>
              </div>
            </div>

            <div ref={bioRef} className="space-y-5 max-w-lg">
              <p className="font-editorial text-[16px] leading-relaxed text-bone">
                Behind every thread that popped, every Discord that didn't implode at 3am, and every whitepaper that actually made sense to normies — there's a writer. That's me.
              </p>
              <p className="font-editorial text-[16px] leading-relaxed text-bone-dim">
                I'm Tessa. I ghostwrite for web3 founders, DeFi protocols, and AI projects who know they need words that move people but don't have time to write them. I've run communities, shipped threads, managed ambassador programs, and somehow made highly technical stuff sound like something a real human would actually read.
              </p>
              <p className="font-editorial text-[16px] leading-relaxed text-bone-dim">
                Not looking for clout. Looking for projects worth writing about.
              </p>
            </div>

            {/* Pull quote */}
            <div className="mt-10 pl-5 border-l-2 border-violet">
              <p className="font-editorial font-bold text-[18px] md:text-[22px] leading-snug text-bone italic">
                "I write it. You own it. Nobody has to know."
              </p>
            </div>
          </div>

          {/* Right: avatar + fast facts */}
          <div className="flex flex-col gap-8">

            {/* Avatar / visual */}
            <div ref={avatarRef} className="relative">
              <div
                className="w-full aspect-square rounded-sm overflow-hidden relative"
                style={{
                  background: 'conic-gradient(from 200deg at 40% 60%, var(--color-lilac), var(--color-orchid), var(--color-flare), var(--color-violet), var(--color-lilac))',
                }}
              >
                {/* Overlay grain */}
                <div className="absolute inset-0" style={{ background: 'rgba(10,10,10,0.35)', mixBlendMode: 'multiply' }} />

                {/* Monogram */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <span
                    className="font-display font-black select-none"
                    style={{
                      fontSize: 'clamp(100px, 18vw, 180px)',
                      color: 'transparent',
                      WebkitTextStroke: '2px rgba(242,237,232,0.6)',
                      letterSpacing: '-0.04em',
                    }}
                    aria-hidden="true"
                  >
                    T
                  </span>
                </div>

                {/* Status pill */}
                <div className="absolute bottom-4 left-4 flex items-center gap-2 bg-ink/70 backdrop-blur-sm px-3 py-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-violet animate-pulse shrink-0" />
                  <span className="font-mono text-[10px] tracking-widest uppercase text-bone">Available</span>
                </div>
              </div>
            </div>

            {/* Fast facts */}
            <div ref={factsRef} className="border-t border-bone/8 pt-6 space-y-0">
              {facts.map(({ label, value }) => (
                <div key={label} className="about-fact flex gap-4 py-3 border-b border-bone/8">
                  <span className="font-mono text-[10px] tracking-widest uppercase text-bone-dim shrink-0 w-16 pt-0.5">{label}</span>
                  <span className="font-editorial text-[14px] text-bone leading-snug">{value}</span>
                </div>
              ))}
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};

export default About;
