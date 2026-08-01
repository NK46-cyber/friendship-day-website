import React, { useEffect, useState } from 'react';
import { Heart, Sparkles, Volume2 } from 'lucide-react';
import { audio } from '../../utils/audio';

export default function IntroSection({ onBegin, data }) {
  const [pulseCount, setPulseCount] = useState(0);
  const [showText, setShowText] = useState(false);
  const [showButton, setShowButton] = useState(false);

  useEffect(() => {
    // Heartbeat pulse interval
    const heartbeatInterval = setInterval(() => {
      audio.playHeartbeat();
      setPulseCount((prev) => prev + 1);
    }, 2200);

    const timer1 = setTimeout(() => setShowText(true), 1500);
    const timer2 = setTimeout(() => setShowButton(true), 3500);

    return () => {
      clearInterval(heartbeatInterval);
      clearTimeout(timer1);
      clearTimeout(timer2);
    };
  }, []);

  const handleStart = () => {
    audio.playChime();
    audio.startAmbientPiano();
    onBegin();
  };

  return (
    <div className="fixed inset-0 z-50 bg-black flex flex-col items-center justify-center p-6 text-center select-none overflow-hidden">
      {/* Background Pulsing Ambient Heart Particle Ring */}
      <div className="relative flex items-center justify-center">
        <div
          className={`absolute w-72 h-72 rounded-full bg-rose-600/20 blur-3xl transition-transform duration-700 ${
            pulseCount % 2 === 0 ? 'scale-125 opacity-70' : 'scale-90 opacity-30'
          }`}
        />
        
        {/* Pulsing Central Glowing Heart */}
        <div
          className={`relative z-10 transition-all duration-700 transform ${
            pulseCount % 2 === 0 ? 'scale-110 drop-shadow-[0_0_35px_rgba(244,63,94,0.9)]' : 'scale-95 drop-shadow-[0_0_15px_rgba(244,63,94,0.4)]'
          }`}
        >
          <Heart className="w-24 h-24 text-rose-500 fill-rose-500" />
        </div>
      </div>

      {/* Fading Romantic Quote */}
      <div className={`mt-10 max-w-xl transition-all duration-1000 transform ${showText ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
        <p className="font-serif-title text-2xl md:text-3xl lg:text-4xl text-slate-200 leading-relaxed font-light tracking-wide italic">
          "Out of billions of people... <br />
          <span className="text-gradient-rose font-normal not-italic">some become unforgettable."</span>
        </p>
      </div>

      {/* Begin Button */}
      <div className={`mt-12 transition-all duration-1000 transform ${showButton ? 'opacity-100 scale-100' : 'opacity-0 scale-90'}`}>
        <button
          onClick={handleStart}
          className="group relative inline-flex items-center gap-3 px-8 py-4 rounded-full bg-gradient-to-r from-rose-500 via-purple-600 to-amber-500 text-white font-medium text-lg shadow-[0_0_30px_rgba(244,63,94,0.5)] hover:shadow-[0_0_50px_rgba(244,63,94,0.8)] hover:scale-105 transition-all duration-300 active:scale-95"
        >
          <Sparkles className="w-5 h-5 animate-spin-slow text-amber-300" />
          <span>Begin Our Journey ❤️</span>
          <div className="absolute inset-0 rounded-full bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity blur-md" />
        </button>

        <p className="mt-4 text-xs text-slate-400 flex items-center justify-center gap-1.5 font-light">
          <Volume2 className="w-3.5 h-3.5 text-rose-400 animate-pulse" /> Turn on sound for full cinematic experience
        </p>
      </div>
    </div>
  );
}
