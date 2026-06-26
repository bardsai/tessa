import { useTickerLoop } from '../hooks/useTickerLoop';

const items = [
  'AMBASSADOR AT VELVET CAPITAL',
  'AMBASSADOR AT QLABS',
  'MODERATOR AT T3KIT',
  'SMM AT GLOBAL AFRIVERSE',
  'STATUS: ONLINE',
];

const Ticker = () => {
  const trackRef = useTickerLoop<HTMLDivElement>(24);

  return (
    <div className="ticker text-[12px] font-mono font-bold tracking-widest uppercase">
      <div className="ticker-track py-2.5" ref={trackRef}>
        {[...items, ...items].map((item, i) => (
          <span key={i}>{item}</span>
        ))}
      </div>
    </div>
  );
};

export default Ticker;
