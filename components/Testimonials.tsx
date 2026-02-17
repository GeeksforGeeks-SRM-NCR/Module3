import React from 'react';

const J: React.FC = () => {
  const k = [
    { user: "xX_DarkSeer_Xx", color: "text-red-500", msg: "has anyone else seen the glitch in sector 7?" },
    { user: "Neon_Drifter", color: "text-cyan-500", msg: "it's just a rendering error. go back to sleep." },
    { user: "SYS_ADMIN", color: "text-[#00ff00]", msg: "USER 'DarkSeer' HAS BEEN TERMINATED." }
  ];

  return (
    <section className="py-24 bg-[#008080] px-4">
      <div className="max-w-3xl mx-auto bg-white border-2 border-[#808080] border-r-white border-b-white shadow-[8px_8px_0_rgba(0,0,0,0.5)]">
        <div className="bg-gradient-to-r from-[#000080] to-[#1084d0] px-2 py-1 flex justify-between items-center">
          <span className="text-white font-bold text-lg">mIRC32 - [#LOBBY]</span>
          <div className="flex gap-1">
            <button className="w-4 h-4 bg-[#c0c0c0] border border-white border-r-black border-b-black"></button>
            <button className="w-4 h-4 bg-[#c0c0c0] border border-white border-r-black border-b-black"></button>
            <button className="w-4 h-4 bg-[#c0c0c0] border border-white border-r-black border-b-black flex items-center justify-center text-[10px]">X</button>
          </div>
        </div>

        <div className="h-64 bg-white border-2 border-[#808080] border-r-white border-b-white m-2 p-2 overflow-y-scroll font-mono text-lg leading-relaxed shadow-[inset_2px_2px_4px_rgba(0,0,0,0.1)]">
          {k.map((l, m) => (
            <div key={m} className="mb-2">
              <span className={`font-bold ${l.color}`}>&lt;{l.user}&gt;</span>
              <span className="text-black ml-2">{l.msg}</span>
            </div>
          ))}
          <div className="text-[#808080] italic">
            * Disconnected (Connection reset by peer)
          </div>
        </div>

        <div className="p-2 flex gap-2">
          <input type="text" className="w-full border-2 border-[#808080] px-2 font-mono" placeholder="Type a message..." disabled />
          <button className="px-4 bg-[#c0c0c0] border-2 border-white border-r-black border-b-black text-black font-bold">SEND</button>
        </div>
      </div>
    </section>
  );
};

export default J;