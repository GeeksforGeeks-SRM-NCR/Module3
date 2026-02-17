import React, { useContext, useEffect, useState } from 'react';
import { I } from '../App';
import { Save, Download, Cpu } from 'lucide-react';

const H: React.FC = () => {
  const { integrity } = useContext(I);
  const [l, setL] = useState([10, 45, 99]);

  useEffect(() => {
    const m = setInterval(() => {
      setL(n => n.map(o => {
        const p = (Math.random() * 5) | 0;
        const q = (Date.now() & 1) ? 1 : -0.5;
        let r = o + (p * q);

        if (r > 110) r = 0;
        if (r < 0) r = 0;
        return r;
      }));
    }, 100);
    return () => clearInterval(m);
  }, []);

  const s = [
    { name: "EMOTION_ENGINE", size: "1.44 MB", type: ".EXE" },
    { name: "DREAM_WEAVER", size: "64 KB", type: ".BAT" },
    { name: "SOUL_KEEPER", size: "ERROR", type: ".DLL" }
  ];

  return (
    <section id="downloads" className="py-24 px-4 bg-[#c0c0c0]">
      <div className="max-w-6xl mx-auto border-2 border-white border-r-[#808080] border-b-[#808080] p-2 bg-[#dfdfdf]">
        <div className="bg-[#000080] text-white px-2 py-1 mb-4 font-bold flex justify-between">
          <span>AVAILABLE_DOWNLOADS</span>
          <span>v.1.0</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 p-4">
          {s.map((t, u) => (
            <div key={u} className="bg-white border-2 border-[#808080] border-r-white border-b-white p-4 shadow-[4px_4px_0_rgba(0,0,0,0.5)] hover:bg-[#000080] hover:text-white group cursor-wait transition-colors">
              <div className="flex justify-center mb-4">
                <Save size={48} className="text-[#808080] group-hover:text-white" />
              </div>
              <h3 className="text-2xl font-bold mb-2 text-center">{t.name}</h3>
              <div className="border-t-2 border-dashed border-[#808080] my-2"></div>
              <div className="flex justify-between text-xl font-mono">
                <span>SIZE:</span>
                <span>{t.size}</span>
              </div>

              <div className="mt-4 border-2 border-[#808080] p-1 bg-[#c0c0c0]">
                <div
                  className="h-4 bg-[#000080] group-hover:bg-[#ff00ff] transition-all duration-75"
                  style={{ width: `${l[u]}%` }}
                ></div>
              </div>

              <button className="mt-4 w-full bg-[#c0c0c0] border-2 border-white border-r-black border-b-black text-black font-bold py-1 active:translate-y-[1px] active:border-r-white active:border-b-white">
                INSTALL
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default H;