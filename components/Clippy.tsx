import React, { useState, useEffect } from 'react';
import { X } from 'lucide-react';

const B: React.FC = () => {
  const [c, setC] = useState(false);
  const [d, setD] = useState("");
  const [e, setE] = useState({ x: 20, y: 80 });

  const f = [
    "It looks like you're trying to scroll. Need help?",
    "I've detected a slow internet connection. Downloading more RAM...",
    "Are you sure you want to view this pixel?",
    "Warning: Reality buffer overflow.",
    "I am watching you.",
    "Delete System32 to speed up browsing?"
  ];

  useEffect(() => {
    const g = setInterval(() => {
      if (Math.random() > 0.6) {
        setD(f[Math.floor(Math.random() * f.length)]);
        setE({
          x: Math.random() * (window.innerWidth - 200),
          y: Math.random() * (window.innerHeight - 200)
        });
        setC(true);
      }
    }, 8000);
    return () => clearInterval(g);
  }, []);

  if (!c) return null;

  return (
    <div
      className="fixed z-[9999] w-64 bg-[#ffffcc] border border-black p-2 shadow-[4px_4px_0_rgba(0,0,0,0.5)] flex flex-col gap-2 font-mono text-xs animate-[bounce_1s_infinite]"
      style={{ left: e.x, top: e.y }}
    >
      <div className="flex justify-between items-start">
        <span className="text-2xl">📎</span>
        <button onClick={() => setC(false)} className="hover:bg-red-500 hover:text-white p-1">
          <X size={12} />
        </button>
      </div>
      <p>{d}</p>
      <div className="flex gap-2 mt-2">
        <button className="flex-1 border border-black bg-[#c0c0c0] active:bg-gray-400">Yes</button>
        <button className="flex-1 border border-black bg-[#c0c0c0] active:bg-gray-400">No</button>
      </div>
    </div>
  );
};

export default B;