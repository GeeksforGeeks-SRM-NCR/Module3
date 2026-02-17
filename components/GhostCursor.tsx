import React, { useEffect, useState } from 'react';

const A: React.FC = () => {
  const [b, setB] = useState<{ x: number, y: number }[]>([]);

  useEffect(() => {
    const c = (d: MouseEvent) => {
      if (window.innerWidth < 768) return;

      setB(e => {
        const f = [{ x: d.clientX, y: d.clientY }, ...e];
        return f.slice(0, 8);
      });
    };

    window.addEventListener('mousemove', c);
    return () => window.removeEventListener('mousemove', c);
  }, []);

  if (typeof window !== 'undefined' && window.innerWidth < 768) return null;

  return (
    <div className="fixed inset-0 pointer-events-none z-[10000]">
      {b.map((g, h) => (
        <div
          key={h}
          className="absolute text-white mix-blend-difference"
          style={{
            left: g.x,
            top: g.y,
            opacity: 1 - (h / 8),
            transform: `scale(${1 - (h * 0.1)})`
          }}
        >
          <svg width="18" height="24" viewBox="0 0 24 24" fill="white" stroke="black" strokeWidth="2">
            <path d="M5.5 3.21V20.8c0 .45.54.67.85.35l4.86-4.86a.5.5 0 0 1 .35-.15h6.87a.5.5 0 0 0 .35-.85L6.35 2.85a.5.5 0 0 0-.85.36z" />
          </svg>
        </div>
      ))}
    </div>
  );
};

export default A;