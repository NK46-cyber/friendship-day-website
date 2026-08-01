import React from 'react';
import { Heart, Flower, Sparkles } from 'lucide-react';
import { audio } from '../../utils/audio';

export default function Chapter12Forever({ data, onTriggerFlowerShower }) {
  const handleRoseShower = () => {
    audio.playChime();
    onTriggerFlowerShower();
  };

  return (
    <section className="chapter-section min-h-screen relative flex flex-col justify-center items-center text-center px-4 py-16">
      {/* Giant Glowing Heart Background Element */}
      <div className="relative mb-8">
        <div className="absolute inset-0 w-48 h-48 rounded-full bg-rose-500/20 blur-3xl animate-pulse-glow" />
        <Heart className="w-28 h-28 text-rose-500 fill-rose-500 drop-shadow-[0_0_50px_rgba(244,63,94,0.9)] animate-float" />
      </div>

      {/* Main Final Tribute Card */}
      <div className="max-w-2xl w-full glass-panel rounded-3xl p-8 md:p-12 border border-rose-500/40 shadow-[0_0_60px_rgba(244,63,94,0.3)] space-y-6 text-center">
        <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs font-medium uppercase tracking-widest">
          <Sparkles className="w-3.5 h-3.5" /> Chapter XII • Forever & Always
        </span>

        <p className="font-serif-title text-lg md:text-xl text-slate-200 leading-relaxed font-light italic">
          "If friendship had a definition... <br />
          <span className="text-gradient-rose font-normal not-italic">it would probably look a lot like you.</span>"
        </p>

        <p className="text-slate-300 text-sm md:text-base font-light leading-relaxed">
          Thank you for every laugh. Every late-night conversation. Every memory. Every adventure. Every moment. <br />
          No matter where life takes us... <strong className="text-amber-300 font-medium">You'll always have a place in my story.</strong>
        </p>

        <div className="pt-4 space-y-1">
          <p className="font-serif-title text-xl text-rose-300 font-bold">
            Happy Friendship Day.
          </p>
          <p className="font-handwriting text-3xl text-gradient-gold">
            You'll always be my favorite human.
          </p>
        </div>

        {/* Signature */}
        <div className="pt-6 border-t border-white/10 space-y-1">
          <p className="text-xs text-slate-400 font-light">
            Made with love, laughter, and countless memories.
          </p>
          <p className="font-serif-title text-base font-semibold text-rose-400">
            — From [{data.authorName}] ❤️
          </p>
        </div>

        {/* White Rose with Pink Edges Flowers Shower Button */}
        <div className="pt-4">
          <button
            onClick={handleRoseShower}
            className="group relative inline-flex items-center gap-3 px-8 py-4 rounded-full bg-gradient-to-r from-rose-400 via-pink-500 to-amber-400 text-slate-950 font-bold text-sm md:text-base shadow-[0_0_30px_rgba(244,63,94,0.5)] hover:shadow-[0_0_50px_rgba(244,63,94,0.8)] hover:scale-105 transition-all duration-300 active:scale-95"
          >
            <Flower className="w-5 h-5 text-slate-950 animate-spin-slow" />
            <span>White Rose with Pink Edges Flowers Shower ❤️</span>
          </button>
        </div>
      </div>
    </section>
  );
}
