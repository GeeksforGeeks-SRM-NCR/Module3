import React, { useState } from 'react';

const F: React.FC = () => {
  const [g, setG] = useState({ x: 0, y: 0 });

  const h = () => {
    const i = (Date.now() % 100) + 50;
    const j = Math.random() > 0.5 ? 1 : -1;
    const k = Math.random() > 0.5 ? 1 : -1;

    setG({
      x: j * i,
      y: k * i
    });
  };

  return (
    <section className="min-h-screen flex flex-col items-center justify-center relative overflow-hidden pb-20 pt-20">

      <div className="relative z-10 text-center px-4 mix-blend-hard-light">
        <h1 className="text-4xl md:text-7xl text-[#ff00ff] drop-shadow-[4px_4px_0_rgba(0,0,0,1)] mb-4 animate-pulse">
          WELCOME TO<br />THE DATASTREAM
        </h1>
        <div className="bg-[#000080] text-white inline-block px-4 py-1 text-2xl md:text-3xl border-2 border-white shadow-[4px_4px_0_#000]">
          PLEASE INSERT DISK 2
        </div>
      </div>

      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 pointer-events-none perspective-[1000px] opacity-40 md:opacity-100">
        <div className="cube relative w-full h-full transform-style-3d animate-[spinCube_10s_linear_infinite]">
          {['front', 'back', 'right', 'left', 'top', 'bottom'].map((l, m) => (
            <div key={l} className={`
              absolute w-64 h-64 border-4 border-[#00ff00] bg-black/20 backdrop-blur-sm
              flex items-center justify-center text-[#00ff00] text-6xl font-bold opacity-70
              ${m === 0 ? 'translate-z-[128px]' : ''}
              ${m === 1 ? '-translate-z-[128px] rotate-y-180' : ''}
              ${m === 2 ? 'translate-x-[128px] rotate-y-90' : ''}
              ${m === 3 ? '-translate-x-[128px] rotate-y--90' : ''}
              ${m === 4 ? 'translate-y-[128px] rotate-x-90' : ''}
              ${m === 5 ? '-translate-y-[128px] rotate-x--90' : ''}
            `}>
              NULL
            </div>
          ))}
        </div>
      </div>

      <div className="absolute top-32 md:top-1/4 left-4 md:left-10 w-64 bg-[#c0c0c0] border-2 border-white border-r-[#808080] border-b-[#808080] shadow-[4px_4px_0_#000] z-20">
        <div className="bg-[#000080] px-2 py-1 flex justify-between items-center text-white font-bold">
          <span>WARNING.EXE</span>
          <button
            onMouseEnter={h}
            style={{
              transform: `translate(${g.x}px, ${g.y}px)`,
              transition: 'transform 0.15s cubic-bezier(0.4, 0, 0.2, 1)'
            }}
            className="bg-[#c0c0c0] text-black w-5 h-5 flex items-center justify-center border border-white border-r-black border-b-black text-xs cursor-none"
          >
            X
          </button>
        </div>
        <div className="p-4 text-center">
          <p className="text-xl mb-4 text-black font-vt323">Reality.sys not found.</p>
          <button className="px-4 py-1 border-2 border-white border-r-black border-b-black active:border-black active:border-r-white active:border-b-white bg-[#c0c0c0] text-black font-vt323 text-lg">OK</button>
        </div>
      </div>

      <style>{`
        .transform-style-3d { transform-style: preserve-3d; }
        .translate-z-\\[128px\\] { transform: translateZ(128px); }
        .-translate-z-\\[128px\\] { transform: translateZ(-128px); }
        .translate-x-\\[128px\\] { transform: translateX(128px); }
        .-translate-x-\\[128px\\] { transform: translateX(-128px); }
        .translate-y-\\[128px\\] { transform: translateY(128px); }
        .-translate-y-\\[128px\\] { transform: translateY(-128px); }
        .rotate-y-180 { transform: rotateY(180deg) translateZ(128px); }
        .rotate-y-90 { transform: rotateY(90deg) translateZ(128px); }
        .rotate-y--90 { transform: rotateY(-90deg) translateZ(128px); }
        .rotate-x-90 { transform: rotateX(90deg) translateZ(128px); }
        .rotate-x--90 { transform: rotateX(-90deg) translateZ(128px); }
        
        @keyframes spinCube {
          0% { transform: rotateX(0deg) rotateY(0deg); }
          100% { transform: rotateX(360deg) rotateY(360deg); }
        }
      `}</style>
    </section>
  );
};

export default F;