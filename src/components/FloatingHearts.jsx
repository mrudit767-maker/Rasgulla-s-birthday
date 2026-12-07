import React, { useMemo } from 'react';
import { motion } from 'framer-motion';

const HEART_COLORS = ['#ff669f', '#f43f7d', '#fda4af', '#d8b4fe', '#fb7185'];

export default function FloatingHearts({ count = 18, intense = false, className = '' }) {
  const hearts = useMemo(() => {
    const total = intense ? count * 2 : count;
    return Array.from({ length: total }, (_, i) => ({
      id: i,
      left: `${(i * 19 + 7) % 96 + 2}%`,
      size: 14 + ((i * 11) % (intense ? 26 : 18)),
      duration: (intense ? 5 : 8) + ((i * 7) % 7),
      delay: ((i * 13) % 60) / 10,
      sway: ((i % 2 === 0 ? 1 : -1) * (15 + (i * 5) % 25)),
      color: HEART_COLORS[i % HEART_COLORS.length],
      opacity: intense ? 0.72 : 0.35 + ((i % 4) * 0.1),
    }));
  }, [count, intense]);

  return (
    <div
      className={`pointer-events-none fixed inset-0 overflow-hidden z-10 ${className}`}
      aria-hidden="true"
    >
      {hearts.map((h) => (
        <motion.div
          key={h.id}
          initial={{ y: '108vh', x: 0, opacity: 0, scale: 0.7 }}
          animate={{
            y: '-12vh',
            x: [0, h.sway, -h.sway * 0.6, h.sway * 0.4, 0],
            opacity: [0, h.opacity, h.opacity, 0],
            scale: [0.7, 1.05, 0.95, 1.1],
            rotate: [0, 12, -10, 8, 0],
          }}
          transition={{
            duration: h.duration,
            delay: h.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          style={{
            position: 'absolute',
            left: h.left,
            filter: `drop-shadow(0 0 10px ${h.color}88)`,
          }}
        >
          <svg
            width={h.size}
            height={h.size}
            viewBox="0 0 24 24"
            fill={h.color}
          >
            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
          </svg>
        </motion.div>
      ))}
    </div>
  );
}
