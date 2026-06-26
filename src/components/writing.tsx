import { useRef, useState, useCallback } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap, prefersReducedMotion } from '../lib/gsap';
import { useRevealGroup } from '../hooks/useRevealGroup';
import { articles, type Article } from '../data/articles';
import ArticleOverlay from './article-overlay';

const ArrowIcon = () => (
  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M7 17L17 7M17 7H7M17 7v10" />
  </svg>
);

const ArticleRow = ({ article, onClick }: { article: Article; onClick: (a: Article) => void }) => (
  <button
    type="button"
    className="write-row group relative w-full text-left flex items-center gap-4 md:gap-8 py-6 md:py-7 border-b border-bone/8 cursor-pointer"
    onClick={() => onClick(article)}
  >
    <div className="absolute inset-0 bg-orchid/5 origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300 ease-out pointer-events-none" />

    <span className="relative z-10 font-mono text-[11px] text-bone-dim shrink-0 w-10 opacity-50">{article.num}</span>

    <div className="relative z-10 flex-1 min-w-0">
      <div
        className="font-editorial font-bold leading-snug text-bone group-hover:text-orchid transition-colors duration-200 mb-1.5"
        style={{ fontSize: 'clamp(16px, 2vw, 22px)' }}
      >
        {article.title}
      </div>
      <div className="font-mono text-[12px] text-bone-dim leading-relaxed">{article.desc}</div>
    </div>

    <span className="relative z-10 hidden lg:block font-mono text-[10px] tracking-widest uppercase text-bone-dim border border-bone/12 px-3 py-1.5 shrink-0">
      {article.tag}
    </span>

    <span className="relative z-10 shrink-0 text-bone/25 transition-all duration-200 group-hover:text-orchid group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
      <ArrowIcon />
    </span>
  </button>
);

const Writing = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const ruleRef    = useRef<HTMLDivElement>(null);
  const eyebrowRef = useRef<HTMLDivElement>(null);
  const hl1Ref     = useRef<HTMLDivElement>(null);
  const hl2Ref     = useRef<HTMLDivElement>(null);
  const counterRef = useRef<HTMLDivElement>(null);

  const listRef = useRevealGroup<HTMLDivElement>({ selector: '.write-row', y: 20, stagger: 0.08 });

  const [active, setActive] = useState<Article | null>(null);
  const handleClose = useCallback(() => setActive(null), []);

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
    <>
      <section ref={sectionRef} id="writing">
        <div className="max-w-310 mx-auto px-8 md:px-14 pt-20 md:pt-32 pb-20 md:pb-32">

          <div ref={ruleRef} className="h-px bg-bone mb-8" style={{ opacity: 0.1 }} />

          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-10 mb-12 md:mb-16">
            <div className="flex-1">
              <div ref={eyebrowRef} className="font-mono text-[11px] font-bold tracking-[0.16em] text-orchid uppercase mb-6">
                04 / Dispatches
              </div>
              <div
                className="font-display font-black leading-[0.88] tracking-[-0.02em]"
                style={{ fontSize: 'clamp(36px, 5.8vw, 78px)' }}
              >
                <div className="overflow-hidden">
                  <div ref={hl1Ref}>WORDS FOR</div>
                </div>
                <div className="overflow-hidden">
                  <div ref={hl2Ref} style={{ color: 'transparent', WebkitTextStroke: '2px var(--color-orchid)' }}>
                    SLOW SCROLLERS.
                  </div>
                </div>
              </div>
            </div>

            <div ref={counterRef} className="shrink-0 lg:pb-1">
              <div className="font-display font-black leading-none" style={{ fontSize: 'clamp(26px, 3vw, 38px)' }}>
                {String(articles.length).padStart(2, '0')}
              </div>
              <div className="font-mono text-[10px] tracking-widest text-bone-dim mt-1.5 uppercase">Dispatches</div>
            </div>
          </div>

          <div ref={listRef} className="border-t border-bone/8">
            {articles.map(a => <ArticleRow key={a.num} article={a} onClick={setActive} />)}
          </div>

        </div>
      </section>

      {active && <ArticleOverlay article={active} onClose={handleClose} />}
    </>
  );
};

export default Writing;
