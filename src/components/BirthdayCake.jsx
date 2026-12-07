import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import { Cake, Sparkles, RotateCcw, Wind } from 'lucide-react';
import birthdayConfig from '../config/birthdayConfig';

const CANDLE_POSITIONS = [22, 36, 50, 64, 78];

export default function BirthdayCake() {
  const [candlesLit, setCandlesLit] = useState(true);
  const [showSmoke, setShowSmoke] = useState(false);

  const handleBlowCandles = () => {
    if (!candlesLit) return;
    setCandlesLit(false);
    setShowSmoke(true);

    // Dual burst confetti explosion
    confetti({
      particleCount: 90,
      spread: 95,
      origin: { y: 0.6 },
      colors: ['#ff669f', '#f43f7d', '#fbcfe8', '#d8b4fe', '#fde68a', '#ffffff'],
    });
    setTimeout(() => {
      confetti({
        particleCount: 55,
        angle: 60,
        spread: 60,
        origin: { x: 0.15, y: 0.65 },
        colors: ['#ff669f', '#fbcfe8', '#fde68a'],
      });
      confetti({
        particleCount: 55,
        angle: 120,
        spread: 60,
        origin: { x: 0.85, y: 0.65 },
        colors: ['#c084fc', '#ff669f', '#ffffff'],
      });
    }, 250);

    setTimeout(() => setShowSmoke(false), 3200);
  };

  const handleRelight = () => {
    setShowSmoke(false);
    setCandlesLit(true);
  };

  return (
    <section id="cake" className="relative py-20 sm:py-28 px-5 sm:px-8 max-w-4xl mx-auto z-20">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.75 }}
        className="glass-card rounded-[2.5rem] p-8 sm:p-14 shadow-romantic text-center relative overflow-hidden"
      >
        {/* Soft background glow */}
        <div className="pointer-events-none absolute -top-20 left-1/2 -translate-x-1/2 w-80 h-80 rounded-full bg-blush-200/40 blur-3xl" />

        <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blush-100 text-blush-600 text-xs font-semibold tracking-widest uppercase mb-4">
          <Cake className="w-3.5 h-3.5" />
          Birthday Wish
        </span>
        <h2 className="font-display text-3xl sm:text-5xl font-bold text-rose-950 mb-3">
          {birthdayConfig.cake.title}
        </h2>
        <p className="text-sm sm:text-base text-rose-900/75 max-w-lg mx-auto mb-10">
          {birthdayConfig.cake.subtitle}
        </p>

        {/* Interactive Pink Birthday Cake */}
        <div
          onClick={handleBlowCandles}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') handleBlowCandles();
          }}
          aria-label="Interactive birthday cake"
          className="relative mx-auto w-72 sm:w-80 pt-16 pb-4 select-none cursor-pointer focus:outline-none"
        >
          {/* Candles */}
          <div className="relative h-20 w-full">
            {CANDLE_POSITIONS.map((leftPct, idx) => (
              <div
                key={idx}
                style={{ left: `${leftPct}%` }}
                className="absolute bottom-0 -translate-x-1/2 flex flex-col items-center"
              >
                {/* Animated Flame */}
                <AnimatePresence>
                  {candlesLit && (
                    <motion.div
                      initial={{ scale: 0, opacity: 0 }}
                      animate={{
                        scale: [1, 1.12, 0.95, 1.08, 1],
                        rotate: [-3, 4, -2, 3, 0],
                        opacity: 1,
                      }}
                      exit={{ scale: 0, opacity: 0, y: -6 }}
                      transition={{
                        scale: { duration: 0.7 + idx * 0.1, repeat: Infinity },
                        rotate: { duration: 0.8 + idx * 0.1, repeat: Infinity },
                        exit: { duration: 0.25 },
                      }}
                      className="relative mb-1"
                    >
                      <div className="w-4 h-6 rounded-full bg-gradient-to-t from-orange-500 via-amber-300 to-yellow-100 shadow-[0_0_18px_rgba(251,191,36,0.95)]" />
                      <div className="w-2 h-3 rounded-full bg-white/90 absolute bottom-1 left-1/2 -translate-x-1/2" />
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Rising Smoke Puffs after blowing */}
                <AnimatePresence>
                  {showSmoke && (
                    <div className="absolute -top-8 left-1/2 -translate-x-1/2 pointer-events-none">
                      {[0, 1, 2].map((puff) => (
                        <motion.div
                          key={puff}
                          initial={{ y: 0, x: 0, opacity: 0.75, scale: 0.4 }}
                          animate={{
                            y: -48 - puff * 14,
                            x: (puff % 2 === 0 ? 1 : -1) * (8 + puff * 4),
                            opacity: 0,
                            scale: 1.8,
                          }}
                          transition={{ duration: 1.5 + puff * 0.35, delay: puff * 0.15 }}
                          className="w-3.5 h-3.5 rounded-full bg-rose-200/70 blur-[2px] absolute"
                        />
                      ))}
                    </div>
                  )}
                </AnimatePresence>

                {/* Wick */}
                <div className="w-0.5 h-2.5 bg-rose-900 rounded-full" />
                {/* Candle Stick */}
                <div
                  className={`w-3 h-12 rounded-t-md shadow-sm border border-white/50 ${
                    idx % 2 === 0
                      ? 'bg-gradient-to-b from-pink-200 via-blush-300 to-blush-400'
                      : 'bg-gradient-to-b from-lavender-100 via-lavender-300 to-purple-300'
                  }`}
                />
              </div>
            ))}
          </div>

          {/* Top Tier */}
          <div className="relative mx-auto w-48 sm:w-52 h-16 rounded-t-3xl bg-gradient-to-b from-[#fff5f8] to-[#ffc9de] border-2 border-white shadow-md overflow-hidden">
            {/* Pink Frosting Drips */}
            <div className="absolute top-0 inset-x-0 h-5 bg-blush-400 rounded-t-3xl" />
            <div className="absolute top-3 left-4 w-5 h-6 rounded-b-full bg-blush-400" />
            <div className="absolute top-3 left-14 w-6 h-8 rounded-b-full bg-blush-400" />
            <div className="absolute top-3 left-28 w-5 h-5 rounded-b-full bg-blush-400" />
            <div className="absolute top-3 right-5 w-6 h-7 rounded-b-full bg-blush-400" />
            <div className="absolute bottom-2 inset-x-0 flex justify-around px-3">
              {Array.from({ length: 7 }).map((_, i) => (
                <span key={i} className="w-2 h-2 rounded-full bg-white shadow-sm" />
              ))}
            </div>
          </div>

          {/* Bottom Tier */}
          <div className="relative mx-auto w-64 sm:w-72 h-20 rounded-t-2xl rounded-b-xl bg-gradient-to-b from-[#ffb3d1] to-[#ff80b0] border-2 border-white/80 shadow-romantic overflow-hidden">
            <div className="absolute top-0 inset-x-0 h-5 bg-white/80" />
            <div className="absolute top-3 left-6 w-6 h-7 rounded-b-full bg-white/80" />
            <div className="absolute top-3 left-20 w-7 h-9 rounded-b-full bg-white/80" />
            <div className="absolute top-3 right-16 w-6 h-7 rounded-b-full bg-white/80" />
            <div className="absolute top-3 right-5 w-5 h-6 rounded-b-full bg-white/80" />
            <div className="absolute bottom-3 inset-x-0 text-center font-script text-white text-lg drop-shadow">
              {birthdayConfig.girlfriendName} ❤️
            </div>
          </div>

          {/* Cake Stand */}
          <div className="mx-auto w-72 sm:w-80 h-3.5 rounded-full bg-gradient-to-r from-blush-200 via-white to-lavender-200 shadow-md" />
          <div className="mx-auto w-24 h-4 bg-gradient-to-b from-blush-200 to-blush-300 rounded-b-lg" />
          <div className="mx-auto w-40 h-2.5 rounded-full bg-blush-200 shadow" />
        </div>

        {/* Action Button & Wish Reveal */}
        <div className="mt-8 min-h-[110px] flex flex-col items-center justify-center">
          <AnimatePresence mode="wait">
            {candlesLit ? (
              <motion.button
                key="blow-btn"
                type="button"
                onClick={handleBlowCandles}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9 }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="inline-flex items-center gap-2.5 px-8 py-4 rounded-full bg-gradient-to-r from-blush-500 via-pink-500 to-lavender-400 text-white font-semibold text-base shadow-romantic hover:shadow-glow transition-all cursor-pointer"
              >
                <Wind className="w-5 h-5" />
                <span>{birthdayConfig.cake.buttonText}</span>
              </motion.button>
            ) : (
              <motion.div
                key="wish-message"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7 }}
                className="space-y-3"
              >
                <motion.p
                  initial={{ opacity: 0, scale: 0.94 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.15, duration: 0.6 }}
                  className="font-display text-2xl sm:text-4xl font-bold romantic-gradient-text"
                >
                  {birthdayConfig.cake.wishHeadline}
                </motion.p>
                <motion.p
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.95, duration: 0.7 }}
                  className="font-display italic text-lg sm:text-2xl text-rose-800 flex items-center justify-center gap-2"
                >
                  <Sparkles className="w-5 h-5 text-amber-400" />
                  <span>{birthdayConfig.cake.wishSubtext}</span>
                </motion.p>
                <motion.button
                  type="button"
                  onClick={handleRelight}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 1.5 }}
                  className="mt-3 inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-blush-100 text-blush-700 text-xs font-semibold hover:bg-blush-200 transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  Relight Candles
                </motion.button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </section>
  );
}
