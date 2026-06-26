import { useCountUp } from '../hooks/useCountUp';
import { useRevealGroup } from '../hooks/useRevealGroup';

const Stats = () => {
  const followerRef = useCountUp<HTMLDivElement>();
  const gridRef = useRevealGroup<HTMLDivElement>({ selector: '.reveal-stat', y: 30, stagger: 0.1 });

  return (
    <section className="border-t border-b border-bone/8 bg-ink-2">
      <div ref={gridRef} className="max-w-310 mx-auto px-8 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4">

        <div className="reveal-stat px-7 py-8 md:py-7 border-b md:border-b-0 md:border-r border-bone/8">
          <div ref={followerRef} className="stat-num text-violet" data-count="3063">0</div>
          <div className="font-mono text-[11px] uppercase tracking-widest font-bold mt-3 text-bone">Followers</div>
          <div className="text-[13px] text-bone-dim mt-1.5 leading-snug">And reading every reply, for better or worse.</div>
        </div>

        <div className="reveal-stat px-7 py-8 md:py-7 border-b md:border-b-0 md:border-r border-bone/8">
          <div className="stat-num text-orchid">2</div>
          <div className="font-mono text-[11px] uppercase tracking-widest font-bold mt-3 text-bone">Ambassador roles</div>
          <div className="text-[13px] text-bone-dim mt-1.5 leading-snug">Velvet Capital and QLabs, currently.</div>
        </div>

        <div className="reveal-stat px-7 py-8 md:py-7 border-b md:border-b-0 md:border-r border-bone/8">
          <div className="stat-num text-lilac">1</div>
          <div className="font-mono text-[11px] uppercase tracking-widest font-bold mt-3 text-bone">Server modded</div>
          <div className="text-[13px] text-bone-dim mt-1.5 leading-snug">T3 Kit. Zero meltdowns. Several near-misses.</div>
        </div>

        <div className="reveal-stat px-7 py-8 md:py-7">
          <div className="stat-num text-flare">2024</div>
          <div className="font-mono text-[11px] uppercase tracking-widest font-bold mt-3 text-bone">Active since</div>
          <div className="text-[13px] text-bone-dim mt-1.5 leading-snug">Joined web3 in May. Hasn't logged off since.</div>
        </div>

      </div>
    </section>
  );
};

export default Stats;
