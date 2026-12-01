import { motion, useReducedMotion } from 'motion/react';
import type { StageId } from '../utils/birthdayState';

interface FloatingDecorationsProps {
  stage: StageId;
}

const PETALS = [
  { id: 1, left: '8%', delay: 0, duration: 11, size: 12, rotate: 24 },
  { id: 2, left: '22%', delay: 2.2, duration: 13, size: 10, rotate: -18 },
  { id: 3, left: '41%', delay: 4.5, duration: 10.5, size: 11, rotate: 40 },
  { id: 4, left: '66%', delay: 1.1, duration: 12.5, size: 13, rotate: -32 },
  { id: 5, left: '82%', delay: 3.4, duration: 11.8, size: 10, rotate: 16 },
  { id: 6, left: '92%', delay: 5.5, duration: 14, size: 12, rotate: -26 },
];

const SPARKLES = [
  { id: 's1', top: '18%', left: '14%', delay: 0.4 },
  { id: 's2', top: '28%', left: '86%', delay: 1.2 },
  { id: 's3', top: '68%', left: '11%', delay: 2.0 },
  { id: 's4', top: '74%', left: '88%', delay: 0.8 },
  { id: 's5', top: '44%', left: '7%', delay: 1.7 },
  { id: 's6', top: '52%', left: '93%', delay: 2.5 },
];

export function FloatingDecorations({ stage }: FloatingDecorationsProps) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return null;
  }

  const showPetals = stage !== 'cake';

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 overflow-hidden z-0"
    >
      {/* Soft pastel radial ambient glows */}
      <div className="absolute -top-24 -left-24 h-72 w-72 rounded-full bg-rose-200/30 blur-3xl" />
      <div className="absolute -bottom-28 -right-20 h-80 w-80 rounded-full bg-pink-200/35 blur-3xl" />

      {/* Gentle twinkling stars / sparkles */}
      {SPARKLES.map((sparkle) => (
        <motion.svg
          key={sparkle.id}
          viewBox="0 0 24 24"
          className="absolute h-4 w-4 text-amber-300/80"
          style={{ top: sparkle.top, left: sparkle.left }}
          animate={{
            scale: [0.7, 1.15, 0.7],
            opacity: [0.3, 0.85, 0.3],
          }}
          transition={{
            duration: 3.2,
            repeat: Infinity,
            delay: sparkle.delay,
            ease: 'easeInOut',
          }}
        >
          <path
            fill="currentColor"
            d="M12 2L14.2 9.8L22 12L14.2 14.2L12 22L9.8 14.2L2 12L9.8 9.8Z"
          />
        </motion.svg>
      ))}

      {/* Subtle floating hearts */}
      <motion.svg
        viewBox="0 0 24 24"
        className="absolute top-[22%] left-[9%] h-4 w-4 text-rose-300/75"
        animate={{ y: [0, -14, 0], opacity: [0.45, 0.85, 0.45] }}
        transition={{ duration: 4.8, repeat: Infinity, ease: 'easeInOut' }}
      >
        <path
          fill="currentColor"
          d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"
        />
      </motion.svg>

      <motion.svg
        viewBox="0 0 24 24"
        className="absolute top-[33%] right-[10%] h-3.5 w-3.5 text-pink-400/65"
        animate={{ y: [0, -12, 0], opacity: [0.35, 0.75, 0.35] }}
        transition={{ duration: 5.6, repeat: Infinity, delay: 1.5, ease: 'easeInOut' }}
      >
        <path
          fill="currentColor"
          d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"
        />
      </motion.svg>

      {/* Drifting rose petals in floral & delivery stages */}
      {showPetals &&
        PETALS.map((petal) => (
          <motion.div
            key={petal.id}
            className="absolute -top-6 rounded-full bg-gradient-to-br from-rose-200 to-rose-400/80 shadow-xs"
            style={{
              left: petal.left,
              width: petal.size,
              height: petal.size * 1.35,
              borderRadius: '65% 35% 70% 30% / 55% 45% 55% 45%',
            }}
            animate={{
              y: ['0vh', '108vh'],
              x: [0, 22, -18, 12],
              rotate: [petal.rotate, petal.rotate + 190],
              opacity: [0, 0.75, 0.75, 0],
            }}
            transition={{
              duration: petal.duration,
              repeat: Infinity,
              delay: petal.delay,
              ease: 'linear',
            }}
          />
        ))}
    </div>
  );
}
