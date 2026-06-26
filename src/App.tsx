import { useState, useEffect } from "react";
import "./App.css";
import About from "./components/about";
import CursorTrail from "./components/cursor-trail";
import Divider from "./components/divider";
import Footer from "./components/footer";
import GuildRoster from "./components/guild-roster";
import Hero from "./components/hero";
import Nav from "./components/nav";
import PageLoader from "./components/page-loader";
import Receipts from "./components/receipts";
import Stats from "./components/stats";
import Ticker from "./components/ticker";
import Writing from "./components/writing";

type Theme = 'dark' | 'light';

function getInitialTheme(): Theme {
  if (typeof window === 'undefined') return 'dark';
  const saved = localStorage.getItem('theme') as Theme | null;
  if (saved === 'dark' || saved === 'light') return saved;
  return window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
}

function App() {
  const [theme, setTheme] = useState<Theme>(getInitialTheme);
  const [loaderDone, setLoaderDone] = useState(false);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () => setTheme(t => t === 'dark' ? 'light' : 'dark');

  return (
    <>
      {!loaderDone && <PageLoader onComplete={() => setLoaderDone(true)} />}
      <CursorTrail />
      <Ticker />
      <Nav theme={theme} onToggle={toggleTheme} />
      <main>
        <Hero />
        <Divider />
        <Stats />
        <Divider text="RECEIPTS · THREADS · NUMBERS · PROOF OF WORK · RECEIPTS · THREADS · NUMBERS · PROOF OF WORK ·" speed={22} reverse />
        <Receipts />
        <Divider text="VELVET CAPITAL · QLABS · T3 KIT · GLOBAL AFRIVERSE · OPEN TO NEW GUILDS ·" speed={20} />
        <GuildRoster />
        <Divider text="DISPATCHES · THE MOD'S DILEMMA · AI AGENTS · CRYPTO TWITTER · DISCORD PLAYBOOK ·" speed={24} reverse />
        <Writing />
        <Divider text="ABOUT · TESSA · GHOSTWRITER · WEB3 KOL · THE PERSON BEHIND THE WORDS ·" speed={20} />
        <About />
        <Footer />
      </main>
    </>
  );
}

export default App;
