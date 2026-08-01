import React from 'react';
import { Sun, Mountain, Compass, Heart } from 'lucide-react';

export default function Chapter10Tomorrow() {
  const wishes = [
    "I hope your dreams become reality.",
    "I hope happiness follows you everywhere.",
    "I hope life always protects your smile.",
    "I hope we continue making memories together."
  ];

  return (
    <section className="chapter-section min-h-screen relative flex flex-col justify-center items-center px-4 py-16 bg-gradient-to-b from-slate-950 via-amber-950/40 to-rose-950/60 overflow-hidden">
      {/* Golden Sunrise Sun Ray Canvas Glow */}
      <div className="absolute top-10 w-96 h-96 rounded-full bg-amber-500/20 blur-3xl pointer-events-none animate-pulse-glow" />

      {/* Floating Hot Air Balloons */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-16 left-[12%] text-3xl animate-float opacity-80" style={{ animationDuration: '8s' }}>
          🎈
        </div>
        <div className="absolute top-28 right-[15%] text-4xl animate-float opacity-80" style={{ animationDuration: '11s', animationDelay: '1s' }}>
          🎈
        </div>
        <div className="absolute top-44 left-[45%] text-2xl animate-float opacity-70" style={{ animationDuration: '9s', animationDelay: '2s' }}>
          🕊️
        </div>
      </div>

      {/* Header */}
      <div className="text-center mb-10 space-y-3 z-10 max-w-xl">
        <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-medium uppercase tracking-widest backdrop-blur-md">
          <Sun className="w-3.5 h-3.5 text-amber-400" /> Chapter X • Tomorrow's Horizon
        </span>
        <h2 className="font-serif-title text-3xl md:text-5xl text-gradient-gold">
          As Night Turns to Golden Sunrise
        </h2>
      </div>

      {/* Wishes Cards Grid */}
      <div className="relative max-w-3xl w-full grid grid-cols-1 md:grid-cols-2 gap-6 z-10">
        {wishes.map((wish, idx) => (
          <div
            key={idx}
            className="glass-card rounded-3xl p-6 border border-amber-400/30 flex items-start gap-4 hover:border-amber-300 transition-all duration-300 shadow-lg"
          >
            <div className="w-10 h-10 rounded-2xl bg-amber-500/20 border border-amber-400/30 flex items-center justify-center text-amber-300 shrink-0 mt-1">
              <Heart className="w-5 h-5 fill-amber-300" />
            </div>
            <p className="font-serif-title text-base md:text-lg text-slate-100 font-light leading-relaxed">
              "{wish}"
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
