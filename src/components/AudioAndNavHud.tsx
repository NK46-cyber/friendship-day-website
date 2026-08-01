"use client";

import { useState, useEffect } from "react";
import { soundFx } from "@/lib/sound";
import { Volume2, VolumeX, Sparkles, Navigation } from "lucide-react";

interface AudioAndNavHudProps {
  activeChapter: number;
  onNavigate: (index: number) => void;
}

const CHAPTER_LABELS = [
  "Landing",
  "Chapter I: Universe Created For You",
  "Chapter II: Where It All Began",
  "Chapter III: Constellation of Memories",
  "Chapter IV: Garden of Gratitude",
  "Chapter V: Orbiting Planets",
  "Chapter VI: Moonlight Lake",
  "Chapter VII: Spectrum of Qualities",
  "Chapter VIII: Enchanted Forest",
  "Chapter IX: Letter From The Heart",
  "Chapter X: Dawn of a New Day",
  "Chapter XI: Celebration",
  "Chapter XII: Eternal Bond",
];

export default function AudioAndNavHud({ activeChapter, onNavigate }: AudioAndNavHudProps) {
  const [isMuted, setIsMuted] = useState(false);
  const [showNavMenu, setShowNavMenu] = useState(false);

  const toggleSound = () => {
    const nextState = soundFx.toggleMute();
    setIsMuted(nextState);
    if (!nextState) {
      soundFx.startAmbientPad();
      soundFx.playButtonClick();
    }
  };

  return (
    <>
      {/* Top Floating Controls */}
      <div className="fixed top-6 right-6 z-50 flex items-center gap-3">
        {/* Sound Toggle Button */}
        <button
          onClick={toggleSound}
          className="glass-card hover:border-purple-400/50 p-3 rounded-full flex items-center justify-center text-purple-200 hover:text-white transition-all shadow-lg hover:scale-105 active:scale-95 group"
          title={isMuted ? "Unmute Ambient Music & SFX" : "Mute Sound"}
        >
          {isMuted ? (
            <VolumeX className="w-5 h-5 text-gray-400 group-hover:text-purple-300" />
          ) : (
            <div className="flex items-center gap-1">
              <Volume2 className="w-5 h-5 text-purple-300 group-hover:text-purple-200 animate-pulse" />
              {/* Sound Wave Indicator */}
              <span className="flex items-end gap-0.5 h-3 ml-1">
                <span className="w-0.5 h-full bg-purple-400 animate-bounce" style={{ animationDelay: "0ms" }} />
                <span className="w-0.5 h-2/3 bg-purple-400 animate-bounce" style={{ animationDelay: "150ms" }} />
                <span className="w-0.5 h-full bg-purple-400 animate-bounce" style={{ animationDelay: "300ms" }} />
              </span>
            </div>
          )}
        </button>

        {/* Quick Chapter Navigation Toggle */}
        <button
          onClick={() => {
            soundFx.playButtonClick();
            setShowNavMenu(!showNavMenu);
          }}
          className="glass-card hover:border-purple-400/50 p-3 rounded-full flex items-center justify-center text-purple-200 hover:text-white transition-all shadow-lg hover:scale-105 active:scale-95"
          title="Chapters Menu"
        >
          <Navigation className="w-5 h-5 text-purple-300" />
        </button>
      </div>

      {/* Side Dot Navigation */}
      <div className="fixed left-6 top-1/2 -translate-y-1/2 z-40 hidden md:flex flex-col items-center gap-2">
        {CHAPTER_LABELS.map((label, idx) => {
          const isActive = activeChapter === idx;
          return (
            <button
              key={idx}
              onClick={() => {
                soundFx.playButtonClick();
                onNavigate(idx);
              }}
              className="group relative flex items-center py-1"
              title={label}
            >
              <div
                className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                  isActive
                    ? "bg-purple-400 scale-150 shadow-[0_0_12px_rgba(168,85,247,0.9)] ring-2 ring-purple-300/40"
                    : "bg-white/30 hover:bg-white/70 hover:scale-125"
                }`}
              />

              {/* Hover Label */}
              <span className="absolute left-6 px-3 py-1 text-xs font-medium text-purple-100 glass-card rounded-md opacity-0 group-hover:opacity-100 pointer-events-none transition-all duration-200 whitespace-nowrap shadow-xl">
                {label}
              </span>
            </button>
          );
        })}
      </div>

      {/* Full Chapters Overlay Menu */}
      {showNavMenu && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-xl flex flex-col items-center justify-center p-6 animate-fade-in">
          <div className="max-w-md w-full glass-card p-8 rounded-2xl border border-purple-500/20 shadow-2xl relative">
            <button
              onClick={() => setShowNavMenu(false)}
              className="absolute top-4 right-4 text-gray-400 hover:text-white text-xl"
            >
              ✕
            </button>

            <div className="flex items-center gap-2 mb-6">
              <Sparkles className="w-5 h-5 text-amber-400" />
              <h3 className="font-serif text-xl font-bold text-gradient-gold">
                Chapter Navigation
              </h3>
            </div>

            <div className="flex flex-col gap-2 max-h-[60vh] overflow-y-auto pr-2">
              {CHAPTER_LABELS.map((label, idx) => (
                <button
                  key={idx}
                  onClick={() => {
                    soundFx.playButtonClick();
                    onNavigate(idx);
                    setShowNavMenu(false);
                  }}
                  className={`text-left px-4 py-3 rounded-lg text-sm font-medium transition-all flex items-center justify-between ${
                    activeChapter === idx
                      ? "bg-purple-900/50 text-purple-200 border border-purple-500/40 shadow-inner"
                      : "text-gray-300 hover:bg-white/5 hover:text-white"
                  }`}
                >
                  <span>{label}</span>
                  {activeChapter === idx && (
                    <span className="w-2 h-2 rounded-full bg-purple-400 animate-ping" />
                  )}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
