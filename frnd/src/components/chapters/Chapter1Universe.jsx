import React, { useState, useEffect } from 'react';
import { Moon, Sparkles } from 'lucide-react';
import { audio } from '../../utils/audio';

export default function Chapter1Universe({ data, onMoonClick }) {
  const [showButterflies, setShowButterflies] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setShowButterflies(true), 4000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section className="chapter-section min-h-screen relative flex flex-col justify-center items-center text-center px-4 overflow-hidden">
      {/* Floating Soft Glowing Moon (Easter Egg Trigger) */}
      <div
        onClick={() => {
          audio.playChime();
          onMoonClick();
        }}
        title="Click the moon..."
        className="absolute top-12 right-8 md:top-16 md:right-16 cursor-pointer group transition-transform hover:scale-110 active:scale-95"
      >
        <div className="relative">
          <Moon className="w-16 h-16 md:w-20 md:h-20 text-amber-100 fill-amber-50 drop-shadow-[0_0_25px_rgba(251,191,36,0.8)]" />
          <div className="absolute inset-0 bg-amber-300/20 rounded-full blur-xl group-hover:bg-amber-300/40 transition-colors" />
        </div>
      </div>

      {/* Floating Animated Butterflies */}
      {showButterflies && (
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          {[1, 2, 3, 4, 5, 6].map((idx) => (
            <div
              key={idx}
              className="absolute text-2xl animate-float opacity-80"
              style={{
                top: `${15 + idx * 12}%`,
                left: `${10 + (idx * 15) % 80}%`,
                animationDelay: `${idx * 0.8}s`,
                animationDuration: `${5 + idx}s`
              }}
            >
              🦋
            </div>
          ))}
        </div>
      )}

      {/* Main Chapter Content */}
      <div className="max-w-3xl z-10 space-y-6">
        <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs font-medium uppercase tracking-widest backdrop-blur-md">
          <Sparkles className="w-3.5 h-3.5" /> Chapter I • Celestial Prelude
        </span>

        <h1 className="font-handwriting text-5xl md:text-7xl lg:text-8xl text-gradient-rose drop-shadow-md tracking-wide">
          Welcome, {data.herName}
        </h1>

        <p className="font-serif-title text-xl md:text-3xl text-slate-200 leading-relaxed font-light">
          Today isn't just Friendship Day... <br />
          <span className="text-gradient-gold font-normal">Today is a celebration of you.</span>
        </p>

        <p className="text-sm md:text-base text-slate-400 max-w-xl mx-auto font-light leading-relaxed">
          Every star in this endless sky was placed here to remind you of how much brightness you bring into the world.
        </p>
      </div>
    </section>
  );
}
