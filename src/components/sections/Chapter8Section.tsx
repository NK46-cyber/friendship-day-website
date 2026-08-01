"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { soundFx } from "@/lib/sound";
import confetti from "canvas-confetti";
import { Gem, Lock, Unlock, Sparkles } from "lucide-react";

export default function Chapter8Section() {
  const [activeCrystals, setActiveCrystals] = useState<number[]>([]);
  const [isChestOpen, setIsChestOpen] = useState(false);

  const handleCrystalClick = (id: number) => {
    soundFx.playStarClick();
    if (!activeCrystals.includes(id)) {
      const updated = [...activeCrystals, id];
      setActiveCrystals(updated);

      if (updated.length === 3) {
        // Unlock chest & explode golden fireworks!
        setTimeout(() => {
          setIsChestOpen(true);
          soundFx.playFirework();
          confetti({
            particleCount: 120,
            spread: 90,
            origin: { y: 0.6 },
            colors: ["#ffb703", "#fb8500", "#ffd166", "#ffffff"],
          });
        }, 500);
      }
    }
  };

  return (
    <section className="relative w-full h-screen flex flex-col items-center justify-between py-10 px-6 overflow-hidden snap-start select-none bg-gradient-to-b from-[#04040e] via-[#051812] to-[#040b0e]">
      {/* Background Enchanted Forest Atmosphere */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-emerald-950/40 via-teal-950/20 to-black pointer-events-none" />

      {/* Floating Fireflies & Butterflies */}
      <motion.div
        animate={{ y: [-15, 15, -15], x: [-10, 10, -10] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-1/3 left-16 w-3 h-3 rounded-full bg-emerald-400 blur-xs shadow-[0_0_15px_#34d399]"
      />
      <motion.div
        animate={{ y: [15, -15, 15], x: [10, -10, 10] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        className="absolute bottom-1/3 right-20 w-4 h-4 rounded-full bg-teal-300 blur-xs shadow-[0_0_20px_#2dd4bf]"
      />

      {/* Header Tag & Title */}
      <div className="relative z-10 text-center max-w-3xl">
        <span className="text-xs uppercase tracking-[0.3em] text-emerald-400 font-bold mb-2 block">
          CHAPTER VIII: THE ENCHANTED FOREST
        </span>
        <h2 className="font-serif text-3xl sm:text-5xl font-normal text-gradient-cosmic tracking-wide mb-2">
          Discovering Hidden Treasures
        </h2>
        <p className="text-sm text-emerald-200/80 font-light max-w-md mx-auto">
          Click the 3 glowing forest crystals to unlock the hidden treasure chest!
        </p>
      </div>

      {/* Interactive Forest Scene */}
      <div className="relative z-10 max-w-3xl w-full h-[360px] glass-card rounded-3xl border border-emerald-500/20 shadow-2xl p-6 flex flex-col items-center justify-between my-auto relative">
        {/* Crystal 1 (Top Left) */}
        <button
          onClick={() => handleCrystalClick(1)}
          className={`absolute top-8 left-12 p-3 rounded-full transition-all duration-300 ${
            activeCrystals.includes(1)
              ? "bg-emerald-500/40 border-2 border-emerald-300 shadow-[0_0_25px_#34d399] scale-110"
              : "bg-white/10 hover:bg-white/20 hover:scale-110"
          }`}
        >
          <Gem className={`w-8 h-8 ${activeCrystals.includes(1) ? "text-emerald-300" : "text-emerald-500/60"}`} />
        </button>

        {/* Crystal 2 (Top Right) */}
        <button
          onClick={() => handleCrystalClick(2)}
          className={`absolute top-12 right-16 p-3 rounded-full transition-all duration-300 ${
            activeCrystals.includes(2)
              ? "bg-teal-500/40 border-2 border-teal-300 shadow-[0_0_25px_#2dd4bf] scale-110"
              : "bg-white/10 hover:bg-white/20 hover:scale-110"
          }`}
        >
          <Gem className={`w-8 h-8 ${activeCrystals.includes(2) ? "text-teal-300" : "text-teal-500/60"}`} />
        </button>

        {/* Crystal 3 (Bottom Center Left) */}
        <button
          onClick={() => handleCrystalClick(3)}
          className={`absolute bottom-8 left-1/4 p-3 rounded-full transition-all duration-300 ${
            activeCrystals.includes(3)
              ? "bg-cyan-500/40 border-2 border-cyan-300 shadow-[0_0_25px_#22d3ee] scale-110"
              : "bg-white/10 hover:bg-white/20 hover:scale-110"
          }`}
        >
          <Gem className={`w-8 h-8 ${activeCrystals.includes(3) ? "text-cyan-300" : "text-cyan-500/60"}`} />
        </button>

        {/* Center Treasure Chest Container */}
        <div className="flex flex-col items-center justify-center my-auto z-20">
          <motion.div
            animate={isChestOpen ? { scale: [1, 1.2, 1], rotate: [0, 5, -5, 0] } : {}}
            transition={{ duration: 0.8 }}
            className={`w-28 h-28 rounded-2xl border-4 flex items-center justify-center transition-all duration-500 shadow-2xl ${
              isChestOpen
                ? "bg-gradient-to-tr from-amber-500 to-yellow-300 border-amber-200 shadow-[0_0_50px_#ffb703]"
                : "bg-emerald-950/80 border-emerald-500/40 text-emerald-400"
            }`}
          >
            {isChestOpen ? (
              <Unlock className="w-14 h-14 text-amber-950 animate-bounce" />
            ) : (
              <Lock className="w-12 h-12" />
            )}
          </motion.div>

          {/* Progress / Status */}
          <div className="mt-4 text-center">
            <span className="text-xs uppercase tracking-widest text-emerald-300 font-bold">
              Crystals Collected: {activeCrystals.length} / 3
            </span>
          </div>
        </div>

        {/* Chest Open Message Modal */}
        <AnimatePresence>
          {isChestOpen && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="absolute inset-0 bg-gradient-to-b from-black/90 via-emerald-950/90 to-black/95 backdrop-blur-xl rounded-3xl p-8 flex flex-col items-center justify-center text-center z-30"
            >
              <Sparkles className="w-10 h-10 text-amber-400 mb-4 animate-spin-slow" />
              <h3 className="font-serif text-2xl sm:text-3xl font-bold text-gradient-gold mb-2">
                Treasure Unlocked!
              </h3>
              <p className="font-serif text-lg text-purple-200 italic max-w-md">
                "You are the ultimate treasure in my life."
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
