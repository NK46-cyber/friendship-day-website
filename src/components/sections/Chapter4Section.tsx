"use client";

import { motion } from "framer-motion";
import { soundFx } from "@/lib/sound";

interface GratitudeCard {
  title: string;
  description: string;
  glowColor: string;
}

const GRATITUDE_ITEMS: GratitudeCard[] = [
  {
    title: "Thank you for believing in me",
    description: "When my own voice was a whisper, your belief was a roaring anchor.",
    glowColor: "from-rose-500/30 to-red-600/10",
  },
  {
    title: "Thank you for making ordinary days beautiful",
    description: "A simple cup of tea, a rainy afternoon, transformed into poetry by your presence.",
    glowColor: "from-pink-500/30 to-purple-600/10",
  },
  {
    title: "Thank you for always staying",
    description: "While others danced in the sunlight of my life, you stood steady during the storm.",
    glowColor: "from-amber-500/30 to-yellow-600/10",
  },
  {
    title: "Thank you for accepting me as I am",
    description: "No pretenses, no curated masks. With you, I am entirely, wonderfully myself.",
    glowColor: "from-emerald-500/30 to-teal-600/10",
  },
  {
    title: "Thank you for your patience",
    description: "For holding space when I was lost, and waiting for me to find my way back.",
    glowColor: "from-cyan-500/30 to-blue-600/10",
  },
  {
    title: "Thank you for being you",
    description: "The universe is infinitely brighter just because your soul exists in it.",
    glowColor: "from-purple-500/30 to-indigo-600/10",
  },
];

export default function Chapter4Section() {
  const handleHoverCard = () => {
    soundFx.playStarClick();
  };

  return (
    <section className="relative w-full min-h-screen flex flex-col items-center justify-between py-12 px-6 lg:px-16 overflow-hidden snap-start select-none bg-gradient-to-b from-[#04040e] via-[#051412] to-[#04090c]">
      {/* Background Pollen & Fireflies Soft Glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-teal-950/30 via-emerald-950/20 to-black pointer-events-none" />

      {/* Top Header Area */}
      <div className="relative z-10 max-w-4xl text-center mb-8">
        {/* Header Tag - EXACT FIGMA TEXT */}
        <span className="text-xs uppercase tracking-[0.3em] text-teal-400 font-bold mb-3 inline-block">
          CHAPTER IV: GARDEN OF GRATITUDE
        </span>

        {/* Main Title - EXACT FIGMA TEXT */}
        <h2 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-normal text-gradient-cosmic tracking-wide">
          Every bloom remembers your kindness
        </h2>
      </div>

      {/* 6 Grid Cards */}
      <div className="relative z-10 max-w-6xl w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 my-auto">
        {GRATITUDE_ITEMS.map((item, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: idx * 0.1 }}
            onMouseEnter={handleHoverCard}
            className="glass-card glass-card-hover p-6 rounded-2xl border border-white/10 flex flex-col justify-between relative overflow-hidden group min-h-[160px]"
          >
            {/* Soft blooming background glow on hover */}
            <div
              className={`absolute inset-0 bg-gradient-to-br ${item.glowColor} opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none`}
            />

            {/* Bloom Icon Indicator */}
            <div className="flex items-center gap-3 mb-3">
              <div className="w-4 h-4 rounded-full bg-gradient-to-r from-teal-400 to-emerald-300 shadow-[0_0_10px_#2ec4b6] group-hover:scale-125 transition-transform" />
              {/* Card Title - EXACT FIGMA TEXT */}
              <h3 className="font-serif text-lg font-bold text-white group-hover:text-teal-200 transition-colors">
                {item.title}
              </h3>
            </div>

            {/* Description Paragraph - EXACT FIGMA TEXT */}
            <p className="text-xs sm:text-sm text-gray-300 font-light leading-relaxed group-hover:text-white transition-colors">
              {item.description}
            </p>
          </motion.div>
        ))}
      </div>

      {/* Bottom Script Text - EXACT FIGMA TEXT */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 0.8 }}
        transition={{ duration: 1, delay: 0.8 }}
        className="relative z-10 text-left w-full max-w-6xl mt-8"
      >
        <p className="font-script text-2xl sm:text-3xl text-teal-200/80 italic">
          Planted in the quietest corners of my heart...
        </p>
      </motion.div>
    </section>
  );
}
