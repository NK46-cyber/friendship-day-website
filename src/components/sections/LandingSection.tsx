"use client";

import { motion } from "framer-motion";
import { soundFx } from "@/lib/sound";
import { Sparkles } from "lucide-react";

interface LandingSectionProps {
  onStart: () => void;
}

export default function LandingSection({ onStart }: LandingSectionProps) {
  const handleClick = () => {
    soundFx.startAmbientPad();
    soundFx.playButtonClick();
    onStart();
  };

  return (
    <section className="relative w-full h-screen flex flex-col items-center justify-center text-center px-4 overflow-hidden snap-start select-none">
      {/* Constellation Canvas lines in background */}
      <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-40">
        <g stroke="rgba(216, 180, 254, 0.25)" strokeWidth="1" fill="none">
          <motion.path
            d="M 200,150 L 350,280 L 500,200 L 650,350 L 800,180 L 1050,300"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 3.5, ease: "easeInOut" }}
          />
          <motion.path
            d="M 150,550 L 320,420 L 520,500 L 720,410 L 920,560"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 4, ease: "easeInOut", delay: 0.5 }}
          />
          {/* Diamond constellation surrounding text */}
          <motion.polygon
            points="50% 25%, 70% 50%, 50% 75%, 30% 50%"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 0.3, scale: 1 }}
            transition={{ duration: 2.5, ease: "easeOut", delay: 1 }}
          />
        </g>
      </svg>

      {/* Radiant Glow Behind Text */}
      <div className="absolute w-[500px] h-[500px] bg-purple-900/20 rounded-full blur-[120px] pointer-events-none animate-pulse-slow" />

      {/* Main Content */}
      <div className="relative z-10 max-w-4xl mx-auto flex flex-col items-center">
        {/* Subtitle Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-purple-500/30 bg-purple-950/40 backdrop-blur-md mb-8"
        >
          <Sparkles className="w-3.5 h-3.5 text-purple-400" />
          <span className="text-xs uppercase tracking-[0.3em] text-purple-300 font-semibold">
            AN ETERNAL BOND
          </span>
        </motion.div>

        {/* Main Heading - EXACT Figma Wording */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.8 }}
          className="font-serif text-4xl sm:text-6xl md:text-7xl font-normal leading-[1.25] text-gradient-cosmic max-w-3xl mb-12 tracking-wide"
        >
          Out of billions of people... That one become unforgettable.
        </motion.h1>

        {/* Button - EXACT Figma Wording */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 1.3 }}
          className="relative group"
        >
          {/* Button Outer Pulsing Glow */}
          <div className="absolute -inset-1 bg-gradient-to-r from-purple-600 to-teal-400 rounded-full blur-md opacity-75 group-hover:opacity-100 transition duration-500 group-hover:blur-lg animate-tilt" />

          <button
            onClick={handleClick}
            className="relative px-10 py-4 bg-gradient-to-r from-indigo-600 via-purple-600 to-teal-500 rounded-full text-white font-medium text-lg tracking-wide shadow-2xl flex items-center justify-center gap-2 transition-all duration-300 transform group-hover:scale-105 active:scale-95 border border-white/20"
          >
            <span>Begin Our Journey ❤️</span>
          </button>
        </motion.div>
      </div>

      {/* Floating scroll prompt */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.6 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-8 flex flex-col items-center gap-2 text-xs text-purple-300/60 uppercase tracking-widest pointer-events-none"
      >
        <span>Scroll to Explore</span>
        <div className="w-5 h-8 border border-purple-400/40 rounded-full flex justify-center p-1">
          <div className="w-1 h-2 bg-purple-400 rounded-full animate-bounce" />
        </div>
      </motion.div>
    </section>
  );
}
