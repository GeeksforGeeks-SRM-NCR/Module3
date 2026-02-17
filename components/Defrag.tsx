import React from 'react';

const D: React.FC = () => {
  const e = Array(24).fill(null);

  const f = [
    "https://images.unsplash.com/photo-1550684848-fac1c5b4e853?q=80&w=800",
    "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=800",
    "https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=800",
    "https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=800"
  ];

  return (
    <section className="py-24 px-4 bg-[#c0c0c0]">
      <div className="max-w-5xl mx-auto border-2 border-white border-r-[#808080] border-b-[#808080] bg-[#dfdfdf] p-1">
        <div className="bg-[#000080] text-white px-2 py-1 mb-2 font-bold flex justify-between">
          <span>DEFRAG_UTILITY.EXE</span>
          <span>[■■■□□] 60%</span>
        </div>

        <div className="p-4 grid grid-cols-2 md:grid-cols-4 gap-4">
          {f.map((g, h) => (
            <div key={h} className="relative aspect-square border-2 border-[#808080] bg-black overflow-hidden group">
              <img
                src={g}
                className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-none"
              />

              <div className="absolute inset-0 bg-transparent group-hover:bg-[url('https://media.giphy.com/media/oEI9uBYSzLpBK/giphy.gif')] mix-blend-screen opacity-0 group-hover:opacity-50 pointer-events-none"></div>

              <div className="absolute bottom-0 left-0 bg-black text-[#00ff00] text-xs p-1 font-mono opacity-0 group-hover:opacity-100">
                SECTOR_CORRUPT
              </div>
            </div>
          ))}

          {e.slice(0, 12).map((_, i) => (
            <div key={`sec-${i}`} className="aspect-square bg-white border border-[#808080] p-1 flex items-center justify-center">
              <div
                className={`w-full h-full ${Math.random() > 0.8 ? 'bg-red-500' : Math.random() > 0.5 ? 'bg-blue-600' : 'bg-green-500'}`}
              ></div>
            </div>
          ))}
        </div>

        <div className="px-4 pb-4">
          <p className="font-mono text-sm mb-1">Status: Optimizing swap file...</p>
          <div className="h-6 border-2 border-[#808080] bg-white relative">
            <div className="absolute top-0 left-0 h-full bg-blue-700 w-2/3 animate-[pulse_0.2s_infinite]"></div>
            <div className="absolute top-0 left-2/3 h-full bg-red-600 w-1/2 animate-[pulse_0.5s_infinite]"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default D;