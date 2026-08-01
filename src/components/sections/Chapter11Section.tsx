"use client";

import { useEffect } from "react";
import { motion } from "framer-motion";
import { soundFx } from "@/lib/sound";
import confetti from "canvas-confetti";
import { Sparkles, PartyPopper } from "lucide-react";

export default function Chapter11Section() {
  const triggerCelebration = () => {
    soundFx.playFirework();
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 },
    });
  };

  useEffect(() => {
    // Auto firework burst when section comes into view
    triggerCelebration();
  }, []);

  return (
    <section className="relative w-full h-screen flex flex-col items-center justify-center text-center px-6 overflow-hidden snap-start select-none bg-gradient-to-b from-[#1a052b] via-[#3c096c] to-[#0d021a]">
      {/* Radiant Fireworks Background Glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-pink-500/20 via-purple-600/20 to-transparent pointer-events-none" />

      {/* Floating Sparkles & Heart Particles */}
      <motion.div
        animate={{ y: [-20, 20, -20], scale: [1, 1.2, 1] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-1/4 left-1/4 text-pink-400 text-3xl pointer-events-none"
      >
        💖
      </motion.div>
      <motion.div
        animate={{ y: [20, -20, 20], scale: [1, 1.3, 1] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        className="absolute bottom-1/4 right-1/4 text-purple-300 text-4xl pointer-events-none"
      >
        ✨
      </motion.div>

      {/* Main Celebration Content */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1, type: "spring" }}
        className="relative z-10 max-w-4xl glass-card p-10 sm:p-16 rounded-3xl border border-pink-500/30 backdrop-blur-2xl shadow-[0_0_80px_rgba(244,114,182,0.3)] flex flex-col items-center"
      >
        <span className="text-xs uppercase tracking-[0.3em] text-pink-300 font-bold mb-4 flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-amber-400" />
          CHAPTER XI: CELEBRATION
        </span>

        <h2 className="font-serif text-4xl sm:text-7xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-pink-300 via-purple-200 to-amber-300 mb-6 leading-tight drop-shadow-xl">
          Happy Friendship Day, Pranjal! 🎉
        </h2>

        <p className="text-lg sm:text-2xl text-purple-100 font-light max-w-2xl leading-relaxed mb-8">
          Here's to endless laughter, shared secrets, and a lifetime of unforgettable adventures.
        </p>

        {/* Interactive Firework Trigger */}
        <button
          onClick={triggerCelebration}
          className="px-8 py-3.5 rounded-full bg-gradient-to-r from-pink-500 to-purple-600 text-white font-medium text-base shadow-lg hover:scale-105 active:scale-95 transition-all flex items-center gap-2 border border-white/20"
        >
          <PartyPopper className="w-5 h-5" />
          <span>Celebrate Again ✨</span>
        </button>
      </motion.div>
    </section>
  );
}
