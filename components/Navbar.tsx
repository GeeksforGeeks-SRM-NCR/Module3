import React, { useState, useRef } from 'react';
import { Monitor, Minus, Square, X } from 'lucide-react';

const G: React.FC = () => {
  const [n, setN] = useState("");
  const o = useRef(0);

  React.useEffect(() => {
    const p = setInterval(() => {
      o.current -= 60000;
      const q = new Date(Date.now() + o.current);
      setN(q.toLocaleTimeString());
    }, 1000);
    return () => clearInterval(p);
  }, []);

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-[#c0c0c0] border-b-2 border-white shadow-[0_2px_0_#808080] px-2 py-1 flex justify-between items-center select-none">

      <div className="md:hidden mr-2">
        <button className="flex items-center gap-1 px-2 py-0.5 border-2 border-white border-r-black border-b-black shadow-[1px_1px_0_black] active:border-[#808080] active:border-r-white active:border-b-white active:translate-y-[1px] font-bold italic">
          <img src="https://win98icons.alexmeub.com/icons/png/windows-0.png" className="w-4 h-4" />
          Start
        </button>
      </div>

      <div className="flex items-center gap-2 bg-white border-2 border-[#808080] border-r-white border-b-white px-2 py-0.5 w-full max-w-xl shadow-[inset_2px_2px_0_#000]">
        <Monitor className="w-4 h-4 text-blue-800" />
        <span className="text-sm md:text-xl tracking-tight text-blue-900 truncate font-mono">
          C:\CYBER_PALM\SYSTEM_32\HOME.EXE
        </span>
      </div>

      <div className="hidden md:flex gap-1 ml-4">
        <button className="w-6 h-6 bg-[#c0c0c0] border-2 border-white border-r-[#808080] border-b-[#808080] flex items-center justify-center active:border-[#808080] active:border-r-white active:border-b-white active:translate-y-[1px]">
          <Minus size={12} className="text-black" />
        </button>
        <button className="w-6 h-6 bg-[#c0c0c0] border-2 border-white border-r-[#808080] border-b-[#808080] flex items-center justify-center active:border-[#808080] active:border-r-white active:border-b-white active:translate-y-[1px]">
          <Square size={10} className="text-black" />
        </button>
        <button className="w-6 h-6 bg-[#c0c0c0] border-2 border-white border-r-[#808080] border-b-[#808080] flex items-center justify-center active:border-[#808080] active:border-r-white active:border-b-white active:translate-y-[1px]">
          <X size={12} className="text-black" />
        </button>
      </div>

      <div className="hidden md:flex items-center gap-2 ml-4 border-2 border-[#808080] border-r-white border-b-white px-3 py-1 bg-[#c0c0c0] shadow-[inset_2px_2px_0_#fff]">
        <img src="https://win98icons.alexmeub.com/icons/png/loudspeaker_rays-0.png" className="w-4 h-4" />
        <span className="text-lg w-24 text-center">{n}</span>
      </div>
    </nav>
  );
};

export default G;