import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Heart, Pencil, RotateCcw, Check, FastForward } from 'lucide-react';
import birthdayConfig from '../config/birthdayConfig';

const STORAGE_KEY = 'rasgulla_love_letter_v1';

export default function LoveLetter() {
  const [letterText, setLetterText] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) return saved;
    } catch {
      // ignore storage errors
    }
    return birthdayConfig.loveLetter.content;
  });

  const [isOpen, setIsOpen] = useState(false);
  const [displayedCount, setDisplayedCount] = useState(0);
  const [isEditing, setIsEditing] = useState(false);
  const [draftText, setDraftText] = useState(letterText);

  useEffect(() => {
    if (!isOpen || isEditing) return undefined;
    if (displayedCount >= letterText.length) return undefined;

    const timer = setTimeout(() => {
      setDisplayedCount((c) => Math.min(c + 2, letterText.length));
    }, 24);

    return () => clearTimeout(timer);
  }, [isOpen, isEditing, displayedCount, letterText]);

  const handleOpenEnvelope = () => {
    setIsOpen(true);
    setDisplayedCount(0);
  };

  const handleSaveEdit = () => {
    const cleaned = draftText.trim() ? draftText : birthdayConfig.loveLetter.content;
    setLetterText(cleaned);
    try {
      localStorage.setItem(STORAGE_KEY, cleaned);
    } catch {
      // ignore storage errors
    }
    setIsEditing(false);
    setIsOpen(true);
    setDisplayedCount(cleaned.length);
  };

  const handleResetLetter = () => {
    const fallback = birthdayConfig.loveLetter.content;
    setLetterText(fallback);
    setDraftText(fallback);
    localStorage.removeItem(STORAGE_KEY);
    setDisplayedCount(fallback.length);
  };

  const isTyping = isOpen && !isEditing && displayedCount < letterText.length;

  return (
    <section id="letter" className="relative py-20 sm:py-28 px-5 sm:px-8 max-w-4xl mx-auto z-20">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.75 }}
        className="text-center mb-12"
      >
        <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blush-100 text-blush-600 text-xs font-semibold tracking-widest uppercase mb-4">
          <Mail className="w-3.5 h-3.5" />
          From {birthdayConfig.senderName}&apos;s Heart
        </span>
        <h2 className="font-display text-3xl sm:text-5xl font-bold text-rose-950">
          {birthdayConfig.loveLetter.heading}
        </h2>
      </motion.div>

      <div className="relative flex flex-col items-center">
        <AnimatePresence mode="wait">
          {!isOpen ? (
            /* Closed Animated Pink Envelope */
            <motion.div
              key="closed-envelope"
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9, y: -20 }}
              transition={{ duration: 0.5 }}
              className="w-full max-w-md flex flex-col items-center"
            >
              <motion.div
                whileHover={{ y: -6, rotate: [-0.5, 0.5, 0] }}
                onClick={handleOpenEnvelope}
                className="relative w-full aspect-[4/3] rounded-3xl bg-gradient-to-br from-blush-200 via-pink-200 to-blush-300 shadow-romantic border-2 border-white/70 cursor-pointer overflow-hidden flex items-center justify-center"
              >
                <svg
                  viewBox="0 0 400 300"
                  className="absolute inset-0 w-full h-full pointer-events-none"
                  preserveAspectRatio="none"
                >
                  <polygon points="0,0 200,165 400,0" fill="#ff9ec3" opacity="0.65" />
                  <polygon points="0,300 200,150 400,300" fill="#ffc9de" opacity="0.7" />
                  <line x1="0" y1="0" x2="200" y2="165" stroke="#fff" strokeWidth="2" opacity="0.6" />
                  <line x1="400" y1="0" x2="200" y2="165" stroke="#fff" strokeWidth="2" opacity="0.6" />
                </svg>

                <motion.div
                  animate={{ scale: [1, 1.08, 1] }}
                  transition={{ duration: 2.2, repeat: Infinity }}
                  className="relative z-10 w-20 h-20 rounded-full bg-gradient-to-br from-blush-500 to-rose-600 shadow-glow flex items-center justify-center border-4 border-pink-100"
                >
                  <Heart className="w-9 h-9 text-white fill-white" />
                </motion.div>

                <span className="absolute bottom-5 font-script text-2xl text-rose-900/90">
                  For {birthdayConfig.girlfriendName} 💌
                </span>
              </motion.div>

              <motion.button
                type="button"
                onClick={handleOpenEnvelope}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.96 }}
                className="mt-8 inline-flex items-center gap-2.5 px-8 py-4 rounded-full bg-gradient-to-r from-blush-500 via-pink-500 to-lavender-400 text-white font-semibold text-base shadow-romantic hover:shadow-glow transition-all cursor-pointer"
              >
                <span>{birthdayConfig.loveLetter.buttonText}</span>
              </motion.button>
            </motion.div>
          ) : (
            /* Opened Letter Paper with Keepsake Polaroid & Typewriter Animation */
            <motion.div
              key="opened-letter"
              initial={{ opacity: 0, y: 40, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.7, ease: 'easeOut' }}
              className="w-full max-w-3xl"
            >
              <div className="relative bg-cream rounded-[2rem] p-7 sm:p-11 shadow-romantic border border-blush-200 overflow-hidden">
                <div className="absolute top-0 left-0 right-0 h-2 bg-gradient-to-r from-blush-400 via-pink-300 to-lavender-300" />

                {/* Toolbar */}
                <div className="flex flex-wrap items-center justify-between gap-2 mb-6 pb-4 border-b border-blush-100">
                  <span className="text-xs font-semibold uppercase tracking-widest text-blush-500">
                    💌 Love Letter
                  </span>
                  <div className="flex flex-wrap items-center gap-2">
                    {isTyping && (
                      <button
                        type="button"
                        onClick={() => setDisplayedCount(letterText.length)}
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-blush-50 text-blush-600 text-xs font-medium hover:bg-blush-100 cursor-pointer"
                      >
                        <FastForward className="w-3.5 h-3.5" />
                        Show All
                      </button>
                    )}
                    {!isEditing ? (
                      <button
                        type="button"
                        onClick={() => {
                          setDraftText(letterText);
                          setIsEditing(true);
                        }}
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-lavender-50 text-purple-700 text-xs font-medium hover:bg-lavender-100 cursor-pointer"
                      >
                        <Pencil className="w-3.5 h-3.5" />
                        Edit Letter
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={handleSaveEdit}
                        className="inline-flex items-center gap-1 px-3.5 py-1.5 rounded-full bg-blush-500 text-white text-xs font-medium hover:bg-blush-600 cursor-pointer"
                      >
                        <Check className="w-3.5 h-3.5" />
                        Save
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={handleResetLetter}
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-rose-50 text-rose-700 text-xs font-medium hover:bg-rose-100 cursor-pointer"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      Reset
                    </button>
                  </div>
                </div>

                {isEditing ? (
                  <textarea
                    rows={14}
                    value={draftText}
                    onChange={(e) => setDraftText(e.target.value)}
                    className="w-full p-4 rounded-2xl bg-blush-50/50 border border-blush-200 text-rose-950 text-base leading-relaxed focus:outline-none focus:ring-2 focus:ring-blush-400"
                  />
                ) : (
                  <div className="flex flex-col md:flex-row gap-7 items-start">
                    <div className="flex-1 whitespace-pre-line font-sans text-base sm:text-lg text-rose-950/90 leading-relaxed min-h-[260px]">
                      {letterText.slice(0, displayedCount)}
                      {isTyping && (
                        <span className="inline-block w-0.5 h-5 bg-blush-500 ml-0.5 animate-pulse align-middle" />
                      )}
                    </div>

                    {birthdayConfig.featuredMedia?.letterPhoto && (
                      <motion.div
                        initial={{ opacity: 0, rotate: 4, scale: 0.92 }}
                        animate={{ opacity: 1, rotate: 2, scale: 1 }}
                        transition={{ duration: 0.8, delay: 0.25 }}
                        className="w-44 sm:w-52 mx-auto md:mx-0 shrink-0 bg-white p-2.5 pb-5 rounded-2xl shadow-romantic border border-blush-200/80"
                      >
                        <div className="aspect-[3/4] rounded-xl overflow-hidden bg-blush-100">
                          <img
                            src={birthdayConfig.featuredMedia.letterPhoto}
                            alt="Rasgulla keepsake"
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <p className="font-script text-center text-base text-rose-800 mt-2.5">
                          Always my Rasgulla ❤️
                        </p>
                      </motion.div>
                    )}
                  </div>
                )}

                {!isEditing && (
                  <div className="mt-8 pt-4 border-t border-blush-100 flex items-center justify-between text-xs text-rose-700/70">
                    <span>Written with love for {birthdayConfig.girlfriendName}</span>
                    <button
                      type="button"
                      onClick={() => {
                        setIsOpen(false);
                        setDisplayedCount(0);
                      }}
                      className="text-blush-600 hover:underline cursor-pointer"
                    >
                      Fold Envelope
                    </button>
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
