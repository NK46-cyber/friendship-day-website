import React, { useState, useEffect } from 'react';
import GalaxyCanvas from './components/canvas/GalaxyCanvas';
import RoseShowerCanvas from './components/canvas/RoseShowerCanvas';
import IntroSection from './components/chapters/IntroSection';
import Chapter1Universe from './components/chapters/Chapter1Universe';
import Chapter2Began from './components/chapters/Chapter2Began';
import Chapter3Constellations from './components/chapters/Chapter3Constellations';
import Chapter4Garden from './components/chapters/Chapter4Garden';
import Chapter5Universe from './components/chapters/Chapter5Universe';
import Chapter6Ocean from './components/chapters/Chapter6Ocean';
import Chapter7Reasons from './components/chapters/Chapter7Reasons';
import Chapter8Forest from './components/chapters/Chapter8Forest';
import Chapter9Letter from './components/chapters/Chapter9Letter';
import Chapter10Tomorrow from './components/chapters/Chapter10Tomorrow';
import Chapter11Celebration from './components/chapters/Chapter11Celebration';
import Chapter12Forever from './components/chapters/Chapter12Forever';
import Navbar from './components/ui/Navbar';
import ToastNotification from './components/ui/ToastNotification';
import CustomizationDrawer from './components/ui/CustomizationDrawer';

import { defaultData } from './utils/initialData';
import { audio } from './utils/audio';

export default function App() {
  const [appData, setAppData] = useState(() => {
    const saved = localStorage.getItem('story_of_us_data');
    return saved ? JSON.parse(saved) : defaultData;
  });

  const [showIntro, setShowIntro] = useState(true);
  const [toast, setToast] = useState(null);
  const [flowerShowerTrigger, setFlowerShowerTrigger] = useState(0);
  const [isCustomizerOpen, setIsCustomizerOpen] = useState(false);
  const [keySequence, setKeySequence] = useState('');

  const triggerToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(null), 4000);
  };

  // Keyboard Easter Eggs Listener (BESTIE, LOVE, H key)
  useEffect(() => {
    const handleKeyDown = (e) => {
      const char = e.key.toUpperCase();

      // Press 'H' trigger
      if (char === 'H' && e.target.tagName !== 'INPUT' && e.target.tagName !== 'TEXTAREA') {
        audio.playChime();
        triggerToast("You're my favorite notification ❤️");
      }

      // Track key sequences
      setKeySequence((prev) => {
        const nextSeq = (prev + char).slice(-10);
        if (nextSeq.endsWith('BESTIE')) {
          audio.playChime();
          triggerToast("✨ The stars in the sky just spelled PRANJAL!");
        }
        if (nextSeq.endsWith('LOVE')) {
          audio.playChime();
          setFlowerShowerTrigger((c) => c + 1);
          triggerToast("🌹 A shower of love blossoms from above!");
        }
        return nextSeq;
      });
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleSaveCustomization = (newData) => {
    setAppData(newData);
    localStorage.setItem('story_of_us_data', JSON.stringify(newData));
    triggerToast("Story settings updated! ✨");
  };

  const handleResetData = () => {
    setAppData(defaultData);
    localStorage.removeItem('story_of_us_data');
    triggerToast("Reset to default story.");
  };

  return (
    <div className="relative min-h-screen bg-slate-950 text-slate-100 overflow-x-hidden">
      {/* Background Interactive Galaxy & Aurora Canvas */}
      <GalaxyCanvas />

      {/* Floating Petal Shower Canvas */}
      <RoseShowerCanvas triggerCount={flowerShowerTrigger} />

      {/* Toast Notification for Easter Eggs */}
      <ToastNotification toast={toast} />

      {/* Intro Overlay Screen */}
      {showIntro ? (
        <IntroSection onBegin={() => setShowIntro(false)} data={appData} />
      ) : (
        <>
          {/* Top Floating Navbar */}
          <Navbar
            onOpenCustomizer={() => setIsCustomizerOpen(true)}
          />

          {/* Customization Drawer */}
          <CustomizationDrawer
            isOpen={isCustomizerOpen}
            onClose={() => setIsCustomizerOpen(false)}
            data={appData}
            onSave={handleSaveCustomization}
            onReset={handleResetData}
          />

          {/* 12 Chapters Story Sequence */}
          <main className="relative z-10 space-y-12">
            <Chapter1Universe
              data={appData}
              onMoonClick={() => triggerToast("You'll always shine in my story. 🌙✨")}
            />
            <Chapter2Began data={appData} />
            <Chapter3Constellations data={appData} />
            <Chapter4Garden data={appData} />
            <Chapter5Universe data={appData} />
            <Chapter6Ocean data={appData} />
            <Chapter7Reasons data={appData} />
            <Chapter8Forest />
            <Chapter9Letter data={appData} />
            <Chapter10Tomorrow />
            <Chapter11Celebration />
            <Chapter12Forever
              data={appData}
              onTriggerFlowerShower={() => {
                setFlowerShowerTrigger((prev) => prev + 1);
                triggerToast("White roses with pink edges showering for you! 🌹❤️");
              }}
            />
          </main>
        </>
      )}
    </div>
  );
}
