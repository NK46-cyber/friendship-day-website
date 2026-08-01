import React, { useState } from 'react';
import { Volume2, VolumeX, Settings, Compass, Sparkles, Heart } from 'lucide-react';
import { audio } from '../../utils/audio';

export default function Navbar({ onOpenCustomizer, activeChapter }) {
  const [isMuted, setIsMuted] = useState(false);

  const handleToggleAudio = () => {
    const muted = audio.toggleMute();
    setIsMuted(muted);
  };

  return (
    <nav className="fixed top-4 right-4 md:top-6 md:right-6 z-40 flex items-center gap-3">
      {/* Audio Sound Toggle */}
      <button
        onClick={handleToggleAudio}
        title={isMuted ? "Unmute Music" : "Mute Music"}
        className="w-11 h-11 rounded-full glass-card border border-white/20 flex items-center justify-center text-slate-200 hover:text-amber-300 hover:border-amber-400/50 transition-all shadow-lg active:scale-95"
      >
        {isMuted ? (
          <VolumeX className="w-5 h-5 text-rose-400" />
        ) : (
          <Volume2 className="w-5 h-5 text-emerald-400 animate-pulse" />
        )}
      </button>

      {/* Personalize & Content Editor Toggle */}
      <button
        onClick={onOpenCustomizer}
        title="Personalize Content"
        className="w-11 h-11 rounded-full glass-card border border-white/20 flex items-center justify-center text-slate-200 hover:text-rose-300 hover:border-rose-400/50 transition-all shadow-lg active:scale-95"
      >
        <Settings className="w-5 h-5" />
      </button>
    </nav>
  );
}
