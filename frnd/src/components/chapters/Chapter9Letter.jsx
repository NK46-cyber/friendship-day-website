import React, { useState } from 'react';
import { Mail, Stamp, Sparkles, Heart } from 'lucide-react';
import { audio } from '../../utils/audio';

export default function Chapter9Letter({ data }) {
  const [isOpen, setIsOpen] = useState(false);

  const handleOpenLetter = () => {
    audio.playChime();
    setIsOpen(true);
  };

  return (
    <section className="chapter-section min-h-screen relative flex flex-col justify-center items-center px-4 py-16">
      {/* Header */}
      <div className="text-center mb-8 space-y-3 z-10 max-w-xl">
        <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs font-medium uppercase tracking-widest backdrop-blur-md">
          <Mail className="w-3.5 h-3.5 text-rose-400" /> Chapter IX • Sealed Letter
        </span>
        <h2 className="font-serif-title text-3xl md:text-5xl text-gradient-rose">
          My Letter to You
        </h2>
        <p className="text-slate-300 text-sm font-light">
          A personal note written straight from the heart.
        </p>
      </div>

      {/* Sealed Envelope / Vintage Parchment */}
      <div className="relative max-w-2xl w-full z-10">
        {!isOpen ? (
          <div
            onClick={handleOpenLetter}
            className="group glass-panel rounded-3xl p-10 md:p-14 text-center cursor-pointer border border-amber-500/40 shadow-[0_20px_50px_rgba(245,158,11,0.2)] hover:border-amber-400 transition-all duration-500 flex flex-col items-center justify-center space-y-6"
          >
            {/* Glowing Red & Gold Wax Seal */}
            <div className="relative w-24 h-24 rounded-full bg-gradient-to-tr from-rose-700 via-rose-600 to-amber-500 flex items-center justify-center shadow-[0_0_40px_rgba(244,63,94,0.8)] border-4 border-amber-300 group-hover:scale-110 transition-transform">
              <Stamp className="w-10 h-10 text-amber-100" />
            </div>

            <div className="space-y-2">
              <h3 className="font-serif-title text-2xl text-amber-200">
                To: {data.herName}
              </h3>
              <p className="text-xs text-slate-400 uppercase tracking-widest">
                Tap the wax seal to break & read
              </p>
            </div>
          </div>
        ) : (
          <div className="bg-amber-50 text-slate-900 rounded-3xl p-8 md:p-12 shadow-2xl border-8 border-amber-100/40 relative space-y-6 animate-float">
            {/* Stamp Detail */}
            <div className="flex justify-between items-center border-b border-amber-200/80 pb-4">
              <span className="font-mono text-xs text-amber-800 uppercase tracking-widest">Private & Confidential</span>
              <Heart className="w-5 h-5 text-rose-500 fill-rose-500" />
            </div>

            {/* Letter Text */}
            <div className="font-serif-title text-slate-800 leading-relaxed space-y-4 text-base md:text-lg whitespace-pre-line">
              {data.letterContent}
            </div>

            {/* Glowing Wax Seal Stamp Footer */}
            <div className="pt-6 border-t border-amber-200/80 flex items-center justify-between">
              <div className="flex items-center gap-2 text-rose-600 font-handwriting text-xl">
                <Sparkles className="w-4 h-4 text-amber-600" /> Sealed with Memories
              </div>

              <div className="w-12 h-12 rounded-full bg-rose-600 border-2 border-amber-300 flex items-center justify-center text-white text-xs font-bold shadow-md">
                ❤️
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
