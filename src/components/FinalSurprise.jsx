import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import { Heart, Sparkles } from 'lucide-react';
import birthdayConfig from '../config/birthdayConfig';

export default function FinalSurprise({ onTriggerFinale }) {
  const [revealed, setRevealed] = useState(false);
  const canvasRef = useRef(null);

  useEffect(() => {
    if (!revealed) return undefined;
    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    const ctx = canvas.getContext('2d');
    let animationId;
    let width = (canvas.width = canvas.offsetWidth);
    let height = (canvas.height = canvas.offsetHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = canvas.offsetWidth;
      height = canvas.height = canvas.offsetHeight;
    };
    window.addEventListener('resize', handleResize);

    const colors = ['#ff669f', '#f43f7d', '#fbcfe8', '#d8b4fe', '#fde68a', '#ffffff'];
    const particles = [];

    const spawnFirework = () => {
      const cx = width * (0.15 + Math.random() * 0.7);
      const cy = height * (0.15 + Math.random() * 0.45);
      const count = 42;
      const baseColor = colors[Math.floor(Math.random() * colors.length)];
      for (let i = 0; i < count; i += 1) {
        const angle = (i / count) * Math.PI * 2 + Math.random() * 0.15;
        const speed = 1.6 + Math.random() * 3.6;
        particles.push({
          x: cx,
          y: cy,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          alpha: 1,
          radius: 1.8 + Math.random() * 2.2,
          color: i % 3 === 0 ? '#fde68a' : baseColor,
        });
      }
    };

    spawnFirework();
    const fireworkInterval = setInterval(spawnFirework, 1100);

    const render = () => {
      ctx.fillStyle = 'rgba(34, 7, 22, 0.22)';
      ctx.fillRect(0, 0, width, height);

      for (let i = particles.length - 1; i >= 0; i -= 1) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.04;
        p.alpha -= 0.013;

        if (p.alpha <= 0) {
          particles.splice(i, 1);
          continue;
        }

        ctx.save();
        ctx.globalAlpha = p.alpha;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.shadowColor = p.color;
        ctx.shadowBlur = 10;
        ctx.fill();
        ctx.restore();
      }

      animationId = requestAnimationFrame(render);
    };

    render();

    return () => {
      clearInterval(fireworkInterval);
      cancelAnimationFrame(animationId);
      window.removeEventListener('resize', handleResize);
    };
  }, [revealed]);

  const handleReveal = () => {
    setRevealed(true);
    if (onTriggerFinale) onTriggerFinale();

    const duration = 2600;
    const end = Date.now() + duration;
    const frame = () => {
      confetti({
        particleCount: 6,
        angle: 60,
        spread: 58,
        origin: { x: 0, y: 0.7 },
        colors: ['#ff669f', '#fbcfe8', '#d8b4fe', '#fde68a'],
      });
      confetti({
        particleCount: 6,
        angle: 120,
        spread: 58,
        origin: { x: 1, y: 0.7 },
        colors: ['#ff669f', '#fbcfe8', '#d8b4fe', '#fde68a'],
      });
      if (Date.now() < end) requestAnimationFrame(frame);
    };
    frame();
  };

  return (
    <section
      id="final"
      className={`relative py-24 sm:py-32 px-5 sm:px-8 overflow-hidden transition-colors duration-1000 z-20 ${
        revealed
          ? 'bg-gradient-to-b from-[#2b091c] via-[#4a1030] to-[#1e0826] text-white'
          : 'bg-gradient-to-b from-transparent via-blush-100/60 to-lavender-100/70'
      }`}
    >
      {revealed && (
        <canvas
          ref={canvasRef}
          className="pointer-events-none absolute inset-0 w-full h-full z-0"
          aria-hidden="true"
        />
      )}

      <div className="relative z-10 max-w-3xl mx-auto text-center">
        <AnimatePresence mode="wait">
          {!revealed ? (
            <motion.div
              key="final-teaser"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              exit={{ opacity: 0, scale: 0.92 }}
              transition={{ duration: 0.7 }}
              className="glass-card rounded-[2.5rem] p-10 sm:p-16 shadow-romantic"
            >
              <Sparkles className="w-8 h-8 text-blush-500 mx-auto mb-5 animate-pulse" />
              <h2 className="font-display text-3xl sm:text-5xl font-bold text-rose-950 mb-8">
                {birthdayConfig.finalMessage.teaser}
              </h2>
              <motion.button
                type="button"
                onClick={handleReveal}
                whileHover={{ scale: 1.07 }}
                whileTap={{ scale: 0.96 }}
                className="inline-flex items-center gap-3 px-9 py-4 rounded-full bg-gradient-to-r from-blush-500 via-rose-500 to-lavender-400 text-white font-semibold text-lg shadow-romantic hover:shadow-glow transition-all cursor-pointer"
              >
                <span>{birthdayConfig.finalMessage.buttonText}</span>
              </motion.button>
            </motion.div>
          ) : (
            <motion.div
              key="final-revealed"
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 1.0, ease: 'easeOut' }}
              className="relative glass-dark rounded-[2.5rem] p-8 sm:p-14 shadow-[0_0_80px_rgba(244,63,125,0.38)]"
            >
              {/* Heart Explosion */}
              <div className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden">
                {Array.from({ length: 18 }).map((_, i) => {
                  const angle = (i / 18) * Math.PI * 2;
                  return (
                    <motion.div
                      key={i}
                      initial={{ x: 0, y: 0, scale: 0, opacity: 1 }}
                      animate={{
                        x: Math.cos(angle) * 240,
                        y: Math.sin(angle) * 200,
                        scale: [0.3, 1.3, 0.8],
                        opacity: [1, 0.9, 0],
                      }}
                      transition={{ duration: 1.6, ease: 'easeOut' }}
                      className="absolute text-blush-300"
                    >
                      <Heart className="w-6 h-6 fill-current" />
                    </motion.div>
                  );
                })}
              </div>

              <motion.div
                animate={{ scale: [1, 1.12, 1] }}
                transition={{ duration: 2.2, repeat: Infinity }}
                className="w-16 h-16 mx-auto mb-6 rounded-full bg-gradient-to-br from-blush-400 to-rose-600 flex items-center justify-center shadow-glow"
              >
                <Heart className="w-8 h-8 text-white fill-white" />
              </motion.div>

              <div className="whitespace-pre-line font-display text-xl sm:text-3xl text-pink-50 leading-relaxed mb-10">
                {birthdayConfig.finalMessage.content}
              </div>

              {/* Forever Keepsake Duo */}
              {birthdayConfig.featuredMedia?.finaleVideo && (
                <motion.div
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5, duration: 0.8 }}
                  className="grid grid-cols-2 gap-4 max-w-md mx-auto pt-4"
                >
                  <div className="rounded-2xl overflow-hidden border border-pink-300/40 shadow-glow aspect-[3/4] bg-rose-950/60">
                    <video
                      src={birthdayConfig.featuredMedia.finaleVideo}
                      autoPlay
                      muted
                      loop
                      playsInline
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="rounded-2xl overflow-hidden border border-pink-300/40 shadow-glow aspect-[3/4] bg-rose-950/60">
                    <img
                      src={birthdayConfig.featuredMedia.finalePhoto}
                      alt="Forever with Rasgulla"
                      className="w-full h-full object-cover"
                    />
                  </div>
                </motion.div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
