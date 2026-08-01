import React, { useState } from 'react';
import { Globe, X, Sparkles, CheckCircle2 } from 'lucide-react';
import { audio } from '../../utils/audio';

export default function Chapter5Universe({ data }) {
  const [selectedPlanet, setSelectedPlanet] = useState(null);

  const handlePlanetClick = (planet) => {
    audio.playChime();
    setSelectedPlanet(planet);
  };

  return (
    <section className="chapter-section min-h-screen relative flex flex-col justify-center items-center px-4 py-16">
      {/* Header */}
      <div className="text-center mb-12 space-y-3 z-10 max-w-xl">
        <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-purple-500/10 border border-purple-500/30 text-purple-300 text-xs font-medium uppercase tracking-widest backdrop-blur-md">
          <Globe className="w-3.5 h-3.5 text-purple-400" /> Chapter V • Our Little Universe
        </span>
        <h2 className="font-serif-title text-3xl md:text-5xl text-gradient-aurora">
          Six Orbiting Worlds of Our Friendship
        </h2>
        <p className="text-slate-400 text-sm font-light">
          Click any glowing planet to explore what lies inside its orbit.
        </p>
      </div>

      {/* Orbiting Planets Grid */}
      <div className="relative max-w-5xl w-full grid grid-cols-2 md:grid-cols-3 gap-6 md:gap-8 z-10">
        {data.planets.map((planet) => (
          <div
            key={planet.id}
            onClick={() => handlePlanetClick(planet)}
            className="group relative glass-card rounded-3xl p-6 cursor-pointer text-center flex flex-col items-center justify-between min-h-[220px] overflow-hidden border border-white/10 hover:border-purple-400/50"
          >
            {/* Ambient Planet Sphere */}
            <div className={`w-20 h-20 rounded-full bg-gradient-to-tr ${planet.color} shadow-[0_0_30px_rgba(192,132,252,0.4)] flex items-center justify-center transform group-hover:scale-110 group-hover:rotate-12 transition-all duration-500`}>
              <div className="w-16 h-16 rounded-full border-2 border-white/30 border-dashed animate-spin-slow flex items-center justify-center">
                <Sparkles className="w-6 h-6 text-white" />
              </div>
            </div>

            <div className="space-y-1 mt-4">
              <h3 className="font-serif-title text-lg text-slate-100 font-semibold group-hover:text-purple-200">
                {planet.name}
              </h3>
              <p className="text-xs text-slate-400 font-light">
                {planet.tagline}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Planet Detail Modal */}
      {selectedPlanet && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-xl flex items-center justify-center p-4">
          <div className="relative max-w-lg w-full glass-panel rounded-3xl p-6 md:p-8 border border-purple-500/40 shadow-[0_0_50px_rgba(192,132,252,0.3)] animate-float">
            <button
              onClick={() => setSelectedPlanet(null)}
              className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/10 hover:bg-rose-500/30 flex items-center justify-center text-slate-300 hover:text-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <div className={`w-14 h-14 rounded-2xl bg-gradient-to-tr ${selectedPlanet.color} flex items-center justify-center shadow-lg`}>
                  <Sparkles className="w-7 h-7 text-white" />
                </div>
                <div>
                  <h3 className="font-serif-title text-2xl text-slate-100 font-bold">
                    {selectedPlanet.name}
                  </h3>
                  <p className="text-xs text-purple-300">{selectedPlanet.tagline}</p>
                </div>
              </div>

              <div className="space-y-3">
                {selectedPlanet.content.map((item, idx) => (
                  <div key={idx} className="p-3.5 rounded-2xl bg-white/5 border border-white/10 flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                    <p className="text-sm text-slate-200 font-light leading-relaxed">
                      {item}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
