import React, { useEffect } from 'react';
import { PartyPopper, Sparkles, Heart } from 'lucide-react';
import confetti from 'canvas-confetti';
import { audio } from '../../utils/audio';

export default function Chapter11Celebration() {
  useEffect(() => {
    // Continuous Confetti Cannon
    const interval = setInterval(() => {
      audio.playPop();
      confetti({
        particleCount: 50,
        spread: 70,
        origin: { y: 0.7 }
      });
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  const triggerManualBurst = () => {
    audio.playPop();
    confetti({
      particleCount: 150,
      spread: 100,
      origin: { y: 0.5 }
    });
  };

  return (
    <section className="chapter-section min-h-screen relative flex flex-col justify-center items-center text-center px-4 py-16 overflow-hidden">
      {/* Header */}
      <div className="space-y-6 z-10 max-w-2xl">
        <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-rose-500/20 border border-rose-400/40 text-rose-300 text-xs font-medium uppercase tracking-widest backdrop-blur-md">
          <PartyPopper className="w-3.5 h-3.5 text-amber-300" /> Chapter XI • Celebration
        </span>

        <h2 className="font-cinzel text-4xl md:text-6xl lg:text-7xl font-extrabold text-gradient-gold tracking-wider drop-shadow-lg">
          HAPPY FRIENDSHIP DAY
        </h2>

        <p className="font-handwriting text-3xl md:text-5xl text-rose-300 drop-shadow-md">
          "Thank you for existing."
        </p>

        <p className="text-slate-300 text-sm md:text-base font-light max-w-lg mx-auto">
          Tonight, the sky, the stars, the butterflies, and every single memory join together to celebrate you!
        </p>

        <button
          onClick={triggerManualBurst}
          className="mt-6 px-8 py-3.5 rounded-full bg-gradient-to-r from-amber-400 via-rose-500 to-purple-600 text-white font-semibold text-base shadow-[0_0_40px_rgba(245,158,11,0.6)] hover:scale-105 transition-transform active:scale-95 inline-flex items-center gap-2"
        >
          <Sparkles className="w-5 h-5 animate-spin-slow" /> Trigger Fireworks Explosion 🎆
        </button>
      </div>
    </section>
  );
}
