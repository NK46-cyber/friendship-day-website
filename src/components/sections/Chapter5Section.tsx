"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { soundFx } from "@/lib/sound";

interface Planet {
  id: string;
  name: string;
  sub: string;
  desc: string;
  color: string;
  glow: string;
  orbitRadius: number; // percentage
  speed: number;
}

const PLANETS: Planet[] = [
  {
    id: "serenity",
    name: "Planet Serenity",
    sub: "Late-Night Talks",
    desc: "Where time disappeared into meaningful conversations under the starlit sky.",
    color: "from-indigo-500 via-purple-500 to-pink-500",
    glow: "shadow-[0_0_30px_#9d4edd]",
    orbitRadius: 130,
    speed: 25,
  },
  {
    id: "joy",
    name: "Planet Joy",
    sub: "Uncontrollable Laughter",
    desc: "Endless inside jokes that made our stomachs hurt with pure joy.",
    color: "from-amber-400 via-orange-500 to-red-500",
    glow: "shadow-[0_0_30px_#fb8500]",
    orbitRadius: 210,
    speed: 35,
  },
  {
    id: "trust",
    name: "Planet Trust",
    sub: "Unconditional Support",
    desc: "Standing side by side through every challenge life threw our way.",
    color: "from-teal-400 via-cyan-500 to-blue-600",
    glow: "shadow-[0_0_30px_#4cc9f0]",
    orbitRadius: 290,
    speed: 45,
  },
  {
    id: "dreams",
    name: "Planet Dreams",
    sub: "Future Adventures",
    desc: "Conquering new horizons and chasing dreams together without fear.",
    color: "from-emerald-400 via-teal-500 to-indigo-600",
    glow: "shadow-[0_0_30px_#2ec4b6]",
    orbitRadius: 370,
    speed: 55,
  },
];

export default function Chapter5Section() {
  const [selectedPlanet, setSelectedPlanet] = useState<Planet>(PLANETS[0]);

  const handleSelect = (planet: Planet) => {
    soundFx.playButtonClick();
    setSelectedPlanet(planet);
  };

  return (
    <section className="relative w-full h-screen flex flex-col items-center justify-between py-10 px-6 overflow-hidden snap-start select-none bg-gradient-to-b from-[#04090c] via-[#0e0720] to-[#050512]">
      {/* Background Cosmic Grid */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-purple-950/30 via-space-900 to-black pointer-events-none" />

      {/* Header Tag & Title */}
      <div className="relative z-10 text-center max-w-3xl">
        <span className="text-xs uppercase tracking-[0.3em] text-purple-400 font-bold mb-2 block">
          CHAPTER V: ORBITING PLANETS
        </span>
        <h2 className="font-serif text-3xl sm:text-5xl font-normal text-gradient-cosmic tracking-wide">
          Planets of Our Friendship
        </h2>
      </div>

      {/* Interactive Orbit System */}
      <div className="relative w-full max-w-4xl h-[420px] flex items-center justify-center">
        {/* Central Sun / Star */}
        <div className="w-20 h-20 sm:w-28 sm:h-28 rounded-full bg-gradient-to-r from-amber-300 via-orange-400 to-pink-500 shadow-[0_0_60px_#ffb703] flex items-center justify-center animate-pulse z-10">
          <div className="w-16 h-16 rounded-full bg-white/20 blur-xs" />
        </div>

        {/* Orbit Rings & Orbiting Planets */}
        {PLANETS.map((planet, idx) => {
          const isSelected = selectedPlanet.id === planet.id;
          return (
            <div
              key={planet.id}
              className="absolute rounded-full border border-purple-500/20 pointer-events-none flex items-center justify-center"
              style={{
                width: `${planet.orbitRadius * 2}px`,
                height: `${planet.orbitRadius * 2}px`,
              }}
            >
              {/* Animated Planet Node */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: planet.speed, repeat: Infinity, ease: "linear" }}
                className="w-full h-full relative"
              >
                <button
                  onClick={() => handleSelect(planet)}
                  className={`absolute -top-5 left-1/2 -translate-x-1/2 pointer-events-auto group p-1 transition-all duration-300 transform ${
                    isSelected ? "scale-150 z-30" : "hover:scale-125"
                  }`}
                  title={planet.name}
                >
                  <div
                    className={`w-10 h-10 rounded-full bg-gradient-to-br ${planet.color} ${planet.glow} border-2 border-white/40 flex items-center justify-center transition-all duration-300`}
                  >
                    {isSelected && <div className="w-3 h-3 rounded-full bg-white animate-ping" />}
                  </div>
                </button>
              </motion.div>
            </div>
          );
        })}
      </div>

      {/* Selected Planet Detail Card */}
      <div className="relative z-20 w-full max-w-xl">
        <AnimatePresence mode="wait">
          <motion.div
            key={selectedPlanet.id}
            initial={{ opacity: 0, y: 20, rotateX: -15 }}
            animate={{ opacity: 1, y: 0, rotateX: 0 }}
            exit={{ opacity: 0, y: -20, rotateX: 15 }}
            transition={{ duration: 0.5 }}
            className="glass-card p-6 sm:p-8 rounded-2xl border border-purple-500/30 shadow-2xl backdrop-blur-2xl text-center flex flex-col items-center"
          >
            <span className="text-xs uppercase tracking-widest text-purple-400 font-bold mb-1">
              {selectedPlanet.name}
            </span>
            <h3 className="font-serif text-2xl sm:text-3xl font-bold text-white mb-3">
              {selectedPlanet.sub}
            </h3>
            <p className="text-sm sm:text-base text-gray-300 font-light leading-relaxed max-w-md">
              {selectedPlanet.desc}
            </p>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
