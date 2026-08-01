import React from 'react';
import { Sparkles, Heart } from 'lucide-react';

export default function ToastNotification({ toast }) {
  if (!toast) return null;

  return (
    <div className="fixed top-6 left-1/2 -translate-x-1/2 z-50 animate-bounce">
      <div className="glass-panel rounded-full px-6 py-3 border border-amber-400/60 shadow-[0_0_30px_rgba(245,158,11,0.5)] flex items-center gap-3 text-slate-100 font-medium text-sm md:text-base">
        <Sparkles className="w-5 h-5 text-amber-300 animate-spin-slow" />
        <span>{toast}</span>
        <Heart className="w-4 h-4 text-rose-400 fill-rose-400" />
      </div>
    </div>
  );
}
