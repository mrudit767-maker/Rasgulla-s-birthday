import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import IntroScreen from './components/IntroScreen';
import BirthdayHero from './components/BirthdayHero';
import FloatingHearts from './components/FloatingHearts';
import RosePetals from './components/RosePetals';
import MemoryGallery from './components/MemoryGallery';
import LoveLetter from './components/LoveLetter';
import BirthdayCake from './components/BirthdayCake';
import MemoryTimeline from './components/MemoryTimeline';
import SecretMessage from './components/SecretMessage';
import FinalSurprise from './components/FinalSurprise';
import MusicPlayer from './components/MusicPlayer';
import Footer from './components/Footer';

export default function App() {
  const [entered, setEntered] = useState(false);
  const [finaleActive, setFinaleActive] = useState(false);

  const handleOpenSurprise = () => {
    setEntered(true);
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  return (
    <div className="min-h-screen relative overflow-x-hidden">
      <AnimatePresence mode="wait">
        {!entered ? (
          <IntroScreen key="intro" onOpenSurprise={handleOpenSurprise} />
        ) : (
          <motion.main
            key="main-experience"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.9 }}
            className="relative"
          >
            {/* Ambient romantic layers */}
            <FloatingHearts count={finaleActive ? 26 : 16} intense={finaleActive} />
            <RosePetals count={finaleActive ? 28 : 14} active />

            {/* Story & Interactive Chapters */}
            <BirthdayHero />
            <MemoryGallery />
            <LoveLetter />
            <BirthdayCake />
            <MemoryTimeline />
            <SecretMessage />
            <FinalSurprise onTriggerFinale={() => setFinaleActive(true)} />
            <Footer />
          </motion.main>
        )}
      </AnimatePresence>

      {/* Music player activates after user clicks "Open Your Surprise ✨" or Play */}
      {entered && <MusicPlayer shouldAutoStart={entered} />}
    </div>
  );
}
