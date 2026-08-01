import React, { useState } from 'react';
import { Flower2, Heart, Sparkles } from 'lucide-react';
import { audio } from '../../utils/audio';

export default function Chapter4Garden({ data }) {
  const [bloomed, setBloomed] = useState({});

  const handleFlowerClick = (idx) => {
    audio.playChime();
    setBloomed((prev) => ({ ...prev, [idx]: true }));
  };

  return (
    <section className="chapter-section min-h-screen relative flex flex-col justify-center items-center px-4 py-16">
      {/* Chapter Title Header */}
      <div className="text-center mb-12 space-y-3 z-10 max-w-xl">
        <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs font-medium uppercase tracking-widest backdrop-blur-md">
          <Flower2 className="w-3.5 h-3.5 text-emerald-400" /> Chapter IV • Garden of Gratitude
        </span>
        <h2 className="font-serif-title text-3xl md:text-5xl text-gradient-rose">
          Where Gratitude Blooms
        </h2>
        <p className="text-slate-300 text-sm font-light">
          Click or hover on each flower to reveal a heartfelt thank-you message.
        </p>
      </div>

      {/* Flower Blooming Grid */}
      <div className="relative max-w-5xl w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 z-10">
        {data.gratitudeFlowers.map((item, idx) => {
          const isOpen = bloomed[idx];
          return (
            <div
              key={idx}
              onClick={() => handleFlowerClick(idx)}
              onMouseEnter={() => handleFlowerClick(idx)}
              className={`group glass-card rounded-3xl p-6 border border-emerald-500/20 cursor-pointer transition-all duration-500 flex flex-col justify-between ${
                isOpen ? 'bg-emerald-950/20 border-emerald-400/50 shadow-[0_0_30px_rgba(16,185,129,0.25)] scale-102' : 'hover:border-emerald-400/40'
              }`}
            >
              <div className="flex items-center justify-between mb-4">
                <span className="text-4xl transform group-hover:scale-125 transition-transform duration-300">
                  {item.icon}
                </span>
                <Heart className={`w-5 h-5 ${isOpen ? 'text-rose-400 fill-rose-400 animate-pulse' : 'text-slate-600'}`} />
              </div>

              <div className="space-y-2">
                <h3 className="font-serif-title text-xl text-emerald-200 font-semibold">
                  {item.title}
                </h3>
                <p className={`text-sm text-slate-300 leading-relaxed font-light transition-all duration-500 ${isOpen ? 'opacity-100' : 'opacity-60 blur-xs group-hover:blur-none'}`}>
                  {item.text}
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between text-xs text-emerald-400/70">
                <span>{isOpen ? '✨ Bloomed' : 'Click to Bloom'}</span>
                <Sparkles className="w-3.5 h-3.5" />
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
