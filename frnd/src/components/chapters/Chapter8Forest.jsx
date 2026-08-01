import React, { useState } from 'react';
import { Trees, Gift, Sparkles, X, Check } from 'lucide-react';
import confetti from 'canvas-confetti';
import { audio } from '../../utils/audio';

export default function Chapter8Forest() {
  const [foundItems, setFoundItems] = useState([]);
  const [showGift, setShowGift] = useState(false);

  const hiddenObjects = [
    { id: 1, name: "Golden Butterfly 🦋", top: "25%", left: "15%" },
    { id: 2, name: "Mystic Crystal 💎", top: "70%", left: "80%" },
    { id: 3, name: "Glowing Star ⭐", top: "35%", left: "85%" },
    { id: 4, name: "Enchanted Flower 🌸", top: "75%", left: "20%" },
    { id: 5, name: "Magic Lantern 🏮", top: "50%", left: "50%" }
  ];

  const handleItemClick = (obj) => {
    if (foundItems.includes(obj.id)) return;
    audio.playChime();
    const nextFound = [...foundItems, obj.id];
    setFoundItems(nextFound);

    if (nextFound.length === hiddenObjects.length) {
      audio.playPop();
      confetti({
        particleCount: 120,
        spread: 80,
        origin: { y: 0.6 }
      });
      setTimeout(() => setShowGift(true), 600);
    }
  };

  return (
    <section className="chapter-section min-h-screen relative flex flex-col justify-center items-center px-4 py-16 overflow-hidden bg-gradient-to-b from-slate-950 via-emerald-950/40 to-slate-950">
      {/* Header */}
      <div className="text-center mb-8 space-y-3 z-10 max-w-xl">
        <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs font-medium uppercase tracking-widest backdrop-blur-md">
          <Trees className="w-3.5 h-3.5 text-emerald-400" /> Chapter VIII • Secret Forest
        </span>
        <h2 className="font-serif-title text-3xl md:text-5xl text-gradient-aurora">
          Find 5 Hidden Treasures in the Forest
        </h2>
        <p className="text-slate-300 text-sm font-light">
          Found {foundItems.length} / 5 items. Search the glowing trees to unlock the Secret Gift!
        </p>
      </div>

      {/* Forest Interactive Canvas Container */}
      <div className="relative max-w-4xl w-full h-[450px] glass-panel rounded-3xl overflow-hidden border border-emerald-500/30 shadow-[0_0_50px_rgba(16,185,129,0.2)] z-10 flex items-center justify-center">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-emerald-900/30 via-slate-950 to-slate-950" />

        {/* Hidden Clickable Objects */}
        {hiddenObjects.map((obj) => {
          const isFound = foundItems.includes(obj.id);
          return (
            <button
              key={obj.id}
              onClick={() => handleItemClick(obj)}
              style={{ top: obj.top, left: obj.left }}
              className={`absolute text-2xl transform -translate-x-1/2 -translate-y-1/2 transition-all duration-500 p-3 rounded-full ${
                isFound
                  ? 'scale-125 opacity-100 bg-emerald-500/30 ring-4 ring-emerald-400/60 shadow-[0_0_20px_rgba(16,185,129,0.8)]'
                  : 'hover:scale-130 opacity-75 hover:opacity-100 animate-pulse'
              }`}
            >
              {obj.name.split(' ')[1]}
            </button>
          );
        })}

        {!showGift && foundItems.length < 5 && (
          <p className="relative z-10 text-xs text-emerald-300/80 font-mono tracking-wider bg-black/40 px-4 py-2 rounded-full border border-emerald-500/20">
            🔍 Click around the forest area to spot hidden glowing icons...
          </p>
        )}
      </div>

      {/* Secret Gift Modal */}
      {showGift && (
        <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-xl flex items-center justify-center p-4">
          <div className="relative max-w-md w-full glass-panel rounded-3xl p-8 border border-amber-400/60 shadow-[0_0_60px_rgba(245,158,11,0.4)] text-center space-y-6 animate-float">
            <button
              onClick={() => setShowGift(false)}
              className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/10 hover:bg-rose-500/30 flex items-center justify-center text-slate-300"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="w-20 h-20 mx-auto rounded-full bg-gradient-to-tr from-amber-400 to-rose-500 flex items-center justify-center shadow-[0_0_30px_rgba(245,158,11,0.6)]">
              <Gift className="w-10 h-10 text-white animate-bounce" />
            </div>

            <div className="space-y-3">
              <span className="text-xs uppercase tracking-widest text-amber-300 font-semibold">🎁 Secret Gift Unlocked</span>
              <h3 className="font-serif-title text-2xl text-slate-100 font-bold">
                A Message For You
              </h3>
              <p className="font-handwriting text-3xl text-rose-300 leading-relaxed">
                "You're one of the greatest gifts life ever gave me."
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
