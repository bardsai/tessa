import { useMagnetic } from '../hooks/useMagnetic';

interface NavProps {
  theme: 'dark' | 'light';
  onToggle: () => void;
}

const SunIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="4"/>
    <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"/>
  </svg>
);

const MoonIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>
  </svg>
);

/*
  Ghost T mark — the letter materialises from solid (left) to transparent (right).
  A violet/orchid outline bleeds in where the fill fades, making the "ghost" visible.
  Metaphor: a ghostwriter is always present but never fully seen.
  T path: crossbar (0,0)→(28,7), stem (10,7)→(18,33). ViewBox 0 0 28 33.
*/
const LogoMark = () => (
  <svg
    viewBox="0 0 28 33"
    width="22"
    height="26"
    aria-hidden="true"
    style={{ overflow: 'visible' }}
  >
    <defs>
      {/* Fill: solid bone on left, fades to transparent on right */}
      <linearGradient id="logo-fill" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%"   stopColor="var(--color-bone)" stopOpacity="1"   />
        <stop offset="52%"  stopColor="var(--color-bone)" stopOpacity="1"   />
        <stop offset="78%"  stopColor="var(--color-bone)" stopOpacity="0.2" />
        <stop offset="100%" stopColor="var(--color-bone)" stopOpacity="0"   />
      </linearGradient>
      {/* Stroke: invisible on left, violet→orchid on right */}
      <linearGradient id="logo-stroke" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="40%"  stopColor="var(--color-violet)" stopOpacity="0"   />
        <stop offset="72%"  stopColor="var(--color-violet)" stopOpacity="0.6" />
        <stop offset="100%" stopColor="var(--color-orchid)" stopOpacity="0.9" />
      </linearGradient>
    </defs>
    {/* T shape: M0 0 H28 V7 H18 V33 H10 V7 H0 Z */}
    <path d="M0 0H28V7H18V33H10V7H0Z" fill="url(#logo-fill)" />
    <path d="M0 0H28V7H18V33H10V7H0Z" fill="none" stroke="url(#logo-stroke)" strokeWidth="1.5" />
  </svg>
);

const Logo = () => (
  <a href="/" className="flex items-center gap-2.5 select-none" aria-label="Tessa — home">
    <LogoMark />
    <span className="font-display font-black text-[14px] tracking-tight leading-none">
      TESSA<span className="text-violet">.</span>
    </span>
  </a>
);

const Nav = ({ theme, onToggle }: NavProps) => {
  const magneticRef = useMagnetic<HTMLAnchorElement>(0.35);

  return (
    <nav className="sticky top-0 z-50 backdrop-blur-md border-b border-bone/8 bg-ink/88 transition-colors duration-300">
      <div className="max-w-310 mx-auto px-8 flex items-center justify-between py-3">

        <Logo />

        <div className="hidden md:flex gap-8 font-mono text-[12px] tracking-widest uppercase items-center">
          <a href="#work"    className="opacity-55 hover:opacity-100 transition-opacity duration-200 hover:text-orchid">Receipts</a>
          <a href="#guild"   className="opacity-55 hover:opacity-100 transition-opacity duration-200 hover:text-orchid">Guild</a>
          <a href="#writing" className="opacity-55 hover:opacity-100 transition-opacity duration-200 hover:text-orchid">Dispatches</a>
          <a href="#about"   className="opacity-55 hover:opacity-100 transition-opacity duration-200 hover:text-orchid">About</a>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={onToggle}
            className="theme-toggle"
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
          >
            {theme === 'dark' ? <SunIcon /> : <MoonIcon />}
          </button>
          <a ref={magneticRef} href="#gm" className="btn primary magnetic" style={{ fontSize: '11px', padding: '10px 20px' }}>
            GM →
          </a>
        </div>

      </div>
    </nav>
  );
};

export default Nav;
