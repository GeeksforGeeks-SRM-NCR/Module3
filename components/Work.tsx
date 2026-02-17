import React from 'react';

const K: React.FC = () => {
  return (
    <section className="py-24 bg-black text-[#00ff00] font-mono px-4 overflow-hidden">
      <div className="max-w-4xl mx-auto border-2 border-[#00ff00] p-8 shadow-[0_0_20px_#00ff00] relative">
        <div className="absolute top-0 left-0 bg-[#00ff00] text-black px-2 font-bold">TERMINAL_ACCESS</div>

        <div className="space-y-4 text-lg md:text-xl">
          <p>{'>'} CHECKING_SYSTEM_INTEGRITY...</p>
          <p>{'>'} CPU: NEURAL_NET_PROCESSOR (OVERHEATING)</p>
          <p>{'>'} RAM: 64KB (INSUFFICIENT FOR REALITY)</p>
          <p>{'>'} GPU: RENDERING_VOID...</p>
          <br />
          <p className="animate-pulse">{'>'} _</p>
        </div>

        <div className="absolute inset-0 pointer-events-none opacity-20 flex flex-wrap content-start overflow-hidden text-xs break-all">
          {Array(1000).fill(0).map(() => Math.random() > 0.5 ? '1' : '0')}
        </div>
      </div>
    </section>
  );
};

export default K;