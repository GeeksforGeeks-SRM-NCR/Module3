
import React, { useEffect, useState, useMemo } from 'react';
import G from './components/Navbar';
import F from './components/Hero';
import H from './components/Services';
import D from './components/Defrag';
import K from './components/Work';
import J from './components/Testimonials';
import C from './components/Contact';
import E from './components/Footer';
import A from './components/GhostCursor';
import B from './components/Clippy';

export const I = React.createContext({ integrity: 100 });

const L: React.FC = () => {
  const [m, setM] = useState(100);
  const [n, setN] = useState(0);

  const o = useMemo(() => {
    const p = typeof window !== 'undefined' && window.innerWidth < 768;
    if (!p) return 0;

    const q = 0.01;
    const r = 20;
    return Math.sin(n * q) * r;
  }, [n]);

  useEffect(() => {
    const s = () => setN(window.scrollY);
    window.addEventListener('scroll', s);

    const t = setInterval(() => {
      setM(u => Math.max(0, u - (Math.random() > 0.5 ? 1 : 0)));
    }, 2000);

    return () => {
      window.removeEventListener('scroll', s);
      clearInterval(t);
    };
  }, []);

  return (
    <I.Provider value={{ integrity: m }}>
      <div className="relative min-h-screen bg-[#008080] selection:bg-[#ff00ff] selection:text-white overflow-x-hidden">

        <A />

        <B />

        <div className="scanlines"></div>
        <div className="flicker"></div>

        <div className="fixed inset-0 z-0 pointer-events-none opacity-20"
          style={{
            backgroundImage: `linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)`,
            backgroundSize: '40px 40px',
            transform: 'perspective(500px) rotateX(60deg) translateY(-100px) scale(2)'
          }}>
        </div>

        <G />

        <main
          className="relative z-10 pt-12 transition-transform duration-75 ease-linear"
          style={{ transform: `translateX(${o}px)` }}
        >
          <F />
          <H />
          <D />
          <K />
          <J />
          <C />
        </main>

        <E />
      </div>
    </I.Provider>
  );
};

export default L;