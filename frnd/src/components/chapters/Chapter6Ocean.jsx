import React, { useState } from 'react';
import { Waves, Image, Send, MapPin, Calendar, Heart, X } from 'lucide-react';
import { audio } from '../../utils/audio';

export default function Chapter6Ocean({ data }) {
  const [selectedPhoto, setSelectedPhoto] = useState(null);
  const [lanternCount, setLanternCount] = useState(0);

  const handleReleaseLantern = () => {
    audio.playChime();
    setLanternCount((prev) => prev + 1);
  };

  return (
    <section className="chapter-section min-h-screen relative flex flex-col justify-center items-center px-4 py-16 overflow-hidden">
      {/* Floating Lanterns in Sky */}
      {lanternCount > 0 && (
        <div className="absolute inset-0 pointer-events-none z-0">
          {Array.from({ length: Math.min(lanternCount * 3, 25) }).map((_, idx) => (
            <div
              key={idx}
              className="absolute w-6 h-8 rounded-t-lg bg-amber-400/80 shadow-[0_0_20px_rgba(251,191,36,0.9)] animate-float opacity-80"
              style={{
                bottom: `${10 + (idx * 18) % 80}%`,
                left: `${5 + (idx * 12) % 90}%`,
                animationDuration: `${6 + (idx % 4)}s`,
                animationDelay: `${idx * 0.4}s`
              }}
            />
          ))}
        </div>
      )}

      {/* Header */}
      <div className="text-center mb-10 space-y-3 z-10 max-w-xl">
        <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/30 text-blue-300 text-xs font-medium uppercase tracking-widest backdrop-blur-md">
          <Waves className="w-3.5 h-3.5 text-cyan-400" /> Chapter VI • Ocean of Beautiful Moments
        </span>
        <h2 className="font-serif-title text-3xl md:text-5xl text-gradient-aurora">
          Drifting Memories & Sky Lanterns
        </h2>
        <p className="text-slate-300 text-sm font-light">
          Click any Polaroid to enlarge. Tap the button to release glowing lanterns into the night.
        </p>

        {/* Release Sky Lantern Button */}
        <button
          onClick={handleReleaseLantern}
          className="mt-4 px-6 py-2.5 rounded-full bg-amber-500/20 border border-amber-400/40 text-amber-300 hover:bg-amber-500/30 transition-all text-xs font-medium uppercase tracking-wider inline-flex items-center gap-2 shadow-[0_0_20px_rgba(245,158,11,0.3)]"
        >
          <Send className="w-4 h-4 text-amber-400" /> Release Floating Lantern 🏮
        </button>
      </div>

      {/* Drifting Polaroid Grid */}
      <div className="relative max-w-5xl w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 z-10">
        {data.memories.map((mem, idx) => (
          <div
            key={mem.id}
            onClick={() => {
              audio.playChime();
              setSelectedPhoto(mem);
            }}
            className="group relative bg-amber-50/90 text-slate-900 p-4 rounded-xl shadow-2xl cursor-pointer transform hover:scale-105 hover:-rotate-1 transition-all duration-300 border-8 border-white"
            style={{
              transform: `rotate(${(idx % 2 === 0 ? 1 : -1) * (idx + 1.5)}deg)`
            }}
          >
            {/* Washi Tape Accent */}
            <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-16 h-5 bg-amber-200/70 border border-amber-300/50 rotate-2 shadow-xs" />

            <div className="h-56 rounded-lg overflow-hidden mb-3 border border-slate-200">
              <img
                src={mem.imageUrl}
                alt={mem.title}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
            </div>

            <div className="space-y-1">
              <h3 className="font-handwriting text-2xl text-slate-800 font-bold">
                {mem.title}
              </h3>
              <div className="flex items-center justify-between text-xs text-slate-600 font-sans">
                <span className="flex items-center gap-1"><MapPin className="w-3 h-3 text-rose-500" /> {mem.place}</span>
                <span className="flex items-center gap-1"><Calendar className="w-3 h-3 text-amber-600" /> {mem.date}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Polaroid Lightbox */}
      {selectedPhoto && (
        <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-xl flex items-center justify-center p-4">
          <div className="relative max-w-lg w-full bg-slate-900 text-white rounded-3xl p-6 border border-white/20 shadow-2xl animate-float">
            <button
              onClick={() => setSelectedPhoto(null)}
              className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/10 hover:bg-rose-500/40 flex items-center justify-center text-white"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="space-y-4">
              <div className="h-72 rounded-2xl overflow-hidden border border-white/10">
                <img src={selectedPhoto.imageUrl} alt={selectedPhoto.title} className="w-full h-full object-cover" />
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs text-amber-300">
                  <span>📍 {selectedPhoto.place}</span>
                  <span>📅 {selectedPhoto.date}</span>
                </div>
                <h3 className="font-serif-title text-2xl font-bold text-slate-100">{selectedPhoto.title}</h3>
                <p className="text-slate-300 text-sm leading-relaxed font-light">{selectedPhoto.story}</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
