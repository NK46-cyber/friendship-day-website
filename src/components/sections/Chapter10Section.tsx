"use client";

import { motion } from "framer-motion";

export default function Chapter10Section() {
  return (
    <section className="relative w-full h-screen flex flex-col items-center justify-center text-center px-6 overflow-hidden snap-start select-none bg-gradient-to-b from-[#0a0414] via-[#3a0ca3] via-[#f72585] to-[#ffb703] transition-colors duration-1000">
      {/* Golden Rising Sun */}
      <motion.div
        initial={{ y: 150, opacity: 0.5 }}
        whileInView={{ y: 0, opacity: 1 }}
        transition={{ duration: 3, ease: "easeOut" }}
        className="absolute bottom-10 w-80 h-80 sm:w-[450px] sm:h-[450px] rounded-full bg-gradient-to-t from-amber-300 via-amber-400 to-yellow-100 shadow-[0_0_120px_#ffb703] pointer-events-none"
      />

      {/* Animated Birds Flying Across Dawn Sky */}
      <motion.div
        animate={{ x: [-100, 1200] }}
        transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
        className="absolute top-1/4 left-0 flex items-center gap-6 pointer-events-none opacity-80"
      >
        <span className="text-amber-100 text-xl font-bold font-serif">v</span>
        <span className="text-amber-100 text-lg font-bold font-serif -mt-3">v</span>
        <span className="text-amber-100 text-xl font-bold font-serif">v</span>
      </motion.div>

      {/* Main Content Card */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.2 }}
        className="relative z-10 max-w-3xl glass-card p-10 sm:p-14 rounded-3xl border border-white/30 backdrop-blur-2xl shadow-2xl flex flex-col items-center"
      >
        <span className="text-xs uppercase tracking-[0.3em] text-amber-300 font-bold mb-4">
          CHAPTER X: DAWN OF A NEW DAY
        </span>
        <h2 className="font-serif text-3xl sm:text-6xl font-normal text-white mb-6 leading-tight drop-shadow-md">
          Every Sunrise Reminds Me of Our Journey
        </h2>
        <p className="text-base sm:text-xl text-amber-100 font-light leading-relaxed max-w-xl">
          As the night sky fades into golden dawn, our friendship shines brighter than ever.
        </p>
      </motion.div>
    </section>
  );
}
