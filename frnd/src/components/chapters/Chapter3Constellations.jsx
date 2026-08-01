import React, { useState } from 'react';
import { Star, X, MapPin, Calendar, Heart, Sparkles } from 'lucide-react';
import { audio } from '../../utils/audio';

export default function Chapter3Constellations({ data }) {
  const [selectedMemory, setSelectedMemory] = useState(null);
  const [unlockedIds, setUnlockedIds] = useState([]);

  const handleStarClick = (mem) => {
    audio.playChime();
    setSelectedMemory(mem);
    if (!unlockedIds.includes(mem.id)) {
      setUnlockedIds((prev) => [...prev, mem.id]);
    }
  };

  return (
    <section className="chapter-section min-h-screen relative flex flex-col justify-center items-center px-4 py-12">
      {/* Chapter Title Header */}
      <div className="text-center mb-10 space-y-3 z-10 max-w-xl">
        <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 text-xs font-medium uppercase tracking-widest backdrop-blur-md">
          <Star className="w-3.5 h-3.5 text-amber-300" /> Chapter III • Constellation of Memories
        </span>
        <h2 className="font-serif-title text-3xl md:text-5xl text-gradient-aurora">
          Touch a Star to Unlock a Memory
        </h2>
        <p className="text-slate-400 text-sm font-light">
          Unlocked {unlockedIds.length} of {data.memories.length} stars. {unlockedIds.length === data.memories.length ? "✨ The entire sky is glowing!" : "Click each star to illuminate the night sky."}
        </p>
      </div>

      {/* Constellations Map Grid */}
      <div className="relative max-w-4xl w-full grid grid-cols-2 md:grid-cols-3 gap-6 md:gap-8 z-10">
        {data.memories.map((mem, idx) => {
          const isUnlocked = unlockedIds.includes(mem.id);
          return (
            <div
              key={mem.id}
              onClick={() => handleStarClick(mem)}
              className={`group relative glass-card rounded-2xl p-6 cursor-pointer text-center flex flex-col items-center justify-center min-h-[160px] transition-all duration-500 ${
                isUnlocked
                  ? 'border-amber-400/60 shadow-[0_0_30px_rgba(245,158,11,0.3)] bg-amber-500/10'
                  : 'hover:border-rose-400/40'
              }`}
            >
              {/* Star Icon Glow */}
              <div className="relative mb-3">
                <Star
                  className={`w-10 h-10 transition-transform duration-500 group-hover:scale-125 ${
                    isUnlocked
                      ? 'text-amber-300 fill-amber-300 drop-shadow-[0_0_15px_rgba(251,191,36,0.9)] animate-pulse'
                      : 'text-slate-500 group-hover:text-rose-400'
                  }`}
                />
                {isUnlocked && (
                  <Sparkles className="absolute -top-1 -right-2 w-4 h-4 text-rose-300 animate-spin-slow" />
                )}
              </div>

              <h3 className="font-serif-title text-base md:text-lg text-slate-100 font-semibold group-hover:text-amber-200 transition-colors">
                {mem.title}
              </h3>
              
              <span className="mt-2 text-xs px-2.5 py-1 rounded-full bg-white/5 text-rose-300 border border-white/10">
                {mem.emotion}
              </span>
            </div>
          );
        })}
      </div>

      {/* Memory Zoom Lightbox Modal */}
      {selectedMemory && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-xl flex items-center justify-center p-4">
          <div className="relative max-w-xl w-full glass-panel rounded-3xl p-6 md:p-8 border border-amber-400/40 shadow-[0_0_50px_rgba(245,158,11,0.3)] animate-float">
            <button
              onClick={() => setSelectedMemory(null)}
              className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/10 hover:bg-rose-500/30 flex items-center justify-center text-slate-300 hover:text-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="space-y-4">
              <div className="relative h-64 rounded-2xl overflow-hidden border border-white/15">
                <img
                  src={selectedMemory.imageUrl}
                  alt={selectedMemory.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                <span className="absolute bottom-3 left-3 px-3 py-1 rounded-full bg-rose-500/80 backdrop-blur-md text-white text-xs font-medium flex items-center gap-1">
                  <Heart className="w-3.5 h-3.5 fill-white" /> {selectedMemory.emotion}
                </span>
              </div>

              <div className="space-y-2">
                <div className="flex items-center gap-4 text-xs text-amber-300">
                  <span className="flex items-center gap-1"><Calendar className="w-3.5 h-3.5" /> {selectedMemory.date}</span>
                  <span className="flex items-center gap-1"><MapPin className="w-3.5 h-3.5" /> {selectedMemory.place}</span>
                </div>

                <h3 className="font-serif-title text-2xl text-slate-100 font-bold">
                  {selectedMemory.title}
                </h3>

                <p className="text-slate-300 font-light leading-relaxed text-sm md:text-base">
                  {selectedMemory.story}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
