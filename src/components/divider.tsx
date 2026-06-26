import { useTickerLoop } from '../hooks/useTickerLoop';

interface DividerProps {
  text?: string;
  speed?: number;
  reverse?: boolean;
}

const DEFAULT_TEXT = 'GHOSTWRITER · WEB3 KOL · COMMUNITY MANAGER · AMBASSADOR · MODERATOR · THREAD WRITER ·';

export default function Divider({ text = DEFAULT_TEXT, speed = 18, reverse = false }: DividerProps) {
  const trackRef = useTickerLoop<HTMLDivElement>(speed);

  return (
    <div className="divider-strip border-y border-bone/8 overflow-hidden">
      <div
        ref={trackRef}
        className="divider-track"
        style={reverse ? { direction: 'rtl' } : undefined}
      >
        {/* Doubled for seamless loop */}
        {[text, text].map((t, i) => (
          <span key={i} className="divider-item">{t}&nbsp;&nbsp;&nbsp;&nbsp;</span>
        ))}
      </div>
    </div>
  );
}
