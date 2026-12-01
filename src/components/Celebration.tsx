import { useEffect } from 'react';
import confetti from 'canvas-confetti';
import { motion, useReducedMotion } from 'motion/react';

interface CelebrationProps {
  mainHeading: string;
  subtitle: string;
  onContinue: () => void;
}

export function Celebration({
  mainHeading,
  subtitle,
  onContinue,
}: CelebrationProps) {
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion) return;

    const colors = ['#f43f5e', '#fb7185', '#fbcfe8', '#fde047', '#ffffff'];
    confetti({
      particleCount: 70,
      spread: 75,
      origin: { y: 0.55 },
      colors,
    });

    const t1 = window.setTimeout(() => {
      confetti({
        particleCount: 40,
        angle: 60,
        spread: 55,
        origin: { x: 0.1, y: 0.6 },
        colors,
      });
      confetti({
        particleCount: 40,
        angle: 120,
        spread: 55,
        origin: { x: 0.9, y: 0.6 },
        colors,
      });
    }, 320);

    return () => window.clearTimeout(t1);
  }, [prefersReducedMotion]);

  return (
    <div className="flex flex-col items-center text-center">
      <motion.h1
        initial={{ opacity: 0, y: 12, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="font-serif text-2xl font-bold tracking-tight text-rose-700 sm:text-4xl max-w-xl text-balance"
      >
        {mainHeading}
      </motion.h1>

      <motion.p
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, delay: 0.15 }}
        className="mt-2 max-w-md text-sm text-rose-900/80 sm:text-base"
      >
        {subtitle}
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, delay: 0.35 }}
        className="mt-4 flex flex-col items-center gap-2.5"
      >
        <p className="text-xs font-semibold tracking-wider text-rose-600 uppercase">
          Your Surprise Isn&apos;t Over Yet...
        </p>
        <motion.button
          type="button"
          onClick={onContinue}
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-gradient-to-r from-rose-500 to-pink-600 px-7 py-3 text-sm font-bold text-white shadow-lg shadow-rose-500/25 transition-shadow hover:shadow-rose-500/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-600"
        >
          <span>Open Your Birthday Surprise</span>
          <span aria-hidden="true">🎁</span>
        </motion.button>
      </motion.div>
    </div>
  );
}
