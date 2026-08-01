"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { soundFx } from "@/lib/sound";
import confetti from "canvas-confetti";
import { RotateCcw, Sparkles } from "lucide-react";

interface RosePetal {
  id: number;
  x: number;
  delay: number;
  duration: number;
  size: number;
  rotation: number;
}

interface Chapter12SectionProps {
  onReplay: () => void;
}

export default function Chapter12Section({ onReplay }: Chapter12SectionProps) {
  const [showRoseShower, setShowRoseShower] = useState(false);
  const [petals, setPetals] = useState<RosePetal[]>([]);

  const handleClickMe = () => {
    soundFx.playHug();
    setShowRoseShower(true);

    // Generate 40 white roses with pink edges floating down
    const newPetals: RosePetal[] = Array.from({ length: 45 }).map((_, i) => ({
      id: i + Date.now(),
      x: Math.random() * 100, // % left position
      delay: Math.random() * 2,
      duration: 4 + Math.random() * 4,
      size: 24 + Math.random() * 20,
      rotation: Math.random() * 360,
    }));
    setPetals(newPetals);

    // Multi-stage confetti shower with white and pink rose colors
    const duration = 3.5 * 1000;
    const animationEnd = Date.now() + duration;
    const colors = ["#ffffff", "#fff0f5", "#ffc0cb", "#ffb6c1", "#ff69b4"];

    const frame = () => {
      confetti({
        particleCount: 4,
        angle: 60,
        spread: 55,
        origin: { x: 0, y: 0.3 },
        colors: colors,
        scalar: 1.2,
      });
      confetti({
        particleCount: 4,
        angle: 120,
        spread: 55,
        origin: { x: 1, y: 0.3 },
        colors: colors,
        scalar: 1.2,
      });

      if (Date.now() < animationEnd) {
        requestAnimationFrame(frame);
      }
    };
    frame();

    setTimeout(() => {
      setShowRoseShower(false);
    }, 6000);
  };

  return (
    <section className="relative w-full h-screen flex flex-col items-center justify-center text-center px-6 overflow-hidden snap-start select-none bg-gradient-to-b from-[#0d021a] via-[#050512] to-[#020205]">
      {/* Giant Glowing Heart SVG formed by gathering stars */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-40">
        <motion.svg
          viewBox="0 0 500 500"
          className="w-[450px] h-[450px] sm:w-[650px] sm:h-[650px] text-pink-500 fill-none stroke-current"
          initial={{ opacity: 0, scale: 0.7 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 2, ease: "easeOut" }}
        >
          <motion.path
            d="M 250,420 C 50,280 20,150 130,80 C 190,40 230,80 250,110 C 270,80 310,40 370,80 C 480,150 450,280 250,420 Z"
            strokeWidth="3"
            strokeDasharray="8 8"
            className="filter drop-shadow-[0_0_20px_#ff4d6d]"
          />
        </motion.svg>
      </div>

      {/* White Rose Petals with Pink Edges Shower Layer */}
      <AnimatePresence>
        {showRoseShower && (
          <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden">
            {petals.map((petal) => (
              <motion.div
                key={petal.id}
                initial={{
                  y: -50,
                  x: `${petal.x}vw`,
                  opacity: 0,
                  rotate: petal.rotation,
                }}
                animate={{
                  y: "105vh",
                  x: `${petal.x + (Math.sin(petal.id) * 15)}vw`,
                  opacity: [0, 1, 1, 0],
                  rotate: petal.rotation + 360,
                }}
                transition={{
                  duration: petal.duration,
                  delay: petal.delay,
                  ease: "easeInOut",
                }}
                className="absolute flex items-center justify-center filter drop-shadow-[0_4px_10px_rgba(255,182,193,0.6)]"
                style={{ width: petal.size, height: petal.size }}
              >
                {/* SVG White Rose Petal with Delicate Pink Gradient Edges */}
                <svg viewBox="0 0 100 100" className="w-full h-full">
                  <defs>
                    <radialGradient
                      id={`roseGrad-${petal.id}`}
                      cx="50%"
                      cy="50%"
                      r="50%"
                    >
                      <stop offset="0%" stopColor="#ffffff" />
                      <stop offset="70%" stopColor="#fff5f7" />
                      <stop offset="90%" stopColor="#ffb6c1" />
                      <stop offset="100%" stopColor="#ff1493" />
                    </radialGradient>
                  </defs>

                  {/* Rose Petal Shape */}
                  <path
                    d="M 50,5 C 20,20 5,45 15,75 C 25,98 75,98 85,75 C 95,45 80,20 50,5 Z"
                    fill={`url(#roseGrad-${petal.id})`}
                    stroke="#ff69b4"
                    strokeWidth="1.5"
                  />
                </svg>
              </motion.div>
            ))}
          </div>
        )}
      </AnimatePresence>

      {/* Main Finale Content */}
      <div className="relative z-10 max-w-3xl flex flex-col items-center">
        {/* Header Tag - EXACT FIGMA TEXT */}
        <motion.span
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-xs uppercase tracking-[0.3em] text-pink-400 font-bold mb-4 inline-block"
        >
          CHAPTER XII: ETERNAL BOND
        </motion.span>

        {/* Title - EXACT FIGMA TEXT */}
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3 }}
          className="font-serif text-4xl sm:text-7xl font-bold text-gradient-gold mb-6 tracking-wide"
        >
          Forever & Always
        </motion.h2>

        {/* Subtitle - EXACT FIGMA TEXT */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.6 }}
          className="font-serif text-xl sm:text-2xl text-purple-200/90 font-light max-w-xl mb-12 leading-relaxed"
        >
          May our bond continue to illuminate the universe.
        </motion.p>

        {/* Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.9 }}
          className="flex flex-wrap items-center justify-center gap-5"
        >
          {/* Replay Button */}
          <button
            onClick={() => {
              soundFx.playButtonClick();
              onReplay();
            }}
            className="px-8 py-4 rounded-full bg-white/10 hover:bg-white/20 text-white font-medium text-base border border-white/20 shadow-xl backdrop-blur-md flex items-center gap-2 hover:scale-105 active:scale-95 transition-all"
          >
            <RotateCcw className="w-5 h-5" />
            <span>Replay Journey 🔄</span>
          </button>

          {/* Click me Button */}
          <button
            onClick={handleClickMe}
            className="px-9 py-4 rounded-full bg-gradient-to-r from-pink-500 via-rose-400 to-purple-500 text-white font-semibold text-base shadow-[0_0_35px_rgba(244,114,182,0.7)] border border-pink-200/50 flex items-center gap-2 hover:scale-105 active:scale-95 transition-all"
          >
            <Sparkles className="w-5 h-5 text-amber-200" />
            <span>Click me 🌹</span>
          </button>
        </motion.div>
      </div>

      {/* Toast Notification when Click me is pressed */}
      <AnimatePresence>
        {showRoseShower && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            className="fixed bottom-12 z-50 glass-card px-8 py-4 rounded-2xl border border-pink-300/60 shadow-2xl backdrop-blur-2xl flex items-center gap-3 text-pink-100"
          >
            <span className="text-2xl animate-bounce">🌹</span>
            <span className="font-serif text-lg font-bold">
              A shower of white roses with pink edges for you! 🤍✨
            </span>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

