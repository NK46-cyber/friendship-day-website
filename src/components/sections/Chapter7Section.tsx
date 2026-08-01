"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { soundFx } from "@/lib/sound";
import { Sparkles, Heart, Shield, Compass } from "lucide-react";

interface QualityCard {
  title: string;
  backText: string;
  icon: typeof Sparkles;
  gradient: string;
}

const QUALITIES: QualityCard[] = [
  {
    title: "Kindness",
    backText: "A heart that listens with infinite empathy and warmth.",
    icon: Heart,
    gradient: "from-rose-500/20 via-purple-500/20 to-indigo-500/20",
  },
  {
    title: "Resilience",
    backText: "A quiet strength that turns obstacles into stepping stones.",
    icon: Shield,
    gradient: "from-amber-500/20 via-orange-500/20 to-red-500/20",
  },
  {
    title: "Genuineness",
    backText: "Pure authenticity that lights up every room you enter.",
    icon: Sparkles,
    gradient: "from-teal-500/20 via-cyan-500/20 to-blue-500/20",
  },
  {
    title: "Wisdom",
    backText: "Thoughtful perspective that brings clarity in chaotic moments.",
    icon: Compass,
    gradient: "from-purple-500/20 via-indigo-500/20 to-pink-500/20",
  },
];

export default function Chapter7Section() {
  const [flippedIndex, setFlippedIndex] = useState<number | null>(null);

  const handleCardClick = (idx: number) => {
    soundFx.playStarClick();
    setFlippedIndex(flippedIndex === idx ? null : idx);
  };

  return (
    <section className="relative w-full h-screen flex flex-col items-center justify-between py-12 px-6 overflow-hidden snap-start select-none bg-gradient-to-b from-[#020714] via-[#090b20] to-[#04040e]">
      {/* Background Radial Glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-indigo-950/30 via-space-950 to-black pointer-events-none" />

      {/* Header Tag & Title */}
      <div className="relative z-10 text-center max-w-3xl">
        <span className="text-xs uppercase tracking-[0.3em] text-indigo-400 font-bold mb-2 block">
          CHAPTER VII: SPECTRUM OF QUALITIES
        </span>
        <h2 className="font-serif text-3xl sm:text-5xl font-normal text-gradient-cosmic tracking-wide mb-2">
          The Traits That Make You Extraordinary
        </h2>
        <p className="text-xs text-purple-300/70 uppercase tracking-widest">
          (Hover or Click any card to flip)
        </p>
      </div>

      {/* 3D Flip Cards Grid */}
      <div className="relative z-10 max-w-5xl w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 my-auto">
        {QUALITIES.map((quality, idx) => {
          const isFlipped = flippedIndex === idx;
          const IconComponent = quality.icon;

          return (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: idx * 0.15 }}
              onClick={() => handleCardClick(idx)}
              className="perspective-1000 h-64 sm:h-72 cursor-pointer group"
            >
              <div
                className={`relative w-full h-full duration-700 transform-style-3d transition-transform ${
                  isFlipped ? "rotate-y-180" : "group-hover:rotate-y-180"
                }`}
              >
                {/* Front Side */}
                <div className="absolute inset-0 w-full h-full glass-card p-6 rounded-2xl border border-white/15 flex flex-col items-center justify-center text-center backface-hidden shadow-xl bg-gradient-to-br group-hover:border-purple-400/50">
                  <div className="w-14 h-14 rounded-full bg-white/10 flex items-center justify-center mb-6 text-purple-300 group-hover:scale-110 transition-transform">
                    <IconComponent className="w-7 h-7" />
                  </div>
                  <h3 className="font-serif text-2xl font-bold text-white tracking-wide">
                    {quality.title}
                  </h3>
                </div>

                {/* Back Side */}
                <div className="absolute inset-0 w-full h-full glass-card p-6 rounded-2xl border border-purple-400/40 flex flex-col items-center justify-center text-center rotate-y-180 backface-hidden shadow-2xl bg-gradient-to-br from-purple-950/80 to-indigo-950/90">
                  <IconComponent className="w-6 h-6 text-amber-400 mb-4" />
                  <p className="font-serif text-base sm:text-lg text-purple-100 leading-relaxed font-light">
                    "{quality.backText}"
                  </p>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
