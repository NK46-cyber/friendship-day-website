"use client";

import { motion } from "framer-motion";

export default function Chapter1Section() {
  return (
    <section className="relative w-full h-screen flex flex-col items-center justify-center text-center px-4 overflow-hidden snap-start select-none bg-gradient-to-b from-[#050512] via-[#0b0c26] to-[#04040d]">
      {/* Background Moon Artwork */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 180, repeat: Infinity, ease: "linear" }}
        className="absolute top-12 right-[10%] md:right-[15%] w-48 h-48 sm:w-64 sm:h-64 rounded-full bg-gradient-to-tr from-slate-200 via-purple-100 to-indigo-200 opacity-80 shadow-[0_0_80px_rgba(255,255,255,0.4)] pointer-events-none overflow-hidden"
      >
        {/* Moon texture craters */}
        <div className="absolute top-8 left-12 w-12 h-12 bg-gray-400/20 rounded-full blur-xs" />
        <div className="absolute top-24 left-28 w-16 h-16 bg-gray-400/20 rounded-full blur-xs" />
        <div className="absolute bottom-10 left-16 w-20 h-20 bg-gray-400/20 rounded-full blur-xs" />
      </motion.div>

      {/* Aurora Rays Background */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-teal-500/20 via-purple-900/30 to-transparent pointer-events-none mix-blend-screen" />

      {/* Drifting Clouds Artwork */}
      <motion.div
        animate={{ x: [-50, 50, -50] }}
        transition={{ duration: 25, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-0 w-full h-48 bg-gradient-to-t from-purple-950/60 via-indigo-950/30 to-transparent pointer-events-none blur-md"
      />

      {/* Central Floating Glass Card */}
      <motion.div
        initial={{ opacity: 0, y: 40, scale: 0.95 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 1, ease: "easeOut" }}
        viewport={{ once: false }}
        className="relative z-10 max-w-2xl w-full p-8 sm:p-12 glass-card rounded-3xl border border-white/15 shadow-[0_15px_50px_rgba(0,0,0,0.6)] backdrop-blur-2xl flex flex-col items-center"
      >
        {/* Header Tag - EXACT FIGMA TEXT */}
        <span className="text-xs uppercase tracking-[0.25em] text-amber-400 font-bold mb-4">
          CHAPTER I: A UNIVERSE CREATED FOR YOU
        </span>

        {/* Script Title - EXACT FIGMA TEXT */}
        <h2 className="font-script text-5xl sm:text-7xl font-normal text-purple-100 mb-6 tracking-wide drop-shadow-lg">
          Welcome, Miss Pranjal
        </h2>

        {/* Subtitle - EXACT FIGMA TEXT */}
        <p className="font-serif text-lg sm:text-2xl text-purple-200/90 mb-6 font-light leading-relaxed">
          Today isn't just Friendship Day... Today is a celebration of you.
        </p>

        {/* Divider line */}
        <div className="w-24 h-[1px] bg-gradient-to-r from-transparent via-purple-400/50 to-transparent mb-6" />

        {/* Body Paragraph - EXACT FIGMA TEXT */}
        <p className="text-sm sm:text-base text-gray-300 font-sans font-light leading-relaxed max-w-lg">
          In a sky full of transient shooting stars, you became my constant north. This space is a celebration of every giggle, every late-night crisis, and every silent promise.
        </p>
      </motion.div>
    </section>
  );
}
