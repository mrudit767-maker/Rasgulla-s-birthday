import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import { Heart, Sparkles, ChevronDown } from 'lucide-react';
import birthdayConfig from '../config/birthdayConfig';

const BALLOONS = [
  { id: 1, left: '6%', top: '14%', color: '#ff85b3', delay: 0, size: 64 },
  { id: 2, left: '14%', top: '58%', color: '#f43f7d', delay: 0.8, size: 54 },
  { id: 3, left: '84%', top: '16%', color: '#d8b4fe', delay: 0.4, size: 68 },
  { id: 4, left: '90%', top: '56%', color: '#fb7185', delay: 1.2, size: 56 },
  { id: 5, left: '74%', top: '8%', color: '#fbcfe8', delay: 1.6, size: 48 },
  { id: 6, left: '22%', top: '10%', color: '#c084fc', delay: 1.1, size: 50 },
];

export default function BirthdayHero() {
  const [poppedIds, setPoppedIds] = useState([]);

  useEffect(() => {
    const timer = setTimeout(() => {
      confetti({
        particleCount: 70,
        spread: 85,
        origin: { y: 0.55 },
        colors: ['#ff669f', '#f43f7d', '#fbcfe8', '#d8b4fe', '#fde68a', '#ffffff'],
      });
    }, 350);
    return () => clearTimeout(timer);
  }, []);

  const handlePopBalloon = (id, e) => {
    if (poppedIds.includes(id)) return;
    setPoppedIds((prev) => [...prev, id]);
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (rect.left + rect.width / 2) / window.innerWidth;
    const y = (rect.top + rect.height / 2) / window.innerHeight;
    confetti({
      particleCount: 28,
      spread: 55,
      origin: { x, y },
      colors: ['#ff669f', '#fbcfe8', '#d8b4fe', '#fde68a'],
    });
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden px-5 pt-20 pb-16 bg-gradient-to-b from-[#ffe4ee] via-[#fff2f7] to-[#faf5ff]"
    >
      {/* Cinematic aura gradients */}
      <div className="pointer-events-none absolute -top-32 left-1/4 w-[32rem] h-[32rem] rounded-full bg-blush-300/35 blur-3xl" />
      <div className="pointer-events-none absolute top-1/3 -right-24 w-[28rem] h-[28rem] rounded-full bg-lavender-300/35 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 -left-16 w-[26rem] h-[26rem] rounded-full bg-pink-200/45 blur-3xl" />

      {/* Sparkling stars */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        {Array.from({ length: 24 }).map((_, idx) => (
          <motion.div
            key={idx}
            className="absolute text-amber-300/90"
            style={{
              top: `${(idx * 29 + 8) % 90}%`,
              left: `${(idx * 41 + 6) % 92}%`,
            }}
            animate={{ opacity: [0.2, 1, 0.2], scale: [0.6, 1.2, 0.6], rotate: [0, 45, 0] }}
            transition={{ duration: 3 + (idx % 3), delay: (idx % 5) * 0.4, repeat: Infinity }}
          >
            <Sparkles className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
          </motion.div>
        ))}
      </div>

      {/* Floating interactive pink balloons */}
      {BALLOONS.map((b) => {
        const isPopped = poppedIds.includes(b.id);
        if (isPopped) return null;
        return (
          <motion.button
            key={b.id}
            type="button"
            title="Tap to pop!"
            onClick={(e) => handlePopBalloon(b.id, e)}
            initial={{ y: 40, opacity: 0 }}
            animate={{
              y: [0, -18, 0, -10, 0],
              x: [0, 8, -6, 4, 0],
              opacity: 0.92,
            }}
            transition={{
              y: { duration: 5 + b.delay, repeat: Infinity, ease: 'easeInOut' },
              x: { duration: 6 + b.delay, repeat: Infinity, ease: 'easeInOut' },
              opacity: { duration: 0.8, delay: b.delay * 0.3 },
            }}
            whileHover={{ scale: 1.12 }}
            style={{ left: b.left, top: b.top }}
            className="hidden sm:block absolute z-20 cursor-pointer focus:outline-none"
            aria-label="Floating birthday balloon"
          >
            <svg
              width={b.size}
              height={b.size * 1.45}
              viewBox="0 0 60 88"
              className="drop-shadow-[0_12px_20px_rgba(244,63,125,0.28)]"
            >
              <defs>
                <radialGradient id={`bal-${b.id}`} cx="35%" cy="30%" r="65%">
                  <stop offset="0%" stopColor="#ffffff" stopOpacity="0.85" />
                  <stop offset="45%" stopColor={b.color} stopOpacity="0.95" />
                  <stop offset="100%" stopColor="#be185d" stopOpacity="0.9" />
                </radialGradient>
              </defs>
              <ellipse cx="30" cy="30" rx="24" ry="29" fill={`url(#bal-${b.id})`} />
              <polygon points="26,58 34,58 30,63" fill={b.color} />
              <path
                d="M30 63 Q25 72 32 80 Q35 84 29 88"
                stroke="#f472b6"
                strokeWidth="1.5"
                fill="none"
              />
            </svg>
          </motion.button>
        );
      })}

      {/* Center Hero Content */}
      <div className="relative z-20 max-w-4xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="inline-flex items-center gap-2 px-5 py-2 rounded-full glass-card shadow-soft text-blush-600 text-xs sm:text-sm font-semibold tracking-wider uppercase mb-6"
        >
          <Heart className="w-4 h-4 fill-blush-500 text-blush-500 animate-pulse" />
          <span>{birthdayConfig.birthdayDate}</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 24, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.15 }}
          className="font-display text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-bold tracking-tight romantic-gradient-text drop-shadow-sm leading-[1.1] mb-5"
        >
          {birthdayConfig.birthdayMessage.headline}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.35 }}
          className="font-display italic text-xl sm:text-3xl text-rose-800/90 mb-4"
        >
          {birthdayConfig.birthdayMessage.subtitle}
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.5 }}
          className="max-w-2xl mx-auto text-sm sm:text-lg text-rose-900/75 leading-relaxed mb-8"
        >
          {birthdayConfig.birthdayMessage.description}
        </motion.p>

        {/* Romantic Keepsake Polaroid Spotlight */}
        {birthdayConfig.featuredMedia?.heroLeftPhoto && (
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.58 }}
            className="flex items-center justify-center gap-4 sm:gap-7 mb-9"
          >
            <motion.a
              href="#gallery"
              whileHover={{ scale: 1.06, rotate: 0 }}
              className="bg-white p-2 pb-5 rounded-2xl shadow-romantic border border-blush-200/70 -rotate-3 w-32 sm:w-44 transition-transform"
            >
              <div className="aspect-[3/4] rounded-xl overflow-hidden bg-blush-100">
                <img
                  src={birthdayConfig.featuredMedia.heroLeftPhoto}
                  alt="Rasgulla keepsake"
                  className="w-full h-full object-cover"
                />
              </div>
              <p className="font-script text-sm sm:text-base text-rose-800 mt-2">
                My Rasgulla 🍡
              </p>
            </motion.a>

            <motion.a
              href="#gallery"
              whileHover={{ scale: 1.06, rotate: 0 }}
              className="bg-white p-2 pb-5 rounded-2xl shadow-romantic border border-blush-200/70 rotate-3 w-32 sm:w-44 transition-transform"
            >
              <div className="aspect-[3/4] rounded-xl overflow-hidden bg-blush-100">
                <img
                  src={birthdayConfig.featuredMedia.heroRightPhoto}
                  alt="Rasgulla smile"
                  className="w-full h-full object-cover"
                />
              </div>
              <p className="font-script text-sm sm:text-base text-rose-800 mt-2">
                Favourite Smile ❤️
              </p>
            </motion.a>
          </motion.div>
        )}

        {/* Quick chapter pills */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.65 }}
          className="flex flex-wrap items-center justify-center gap-3 mb-10"
        >
          {[
            { label: '📸 Gallery', href: '#gallery' },
            { label: '💌 Love Letter', href: '#letter' },
            { label: '🎂 Birthday Cake', href: '#cake' },
            { label: '✨ Our Timeline', href: '#timeline' },
            { label: '🔐 Secret', href: '#secret' },
            { label: '🎆 Final Surprise', href: '#final' },
          ].map((nav) => (
            <a
              key={nav.href}
              href={nav.href}
              className="px-4 py-2 rounded-full glass-card text-xs sm:text-sm font-medium text-rose-800 hover:bg-blush-500 hover:text-white hover:border-blush-500 transition-all duration-300 shadow-sm hover:shadow-glow"
            >
              {nav.label}
            </a>
          ))}
        </motion.div>

        <motion.a
          href="#gallery"
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          className="inline-flex flex-col items-center gap-1 text-blush-600/80 hover:text-blush-600 text-xs sm:text-sm font-medium"
        >
          <span>Scroll through your surprises</span>
          <ChevronDown className="w-5 h-5" />
        </motion.a>
      </div>
    </section>
  );
}
