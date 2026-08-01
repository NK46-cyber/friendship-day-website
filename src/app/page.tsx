"use client";

import { useEffect, useRef, useState } from "react";
import Lenis from "lenis";
import GlobalCanvas from "@/components/GlobalCanvas";
import AudioAndNavHud from "@/components/AudioAndNavHud";

import LandingSection from "@/components/sections/LandingSection";
import Chapter1Section from "@/components/sections/Chapter1Section";
import Chapter2Section from "@/components/sections/Chapter2Section";
import Chapter3Section from "@/components/sections/Chapter3Section";
import Chapter4Section from "@/components/sections/Chapter4Section";
import Chapter5Section from "@/components/sections/Chapter5Section";
import Chapter6Section from "@/components/sections/Chapter6Section";
import Chapter7Section from "@/components/sections/Chapter7Section";
import Chapter8Section from "@/components/sections/Chapter8Section";
import Chapter9Section from "@/components/sections/Chapter9Section";
import Chapter10Section from "@/components/sections/Chapter10Section";
import Chapter11Section from "@/components/sections/Chapter11Section";
import Chapter12Section from "@/components/sections/Chapter12Section";

export default function Home() {
  const [activeChapter, setActiveChapter] = useState(0);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    // Initialize Lenis smooth scroll engine
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);

    // Track scroll position to update active chapter index
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const windowHeight = window.innerHeight;
      const currentIdx = Math.min(12, Math.floor((scrollY + windowHeight * 0.4) / windowHeight));
      setActiveChapter(currentIdx);
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      lenis.destroy();
    };
  }, []);

  const scrollToSection = (index: number) => {
    const targetY = index * window.innerHeight;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(targetY, { duration: 1.5 });
    } else {
      window.scrollTo({ top: targetY, behavior: "smooth" });
    }
  };

  return (
    <main ref={containerRef} className="relative w-full bg-[#030308] min-h-screen text-white">
      {/* Background Interactive WebGL/Canvas Layer */}
      <GlobalCanvas />

      {/* Persistent Audio & Navigation HUD Controls */}
      <AudioAndNavHud
        activeChapter={activeChapter}
        onNavigate={(idx) => scrollToSection(idx)}
      />

      {/* 12 Fullscreen Cinematic Chapter Sections */}
      <div id="section-0">
        <LandingSection onStart={() => scrollToSection(1)} />
      </div>

      <div id="section-1">
        <Chapter1Section />
      </div>

      <div id="section-2">
        <Chapter2Section />
      </div>

      <div id="section-3">
        <Chapter3Section />
      </div>

      <div id="section-4">
        <Chapter4Section />
      </div>

      <div id="section-5">
        <Chapter5Section />
      </div>

      <div id="section-6">
        <Chapter6Section />
      </div>

      <div id="section-7">
        <Chapter7Section />
      </div>

      <div id="section-8">
        <Chapter8Section />
      </div>

      <div id="section-9">
        <Chapter9Section />
      </div>

      <div id="section-10">
        <Chapter10Section />
      </div>

      <div id="section-11">
        <Chapter11Section />
      </div>

      <div id="section-12">
        <Chapter12Section onReplay={() => scrollToSection(0)} />
      </div>
    </main>
  );
}
