import React, { useState } from 'react';
import { BookOpen, Calendar, MapPin, MessageCircle, ChevronRight, ChevronLeft, Sparkles } from 'lucide-react';
import { audio } from '../../utils/audio';

export default function Chapter2Began({ data }) {
  const [currentPage, setCurrentPage] = useState(0);

  const pages = [
    {
      type: 'cover',
      title: "Where It All Began",
      quote: "Every unforgettable friendship begins with one ordinary moment.",
      subtitle: "A story written in the stars"
    },
    {
      type: 'detail',
      title: "📍 The First Meeting",
      date: data.firstMeeting.date,
      place: data.firstMeeting.place,
      body: data.firstMeeting.story
    },
    {
      type: 'talk',
      title: "💬 First Conversation",
      body: data.firstMeeting.firstTalk,
      footnote: "And just like that, strangers became inseparable friends."
    }
  ];

  const handleNext = () => {
    audio.playChime();
    setCurrentPage((prev) => (prev + 1) % pages.length);
  };

  const handlePrev = () => {
    audio.playChime();
    setCurrentPage((prev) => (prev - 1 + pages.length) % pages.length);
  };

  return (
    <section className="chapter-section min-h-screen relative flex flex-col justify-center items-center px-4 py-12">
      <div className="text-center mb-8">
        <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-medium uppercase tracking-widest backdrop-blur-md">
          <BookOpen className="w-3.5 h-3.5" /> Chapter II • Origin Story
        </span>
      </div>

      {/* Floating 3D Storybook */}
      <div className="relative max-w-2xl w-full aspect-[4/3] md:aspect-[16/10] glass-panel rounded-3xl p-6 md:p-10 shadow-[0_20px_60px_rgba(245,158,11,0.2)] border border-amber-500/30 flex flex-col justify-between overflow-hidden">
        {/* Golden Dust Particles Overlay */}
        <div className="absolute inset-0 bg-gradient-to-tr from-amber-500/5 via-rose-500/5 to-transparent pointer-events-none" />

        {/* Page Content */}
        <div className="relative z-10 my-auto text-center space-y-6 transition-all duration-500">
          {pages[currentPage].type === 'cover' && (
            <div className="space-y-4">
              <div className="w-16 h-16 mx-auto rounded-full bg-amber-500/20 border border-amber-400/40 flex items-center justify-center text-amber-300 shadow-[0_0_25px_rgba(245,158,11,0.4)]">
                <Sparkles className="w-8 h-8 animate-pulse" />
              </div>
              <h2 className="font-serif-title text-3xl md:text-5xl text-gradient-gold">
                {pages[currentPage].title}
              </h2>
              <p className="font-handwriting text-2xl md:text-3xl text-rose-300">
                "{pages[currentPage].quote}"
              </p>
              <p className="text-xs uppercase tracking-widest text-slate-400">
                {pages[currentPage].subtitle}
              </p>
            </div>
          )}

          {pages[currentPage].type === 'detail' && (
            <div className="space-y-6 text-left max-w-lg mx-auto">
              <h3 className="font-serif-title text-2xl md:text-4xl text-amber-300 text-center">
                {pages[currentPage].title}
              </h3>
              
              <div className="grid grid-cols-2 gap-4">
                <div className="p-3 rounded-xl bg-white/5 border border-white/10 flex items-center gap-3">
                  <Calendar className="w-5 h-5 text-rose-400" />
                  <div>
                    <p className="text-xs text-slate-400 uppercase">Date</p>
                    <p className="font-medium text-slate-200 text-sm">{pages[currentPage].date}</p>
                  </div>
                </div>

                <div className="p-3 rounded-xl bg-white/5 border border-white/10 flex items-center gap-3">
                  <MapPin className="w-5 h-5 text-cyan-400" />
                  <div>
                    <p className="text-xs text-slate-400 uppercase">Location</p>
                    <p className="font-medium text-slate-200 text-sm">{pages[currentPage].place}</p>
                  </div>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-amber-950/20 border border-amber-500/20">
                <p className="text-slate-300 leading-relaxed italic text-sm md:text-base font-serif-title">
                  "{pages[currentPage].body}"
                </p>
              </div>
            </div>
          )}

          {pages[currentPage].type === 'talk' && (
            <div className="space-y-6 max-w-lg mx-auto text-center">
              <div className="w-12 h-12 mx-auto rounded-full bg-rose-500/20 border border-rose-400/30 flex items-center justify-center text-rose-300">
                <MessageCircle className="w-6 h-6" />
              </div>
              <h3 className="font-serif-title text-2xl md:text-3xl text-rose-300">
                {pages[currentPage].title}
              </h3>
              <p className="text-slate-200 leading-relaxed font-light text-base md:text-lg italic">
                "{pages[currentPage].body}"
              </p>
              <p className="font-handwriting text-xl text-amber-300">
                {pages[currentPage].footnote}
              </p>
            </div>
          )}
        </div>

        {/* Page Navigation Controls */}
        <div className="relative z-10 flex items-center justify-between pt-4 border-t border-white/10 text-xs text-slate-400">
          <button
            onClick={handlePrev}
            className="flex items-center gap-1 hover:text-amber-300 transition-colors py-2 px-3 rounded-lg hover:bg-white/5"
          >
            <ChevronLeft className="w-4 h-4" /> Previous
          </button>

          <span className="font-mono">
            Page {currentPage + 1} of {pages.length}
          </span>

          <button
            onClick={handleNext}
            className="flex items-center gap-1 text-amber-300 hover:text-amber-200 transition-colors py-2 px-3 rounded-lg hover:bg-white/5 font-medium"
          >
            Turn Page <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
