import React, { useState } from 'react';

const C: React.FC = () => {
  const [d, setD] = useState(false);

  const e = (f: React.FormEvent) => {
    f.preventDefault();
    setD(true);
    setTimeout(() => setD(false), 5000);
  };

  return (
    <section id="dialup" className="py-24 bg-[#008080] relative">

      {d && (
        <div className="fixed inset-0 z-[99999] bg-[#0000AA] text-white font-mono p-8 md:p-16 text-xl md:text-2xl cursor-none overflow-hidden flex flex-col items-center justify-center text-center">
          <h1 className="bg-[#AAAAAA] text-[#0000AA] px-4 mb-8 font-bold">WINDOWS</h1>
          <p className="mb-8 text-left max-w-3xl">
            A fatal exception 0E has occurred at 0028:C0011E36 in VXD VMM(01) + 00010E36. The current application will be terminated.
          </p>
          <ul className="list-disc text-left max-w-3xl mb-8 space-y-4 pl-8">
            <li>Press any key to terminate the current application.</li>
            <li>Press CTRL+ALT+DEL again to restart your computer. You will lose any unsaved information in all applications.</li>
          </ul>
          <p className="animate-pulse mt-12">Press any key to continue _</p>
        </div>
      )}

      <div className="max-w-md mx-auto bg-[#c0c0c0] border-2 border-white border-r-black border-b-black p-1 shadow-[8px_8px_0_#000]">
        <div className="bg-[#000080] text-white px-2 py-1 mb-4 font-bold">
          SIGN_GUESTBOOK.EXE
        </div>

        <form onSubmit={e} className="p-4 space-y-6">
          <div>
            <label className="block text-xl mb-1">NICKNAME:</label>
            <input
              type="text"
              required
              className="w-full bg-white border-2 border-[#808080] border-r-white border-b-white p-2 font-mono text-xl shadow-[inset_2px_2px_0_#000] focus:outline-none focus:bg-[#ffffcc]"
            />
          </div>
          <div>
            <label className="block text-xl mb-1">MESSAGE:</label>
            <textarea
              rows={4}
              required
              className="w-full bg-white border-2 border-[#808080] border-r-white border-b-white p-2 font-mono text-xl shadow-[inset_2px_2px_0_#000] focus:outline-none focus:bg-[#ffffcc]"
            ></textarea>
          </div>

          <button
            type="submit"
            className="w-full py-2 bg-[#c0c0c0] border-2 border-white border-r-black border-b-black text-black font-bold text-xl active:border-[#808080] active:border-r-white active:border-b-white active:translate-y-1"
          >
            SIGN GUESTBOOK
          </button>
        </form>
      </div>
    </section>
  );
};

export default C;