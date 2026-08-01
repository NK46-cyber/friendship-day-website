"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { soundFx } from "@/lib/sound";
import { Heart } from "lucide-react";

interface ConstellationPoint {
  id: string;
  label: string;
  x: number; // percentage
  y: number; // percentage
  detailTitle: string;
  detailTime: string;
  imageSrc: string;
}

const CONSTELLATION_NODES: ConstellationPoint[] = [
  {
    id: "selfie",
    label: "Our first selfie",
    x: 12,
    y: 25,
    detailTitle: "Our First Selfie Together",
    detailTime: "A Special Afternoon",
    imageSrc: "https://images.unsplash.com/photo-1517457373958-b7bdd4587205?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: "joke",
    label: "The funniest joke",
    x: 42,
    y: 32,
    detailTitle: "The Funniest Joke Ever Shared",
    detailTime: "Laughter That Wouldn't Stop",
    imageSrc: "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: "adventure",
    label: "That unexpected adventure",
    x: 26,
    y: 48,
    detailTitle: "That Unexpected Adventure",
    detailTime: "Spontaneous Journey",
    imageSrc: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: "support",
    label: "The time you supported me most",
    x: 32,
    y: 65,
    detailTitle: "The Day You Supported Me Most",
    detailTime: "ALL Day",
    imageSrc: "https://images.unsplash.com/photo-1534447677768-be436bb09401?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: "conversation",
    label: "The longest conversation",
    x: 15,
    y: 75,
    detailTitle: "The Longest Conversation",
    detailTime: "3:00 AM Under the Stars",
    imageSrc: "https://images.unsplash.com/photo-1519681393784-d120267933ba?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: "cried",
    label: "The day we laughed until we cried",
    x: 46,
    y: 84,
    detailTitle: "The Day We Laughed Until We Cried",
    detailTime: "Unforgettable Joy",
    imageSrc: "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?q=80&w=800&auto=format&fit=crop",
  },
];

export default function Chapter3Section() {
  const [activeNode, setActiveNode] = useState<ConstellationPoint>(CONSTELLATION_NODES[3]); // Node 4 default
  const [isLiked, setIsLiked] = useState(false);

  const handleSelectNode = (node: ConstellationPoint) => {
    soundFx.playStarClick();
    setActiveNode(node);
  };

  return (
    <section className="relative w-full h-screen flex flex-col justify-center px-6 lg:px-16 overflow-hidden snap-start select-none bg-gradient-to-b from-[#03070b] via-[#08091a] to-[#04040e]">
      {/* Background Starry Sky Canvas */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,_var(--tw-gradient-stops))] from-indigo-950/40 via-purple-950/20 to-black pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Left Column: Heading, Paragraph & Constellation Map */}
        <div className="lg:col-span-7 flex flex-col justify-center">
          {/* Header Tag - EXACT FIGMA TEXT */}
          <span className="text-xs uppercase tracking-[0.3em] text-amber-400 font-bold mb-3">
            CHAPTER III
          </span>

          {/* Main Title - EXACT FIGMA TEXT */}
          <h2 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-normal text-gradient-cosmic mb-6 leading-tight">
            Constellation of Memories
          </h2>

          {/* Body Paragraph - EXACT FIGMA TEXT */}
          <p className="text-sm sm:text-base text-gray-300 font-light max-w-lg mb-10 leading-relaxed">
            Each luminescent coordinate in this cosmic gallery maps to a moment that transformed us. Hovering or selecting any point brings back the light of that day.
          </p>

          {/* Constellation Interactive Node Area */}
          <div className="relative w-full h-[320px] sm:h-[380px] rounded-2xl border border-white/10 bg-black/40 backdrop-blur-md overflow-hidden">
            {/* SVG Connecting Lines between constellation nodes */}
            <svg className="absolute inset-0 w-full h-full pointer-events-none">
              <line x1="12%" y1="25%" x2="42%" y2="32%" stroke="rgba(255,215,0,0.3)" strokeWidth="1.5" strokeDasharray="3 3" />
              <line x1="12%" y1="25%" x2="26%" y2="48%" stroke="rgba(255,215,0,0.3)" strokeWidth="1.5" />
              <line x1="26%" y1="48%" x2="32%" y2="65%" stroke="rgba(255,215,0,0.5)" strokeWidth="2" />
              <line x1="42%" y1="32%" x2="32%" y2="65%" stroke="rgba(255,215,0,0.5)" strokeWidth="2" />
              <line x1="32%" y1="65%" x2="15%" y2="75%" stroke="rgba(255,215,0,0.3)" strokeWidth="1.5" />
              <line x1="32%" y1="65%" x2="46%" y2="84%" stroke="rgba(255,215,0,0.3)" strokeWidth="1.5" />
            </svg>

            {/* Interactive Nodes */}
            {CONSTELLATION_NODES.map((node) => {
              const isActive = activeNode.id === node.id;
              return (
                <div
                  key={node.id}
                  onClick={() => handleSelectNode(node)}
                  className="absolute transform -translate-x-1/2 -translate-y-1/2 cursor-pointer group flex items-center gap-2"
                  style={{ left: `${node.x}%`, top: `${node.y}%` }}
                >
                  {/* Glowing Node Dot */}
                  <div className="relative flex items-center justify-center">
                    {isActive && (
                      <div className="absolute w-8 h-8 rounded-full bg-amber-400/40 animate-ping" />
                    )}
                    <div
                      className={`w-4 h-4 rounded-full transition-all duration-300 ${
                        isActive
                          ? "bg-amber-300 shadow-[0_0_20px_#fb8500] scale-125 ring-4 ring-amber-400/30"
                          : "bg-white/80 group-hover:bg-amber-200 group-hover:scale-110 shadow-[0_0_10px_rgba(255,255,255,0.8)]"
                      }`}
                    />
                  </div>

                  {/* Node Label Text - EXACT FIGMA TEXT */}
                  <span
                    className={`text-xs sm:text-sm font-medium whitespace-nowrap transition-colors ${
                      isActive
                        ? "text-amber-300 font-bold drop-shadow-[0_0_8px_rgba(251,133,0,0.8)]"
                        : "text-gray-300 group-hover:text-amber-100"
                    }`}
                  >
                    {node.label}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Column: Selected Memory Card */}
        <div className="lg:col-span-5 flex justify-center lg:justify-end">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeNode.id}
              initial={{ opacity: 0, x: 30, scale: 0.95 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: -30, scale: 0.95 }}
              transition={{ duration: 0.4 }}
              className="w-full max-w-md glass-card p-5 rounded-3xl border border-white/15 shadow-2xl backdrop-blur-2xl flex flex-col"
            >
              {/* Image Container */}
              <div className="relative w-full h-56 sm:h-64 rounded-2xl overflow-hidden mb-5 group">
                <img
                  src={activeNode.imageSrc}
                  alt={activeNode.detailTitle}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
              </div>

              {/* Memory Details */}
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-serif text-lg sm:text-xl font-bold text-white mb-1">
                    {activeNode.detailTitle}
                  </h3>
                  <span className="text-xs uppercase tracking-wider text-amber-400 font-semibold">
                    {activeNode.detailTime}
                  </span>
                </div>

                {/* Like Button */}
                <button
                  onClick={() => {
                    soundFx.playButtonClick();
                    setIsLiked(!isLiked);
                  }}
                  className="p-3 rounded-full bg-white/10 hover:bg-white/20 transition-all text-red-400 active:scale-90"
                >
                  <Heart className={`w-5 h-5 ${isLiked ? "fill-red-500 text-red-500" : ""}`} />
                </button>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
