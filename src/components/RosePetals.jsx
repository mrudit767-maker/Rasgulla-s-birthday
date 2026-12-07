import React, { useMemo } from 'react';
import { motion } from 'framer-motion';

const PETAL_COLORS = [
  'rgba(255, 158, 195, 0.75)',
  'rgba(244, 63, 125, 0.55)',
  'rgba(255, 228, 238, 0.85)',
  'rgba(233, 213, 255, 0.7)',
  'rgba(251, 113, 133, 0.65)',
];

export default function RosePetals({ count = 16, active = true }) {
  const petals = useMemo(() => {
    return Array.from({ length: count }, (_, i) => ({
      id: i,
      left: `${(i * 23 + 4) % 98}%`,
      size: 14 + ((i * 7) % 16),
      duration: 9 + ((i * 5) % 8),
      delay: ((i * 11) % 70) / 10,
      driftX: (i % 2 === 0 ? 1 : -1) * (40 + ((i * 9) % 55)),
      color: PETAL_COLORS[i % PETAL_COLORS.length],
    }));
  }, [count]);

  if (!active) return null;

  return (
    <div
      className="pointer-events-none fixed inset-0 overflow-hidden z-10"
      aria-hidden="true"
    >
      {petals.map((p) => (
        <motion.div
          key={p.id}
          initial={{ y: '-10vh', x: 0, rotate: 0, opacity: 0 }}
          animate={{
            y: '112vh',
            x: [0, p.driftX, p.driftX * 0.4, p.driftX * 1.1],
            rotate: [0, 120, 240, 360],
            rotateX: [0, 60, 140, 220],
            opacity: [0, 0.85, 0.85, 0],
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: 'linear',
          }}
          style={{
            position: 'absolute',
            left: p.left,
          }}
        >
          <svg width={p.size} height={p.size * 1.25} viewBox="0 0 24 30" fill="none">
            <path
              d="M12 1C18 6 22 13 19.5 21C17.5 27 12 29 12 29C12 29 6.5 27 4.5 21C2 13 6 6 12 1Z"
              fill={p.color}
            />
          </svg>
        </motion.div>
      ))}
    </div>
  );
}
