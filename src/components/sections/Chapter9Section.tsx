"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { soundFx } from "@/lib/sound";
import { Heart } from "lucide-react";

export default function Chapter9Section() {
  const [isOpen, setIsOpen] = useState(false);

  const handleOpenEnvelope = () => {
    if (!isOpen) {
      soundFx.playSealBreak();
      setIsOpen(true);
    }
  };

  return (
    <section className="relative w-full h-screen flex flex-col items-center justify-between py-10 px-6 overflow-hidden snap-start select-none bg-gradient-to-b from-[#040b0e] via-[#14081c] to-[#0a0414]">
      {/* Background Atmosphere */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-purple-950/30 via-space-950 to-black pointer-events-none" />

      {/* Header Tag & Title */}
      <div className="relative z-10 text-center max-w-3xl">
        <span className="text-xs uppercase tracking-[0.3em] text-pink-400 font-bold mb-2 block">
          CHAPTER IX: A LETTER FROM THE HEART
        </span>
        <h2 className="font-serif text-3xl sm:text-5xl font-normal text-gradient-cosmic tracking-wide">
          To My Dearest Friend
        </h2>
      </div>

      {/* Envelope & Letter Container */}
      <div className="relative z-10 max-w-2xl w-full flex items-center justify-center my-auto">
        {!isOpen ? (
          /* Sealed Envelope */
          <motion.div
            initial={{ y: -60, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, type: "spring" }}
            onClick={handleOpenEnvelope}
            className="w-full max-w-lg h-72 bg-[#D4C3A3] rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.8)] border-2 border-[#A8926B] relative flex flex-col items-center justify-center cursor-pointer group hover:scale-105 transition-transform"
          >
            {/* Envelope Flap Triangles */}
            <div className="absolute top-0 left-0 w-full h-full border-t-[120px] border-t-[#BFA882] border-x-[250px] border-x-transparent pointer-events-none rounded-t-2xl" />

            {/* Glowing Red Wax Seal */}
            <div className="relative z-20 w-20 h-20 rounded-full bg-gradient-to-br from-red-600 via-red-700 to-rose-900 border-4 border-amber-400/60 shadow-[0_0_30px_#e11d48] flex items-center justify-center group-hover:scale-110 transition-transform">
              <Heart className="w-9 h-9 text-amber-200 fill-amber-200 animate-pulse" />
            </div>

            <span className="relative z-20 mt-4 text-xs font-serif uppercase tracking-widest text-amber-900 font-bold">
              Click Wax Seal to Open Letter
            </span>
          </motion.div>
        ) : (
          /* Unfolded Parchment Letter */
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="w-full max-w-xl bg-[#FAF6EE] text-amber-950 p-8 sm:p-12 rounded-2xl border-4 border-[#8B4513]/40 shadow-2xl relative flex flex-col justify-between min-h-[380px]"
          >
            {/* Ink Writing Effect */}
            <div className="flex flex-col gap-4 font-serif text-lg sm:text-xl text-amber-950 leading-relaxed font-light">
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1 }}
                className="font-bold text-xl sm:text-2xl text-amber-900"
              >
                Dear Pranjal,
              </motion.p>

              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1.5, delay: 0.6 }}
              >
                Thank you for being the most incredible soul. Having you in my life is a blessing I cherish every single day.
              </motion.p>

              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1.5, delay: 1.5 }}
              >
                With eternal love and gratitude,
              </motion.p>
            </div>

            {/* Signature Appears Last */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1, delay: 2.5 }}
              className="mt-8 text-right"
            >
              <span className="font-script text-3xl sm:text-4xl text-amber-900 font-normal">
                Always your best friend
              </span>
            </motion.div>
          </motion.div>
        )}
      </div>
    </section>
  );
}
