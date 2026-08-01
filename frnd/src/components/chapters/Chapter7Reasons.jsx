import React, { useState } from 'react';
import { Gem, RotateCw, Heart } from 'lucide-react';
import { audio } from '../../utils/audio';

export default function Chapter7Reasons({ data }) {
  const [flippedCards, setFlippedCards] = useState({});
  const [allFlipped, setAllFlipped] = useState(false);

  const handleCardClick = (idx) => {
    audio.playChime();
    setFlippedCards((prev) => ({ ...prev, [idx]: !prev[idx] }));
  };

  const handleFlipAll = () => {
    audio.playChime();
    const nextState = !allFlipped;
    setAllFlipped(nextState);
    const newFlipped = {};
    data.reasons.forEach((_, idx) => {
      newFlipped[idx] = nextState;
    });
    setFlippedCards(newFlipped);
  };

  return (
    <section className="chapter-section min-h-screen relative flex flex-col justify-center items-center px-4 py-16">
      {/* Header */}
      <div className="text-center mb-10 space-y-3 z-10 max-w-xl">
        <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs font-medium uppercase tracking-widest backdrop-blur-md">
          <Gem className="w-3.5 h-3.5 text-rose-400" /> Chapter VII • Crystal Reflections
        </span>
        <h2 className="font-serif-title text-3xl md:text-5xl text-gradient-rose">
          20 Reasons You Are Amazing
        </h2>
        <p className="text-slate-300 text-sm font-light">
          Click any crystal card to flip it in 3D and reveal a reason.
        </p>

        <button
          onClick={handleFlipAll}
          className="mt-3 px-5 py-2 rounded-full bg-white/10 border border-white/20 text-slate-200 hover:bg-white/20 transition-all text-xs font-medium uppercase tracking-wider inline-flex items-center gap-2"
        >
          <RotateCw className="w-3.5 h-3.5" /> {allFlipped ? 'Reset All Cards' : 'Flip All 20 Cards ✨'}
        </button>
      </div>

      {/* 20 3D Crystal Cards Grid */}
      <div className="relative max-w-6xl w-full grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 md:gap-5 z-10">
        {data.reasons.map((reason, idx) => {
          const isFlipped = flippedCards[idx];
          return (
            <div
              key={idx}
              onClick={() => handleCardClick(idx)}
              className="perspective-1000 h-40 cursor-pointer group"
            >
              <div
                className={`relative w-full h-full duration-500 transform-style-3d transition-transform ${
                  isFlipped ? 'rotate-y-180' : ''
                }`}
              >
                {/* Front Side */}
                <div className="absolute inset-0 backface-hidden glass-card-crystal rounded-2xl p-4 flex flex-col items-center justify-center text-center border border-white/20 shadow-lg group-hover:border-rose-400/50">
                  <div className="w-8 h-8 rounded-full bg-rose-500/20 flex items-center justify-center text-rose-300 mb-2 font-mono text-xs font-bold">
                    #{idx + 1}
                  </div>
                  <Gem className="w-6 h-6 text-amber-300 animate-pulse" />
                  <span className="mt-2 text-[10px] uppercase tracking-widest text-slate-400">Click to Flip</span>
                </div>

                {/* Back Side */}
                <div className="absolute inset-0 backface-hidden rotate-y-180 bg-gradient-to-tr from-rose-950/80 via-purple-900/80 to-slate-900/90 backdrop-blur-xl rounded-2xl p-4 flex flex-col items-center justify-center text-center border border-rose-400/60 shadow-[0_0_20px_rgba(244,63,94,0.4)]">
                  <Heart className="w-5 h-5 text-rose-400 fill-rose-400 mb-1" />
                  <p className="font-serif-title text-xs md:text-sm font-medium text-slate-100 leading-snug">
                    {reason}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
