"use client";

import { motion } from "framer-motion";
import { soundFx } from "@/lib/sound";
import { BookOpen } from "lucide-react";

export default function Chapter2Section() {
  const handlePageHover = () => {
    soundFx.playPageFlip();
  };

  return (
    <section className="relative w-full h-screen flex flex-col items-center justify-center text-center px-4 overflow-hidden snap-start select-none bg-gradient-to-b from-[#04040d] via-[#091512] to-[#03070b]">
      {/* Background Mystical Enchanted Forest Glow & Crystals */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-teal-900/30 via-emerald-950/20 to-black pointer-events-none" />

      {/* Floating Crystal Shimmer Lights */}
      <div className="absolute top-1/4 left-10 w-24 h-24 bg-emerald-500/20 rounded-full blur-2xl animate-pulse" />
      <div className="absolute bottom-1/4 right-12 w-32 h-32 bg-cyan-500/20 rounded-full blur-2xl animate-pulse" style={{ animationDelay: "1s" }} />

      {/* Chapter Title & Header Tag */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="relative z-10 mb-8 flex flex-col items-center"
      >
        <span className="text-xs uppercase tracking-[0.3em] text-amber-500 font-bold mb-3">
          CHAPTER II
        </span>
        <h2 className="font-serif text-3xl sm:text-5xl font-normal text-gradient-gold tracking-wide">
          Where It All Began
        </h2>
      </motion.div>

      {/* Realistic Interactive Book Container */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9, rotateX: 15 }}
        whileInView={{ opacity: 1, scale: 1, rotateX: 0 }}
        transition={{ duration: 1, ease: "easeOut" }}
        onMouseEnter={handlePageHover}
        className="relative z-10 max-w-3xl w-full bg-[#FAF6EE] text-amber-950 p-10 sm:p-16 rounded-2xl border-4 border-[#8B4513]/40 shadow-[0_20px_60px_rgba(0,0,0,0.8)] flex flex-col items-center justify-between min-h-[360px] transform hover:scale-[1.01] transition-transform duration-300"
      >
        {/* Paper Texture Overlay */}
        <div className="absolute inset-0 bg-[radial-gradient(#d4a373_1px,transparent_1px)] [background-size:16px_16px] opacity-10 pointer-events-none rounded-xl" />

        {/* Top Book Icon */}
        <div className="text-amber-800/70 mb-6">
          <BookOpen className="w-8 h-8 stroke-[1.5]" />
        </div>

        {/* Book Quote - EXACT FIGMA TEXT */}
        <blockquote className="font-serif text-xl sm:text-3xl md:text-4xl italic font-normal text-amber-950 leading-relaxed max-w-2xl my-auto drop-shadow-sm">
          "Every unforgettable friendship begins with one ordinary moment."
        </blockquote>

        {/* Bottom Book Icon */}
        <div className="text-amber-800/70 mt-6">
          <BookOpen className="w-8 h-8 stroke-[1.5]" />
        </div>
      </motion.div>
    </section>
  );
}
