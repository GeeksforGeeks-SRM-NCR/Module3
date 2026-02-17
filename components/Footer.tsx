import React from 'react';

const E: React.FC = () => {
  return (
    <footer className="bg-[#c0c0c0] border-t-2 border-white p-2">
      <div className="border-2 border-[#808080] border-r-white border-b-white bg-black text-[#00ff00] p-2 font-mono text-xl overflow-hidden whitespace-nowrap">
        <div className="animate-[marquee_10s_linear_infinite] inline-block">
          *** SYSTEM SHUTTING DOWN *** DO NOT TURN OFF YOUR COMPUTER *** IT IS NOW SAFE TO TURN OFF YOUR COMPUTER *** COPYRIGHT 2026 CYBER_PALM ***
        </div>
      </div>
      <style>{`
        @keyframes marquee {
          0% { transform: translateX(100%); }
          100% { transform: translateX(-100%); }
        }
      `}</style>
    </footer>
  );
};

export default E;