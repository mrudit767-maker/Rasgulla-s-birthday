import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Lock, Unlock, Heart, Sparkles } from 'lucide-react';
import birthdayConfig from '../config/birthdayConfig';

export default function SecretMessage() {
  const [unlocked, setUnlocked] = useState(false);

  return (
    <section id="secret" className="relative py-20 sm:py-28 px-5 sm:px-8 max-w-4xl mx-auto z-20">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.75 }}
        className="relative rounded-[2.5rem] p-8 sm:p-14 text-center overflow-hidden bg-gradient-to-br from-[#ffe4ee] via-[#fff5f8] to-[#f3e8ff] border border-blush-200/80 shadow-romantic"
      >
        {/* Glowing background aura */}
        <div className="pointer-events-none absolute -bottom-20 -right-20 w-72 h-72 rounded-full bg-blush-300/30 blur-3xl" />
        <div className="pointer-events-none absolute -top-20 -left-20 w-72 h-72 rounded-full bg-lavender-300/30 blur-3xl" />

        <AnimatePresence mode="wait">
          {!unlocked ? (
            <motion.div
              key="locked"
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.92, filter: 'blur(6px)' }}
              transition={{ duration: 0.45 }}
              className="relative z-10 flex flex-col items-center"
            >
              <motion.div
                animate={{ y: [0, -6, 0], rotate: [0, -3, 3, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                className="w-20 h-20 rounded-full bg-gradient-to-br from-blush-500 to-lavender-400 text-white flex items-center justify-center shadow-glow mb-7"
              >
                <Lock className="w-9 h-9" />
              </motion.div>

              <h2 className="font-display text-2xl sm:text-4xl font-bold text-rose-950 max-w-xl mb-8 leading-snug">
                {birthdayConfig.secretMessage.teaser}
              </h2>

              <motion.button
                type="button"
                onClick={() => setUnlocked(true)}
                whileHover={{ scale: 1.06 }}
                whileTap={{ scale: 0.96 }}
                className="inline-flex items-center gap-2.5 px-8 py-4 rounded-full bg-gradient-to-r from-blush-500 via-pink-500 to-lavender-400 text-white font-semibold text-base shadow-romantic hover:shadow-glow transition-all cursor-pointer"
              >
                <span>{birthdayConfig.secretMessage.buttonText}</span>
              </motion.button>
            </motion.div>
          ) : (
            <motion.div
              key="unlocked"
              initial={{ opacity: 0, scale: 0.88 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, ease: 'easeOut' }}
              className="relative z-10 flex flex-col items-center py-4"
            >
              {/* Magical glowing hearts ring */}
              <div className="relative mb-7 flex items-center justify-center">
                <motion.div
                  animate={{ scale: [1, 1.35, 1], opacity: [0.4, 0.8, 0.4] }}
                  transition={{ duration: 2.4, repeat: Infinity }}
                  className="absolute w-28 h-28 rounded-full bg-blush-400/30 blur-xl"
                />
                <motion.div
                  initial={{ rotate: -20, scale: 0 }}
                  animate={{ rotate: 0, scale: 1 }}
                  transition={{ type: 'spring', stiffness: 220, damping: 14 }}
                  className="relative w-20 h-20 rounded-full bg-gradient-to-br from-blush-500 to-rose-500 text-white flex items-center justify-center shadow-glow"
                >
                  <Heart className="w-10 h-10 fill-white animate-pulse" />
                </motion.div>
                <Sparkles className="w-5 h-5 text-amber-400 absolute -top-2 -right-3 animate-bounce" />
                <Unlock className="w-4 h-4 text-blush-500 absolute -bottom-1 -left-3" />
              </div>

              <span className="text-xs font-bold uppercase tracking-widest text-blush-600 mb-3">
                Secret Unlocked ✨
              </span>

              <motion.p
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, duration: 0.7 }}
                className="font-display italic text-xl sm:text-3xl text-rose-950 max-w-2xl leading-relaxed"
              >
                &ldquo;{birthdayConfig.secretMessage.revealedText}&rdquo;
              </motion.p>

              {/* Floating mini glowing hearts */}
              <div className="mt-8 flex items-center gap-3">
                {[0, 1, 2, 3, 4].map((i) => (
                  <motion.div
                    key={i}
                    animate={{ y: [0, -8, 0], scale: [1, 1.2, 1] }}
                    transition={{ duration: 1.8, delay: i * 0.2, repeat: Infinity }}
                  >
                    <Heart className="w-5 h-5 text-blush-500 fill-blush-400 drop-shadow-[0_0_8px_rgba(244,63,125,0.6)]" />
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </section>
  );
}
