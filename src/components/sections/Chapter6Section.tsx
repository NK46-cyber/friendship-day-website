"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { soundFx } from "@/lib/sound";
import { Maximize2, X } from "lucide-react";

interface PolaroidPhoto {
  id: number;
  title: string;
  date: string;
  imageSrc: string;
  rotation: number;
}

const POLAROIDS: PolaroidPhoto[] = [
  {
    id: 1,
    title: "Midnight Stargazing",
    date: "Summer Night",
    imageSrc: "https://images.unsplash.com/photo-1519681393784-d120267933ba?q=80&w=800&auto=format&fit=crop",
    rotation: -4,
  },
  {
    id: 2,
    title: "Unplanned Coffee Runs",
    date: "Rainy Afternoon",
    imageSrc: "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?q=80&w=800&auto=format&fit=crop",
    rotation: 3,
  },
  {
    id: 3,
    title: "Laughter in the Rain",
    date: "Monsoon Joy",
    imageSrc: "https://images.unsplash.com/photo-1515694346937-94d85e41e6f0?q=80&w=800&auto=format&fit=crop",
    rotation: -2,
  },
  {
    id: 4,
    title: "Golden Hour Secrets",
    date: "Sunset Magic",
    imageSrc: "https://images.unsplash.com/photo-1495616811223-4d98c6e9c869?q=80&w=800&auto=format&fit=crop",
    rotation: 5,
  },
];

export default function Chapter6Section() {
  const [activePhoto, setActivePhoto] = useState<PolaroidPhoto | null>(null);

  const handleOpenPhoto = (photo: PolaroidPhoto) => {
    soundFx.playStarClick();
    setActivePhoto(photo);
  };

  return (
    <section className="relative w-full h-screen flex flex-col items-center justify-between py-12 px-6 overflow-hidden snap-start select-none bg-gradient-to-b from-[#050512] via-[#050f24] to-[#020714]">
      {/* Moonlit Shimmering Water Canvas Effect */}
      <div className="absolute bottom-0 w-full h-1/2 bg-gradient-to-t from-blue-950/60 via-cyan-950/20 to-transparent opacity-80 pointer-events-none" />

      {/* Floating Sky Lanterns */}
      <motion.div
        animate={{ y: [-20, -100, -20], x: [-10, 15, -10] }}
        transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-1/4 right-1/4 w-6 h-8 bg-amber-400/60 rounded-t-lg rounded-b-sm blur-xs shadow-[0_0_20px_#ffb703] pointer-events-none"
      />
      <motion.div
        animate={{ y: [-10, -80, -10], x: [10, -15, 10] }}
        transition={{ duration: 20, repeat: Infinity, ease: "easeInOut", delay: 2 }}
        className="absolute top-1/3 left-1/5 w-5 h-7 bg-amber-300/50 rounded-t-lg blur-xs shadow-[0_0_15px_#ffb703] pointer-events-none"
      />

      {/* Header Tag & Title */}
      <div className="relative z-10 text-center max-w-3xl">
        <span className="text-xs uppercase tracking-[0.3em] text-cyan-400 font-bold mb-2 block">
          CHAPTER VI: MOONLIGHT LAKE
        </span>
        <h2 className="font-serif text-3xl sm:text-5xl font-normal text-gradient-cosmic tracking-wide mb-3">
          Reflections of Cherished Moments
        </h2>
        <p className="text-sm text-gray-300 font-light max-w-lg mx-auto">
          Polaroids swaying gently over shimmering waters under the midnight moon.
        </p>
      </div>

      {/* Swaying Polaroids Container */}
      <div className="relative z-10 max-w-6xl w-full grid grid-cols-2 md:grid-cols-4 gap-6 my-auto">
        {POLAROIDS.map((photo) => (
          <motion.div
            key={photo.id}
            animate={{ rotate: [photo.rotation - 1.5, photo.rotation + 1.5, photo.rotation - 1.5] }}
            transition={{ duration: 5 + photo.id, repeat: Infinity, ease: "easeInOut" }}
            onClick={() => handleOpenPhoto(photo)}
            className="bg-white text-gray-900 p-4 pb-6 rounded-lg shadow-2xl cursor-pointer transform hover:scale-105 hover:z-20 transition-all duration-300 group border border-gray-200"
          >
            {/* Image */}
            <div className="relative w-full h-44 sm:h-52 rounded overflow-hidden mb-3 bg-gray-100">
              <img
                src={photo.imageSrc}
                alt={photo.title}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <Maximize2 className="w-8 h-8 text-white drop-shadow-md" />
              </div>
            </div>

            {/* Title & Date */}
            <h3 className="font-serif text-base font-bold text-gray-800 text-center">
              {photo.title}
            </h3>
            <p className="text-xs text-gray-500 font-script text-center mt-1">
              {photo.date}
            </p>
          </motion.div>
        ))}
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {activePhoto && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/90 backdrop-blur-xl flex items-center justify-center p-4"
            onClick={() => setActivePhoto(null)}
          >
            <motion.div
              initial={{ scale: 0.8, y: 30 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.8, y: 30 }}
              className="relative max-w-2xl w-full bg-white p-6 pb-8 rounded-2xl shadow-2xl border border-gray-200"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setActivePhoto(null)}
                className="absolute -top-4 -right-4 p-3 bg-gray-900 text-white rounded-full shadow-lg hover:bg-gray-800 transition-all"
              >
                <X className="w-6 h-6" />
              </button>
              <img
                src={activePhoto.imageSrc}
                alt={activePhoto.title}
                className="w-full h-[400px] object-cover rounded-xl mb-4"
              />
              <h3 className="font-serif text-2xl font-bold text-gray-900 text-center">
                {activePhoto.title}
              </h3>
              <p className="text-base text-gray-500 font-script text-center mt-1">
                {activePhoto.date}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
