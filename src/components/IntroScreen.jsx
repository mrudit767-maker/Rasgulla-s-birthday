import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Heart } from 'lucide-react';
import birthdayConfig from '../config/birthdayConfig';

export default function IntroScreen({ onOpenSurprise }) {
  const [bursting, setBursting] = useState(false);

  const handleOpen = () => {
    if (bursting) return;
    setBursting(true);
    setTimeout(() => {
      onOpenSurprise();
    }, 1050);
  };

  return (
    <motion.section
      key="intro-screen"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.08, filter: 'blur(12px)' }}
      transition={{ duration: 0.9, ease: 'easeInOut' }}
      className="relative min-h-screen w-full flex items-center justify-center overflow-hidden bg-gradient-to-br from-[#2d0a1d] via-[#4c1031] to-[#2e1042] text-white px-6"
    >
      {/* Ambient glowing orbs */}
      <div className="absolute -top-24 -left-24 w-96 h-96 rounded-full bg-blush-400/25 blur-3xl animate-pulse" />
      <div className="absolute -bottom-24 -right-24 w-[28rem] h-[28rem] rounded-full bg-lavender-400/20 blur-3xl animate-pulse" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[36rem] h-[36rem] rounded-full bg-rose-500/10 blur-3xl" />

      {/* Twinkling starfield */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        {Array.from({ length: 28 }).map((_, i) => (
          <motion.span
            key={i}
            className="absolute rounded-full bg-white"
            style={{
              width: (i % 3) + 2,
              height: (i % 3) + 2,
              top: `${(i * 37 + 11) % 95}%`,
              left: `${(i * 53 + 7) % 95}%`,
            }}
            animate={{ opacity: [0.15, 0.95, 0.15], scale: [0.8, 1.35, 0.8] }}
            transition={{
              duration: 2.5 + (i % 4),
              delay: (i % 7) * 0.3,
              repeat: Infinity,
            }}
          />
        ))}
      </div>

      {/* Bursting hearts when button is clicked */}
      <AnimatePresence>
        {bursting && (
          <div className="pointer-events-none fixed inset-0 z-50 flex items-center justify-center">
            {Array.from({ length: 28 }).map((_, i) => {
              const angle = (i / 28) * Math.PI * 2;
              const distance = 150 + (i % 4) * 90;
              return (
                <motion.div
                  key={i}
                  initial={{ x: 0, y: 0, scale: 0.2, opacity: 1 }}
                  animate={{
                    x: Math.cos(angle) * distance,
                    y: Math.sin(angle) * distance,
                    scale: [0.4, 1.4, 0.9],
                    opacity: [1, 1, 0],
                    rotate: (i % 2 === 0 ? 1 : -1) * 45,
                  }}
                  transition={{ duration: 1.0, ease: 'easeOut' }}
                  className="absolute text-blush-300 drop-shadow-[0_0_16px_rgba(255,102,159,0.9)]"
                >
                  <Heart className="w-7 h-7 fill-current" />
                </motion.div>
              );
            })}

            {/* Magical radial glow flash */}
            <motion.div
              initial={{ scale: 0, opacity: 0.8 }}
              animate={{ scale: 18, opacity: 0 }}
              transition={{ duration: 1.05, ease: 'easeOut' }}
              className="w-24 h-24 rounded-full bg-gradient-to-r from-blush-300 via-pink-200 to-lavender-200"
            />
          </div>
        )}
      </AnimatePresence>

      {/* Main Intro Content */}
      <div className="relative z-20 max-w-2xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.2 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-pink-300/30 text-pink-200 text-xs sm:text-sm tracking-widest uppercase mb-8 backdrop-blur-md"
        >
          <Sparkles className="w-4 h-4 text-pink-300" />
          <span>A Little World From {birthdayConfig.senderName}</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.0, delay: 0.5 }}
          className="font-display text-4xl sm:text-6xl md:text-7xl font-semibold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-pink-100 via-blush-200 to-lavender-200 drop-shadow-[0_6px_30px_rgba(244,63,125,0.45)] mb-6"
        >
          {birthdayConfig.intro.greeting}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.0, delay: 1.3 }}
          className="font-display italic text-xl sm:text-2xl md:text-3xl text-pink-100/90 leading-relaxed mb-12"
        >
          {birthdayConfig.intro.revealLine}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 2.0 }}
        >
          <motion.button
            type="button"
            onClick={handleOpen}
            whileHover={{ scale: 1.06, boxShadow: '0 0 45px rgba(255, 102, 159, 0.7)' }}
            whileTap={{ scale: 0.96 }}
            animate={{
              boxShadow: [
                '0 0 20px rgba(255, 102, 159, 0.4)',
                '0 0 38px rgba(244, 63, 125, 0.75)',
                '0 0 20px rgba(255, 102, 159, 0.4)',
              ],
            }}
            transition={{
              boxShadow: { duration: 2.4, repeat: Infinity, ease: 'easeInOut' },
            }}
            className="group relative inline-flex items-center gap-3 px-8 py-4 sm:px-10 sm:py-5 rounded-full bg-gradient-to-r from-blush-500 via-pink-500 to-lavender-400 text-white font-semibold text-base sm:text-lg tracking-wide shadow-2xl cursor-pointer overflow-hidden"
          >
            <span className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/25 to-white/0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
            <span className="relative z-10">{birthdayConfig.intro.buttonText}</span>
          </motion.button>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.7 }}
          transition={{ delay: 2.5, duration: 1 }}
          className="mt-8 text-xs sm:text-sm text-pink-200/75"
        >
          Tap to begin the celebration &amp; gentle music
        </motion.p>
      </div>
    </motion.section>
  );
}
