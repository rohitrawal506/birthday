import { useCallback, useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import confetti from 'canvas-confetti';
import { advanceWaterProgress, isWateringComplete } from '../utils/birthdayState';
import { playCelebrationSound, playWaterDropletSound } from '../utils/soundEffects';
import { FlowerBouquet } from './FlowerBouquet';

interface WateringInteractionProps {
  onComplete: () => void;
}

const DROPLETS = [
  { id: 1, x: -16, delay: 0 },
  { id: 2, x: -28, delay: 0.18 },
  { id: 3, x: -8, delay: 0.34 },
  { id: 4, x: -22, delay: 0.5 },
];

export function WateringInteraction({ onComplete }: WateringInteractionProps) {
  const [progress, setProgress] = useState(0);
  const [isWatering, setIsWatering] = useState(false);
  const [completed, setCompleted] = useState(false);

  const rafRef = useRef<number | null>(null);
  const lastTimeRef = useRef<number | null>(null);
  const lastSoundRef = useRef<number>(0);
  const autoAdvanceRef = useRef<number | null>(null);
  const completedRef = useRef(false);

  const stopWatering = useCallback(() => {
    setIsWatering(false);
    lastTimeRef.current = null;
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
  }, []);

  const triggerComplete = useCallback(() => {
    if (completedRef.current) return;
    completedRef.current = true;
    stopWatering();
    setCompleted(true);
    playCelebrationSound();

    confetti({
      particleCount: 55,
      spread: 65,
      origin: { y: 0.52 },
      colors: ['#f472b6', '#fb7185', '#fbcfe8', '#7dd3fc', '#fde68a'],
    });

    autoAdvanceRef.current = window.setTimeout(() => {
      onComplete();
    }, 2800);
  }, [onComplete, stopWatering]);

  useEffect(() => {
    if (!isWatering || completedRef.current) return;

    const tick = (now: number) => {
      if (lastTimeRef.current === null) {
        lastTimeRef.current = now;
      }
      const delta = now - lastTimeRef.current;
      lastTimeRef.current = now;

      if (now - lastSoundRef.current > 210) {
        lastSoundRef.current = now;
        playWaterDropletSound();
      }

      setProgress((prev) => {
        const next = advanceWaterProgress(prev, delta, 2400);
        if (isWateringComplete(next)) {
          window.setTimeout(() => triggerComplete(), 0);
        }
        return next;
      });

      if (!completedRef.current) {
        rafRef.current = requestAnimationFrame(tick);
      }
    };

    rafRef.current = requestAnimationFrame(tick);
    return () => {
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
    };
  }, [isWatering, triggerComplete]);

  useEffect(() => {
    return () => {
      stopWatering();
      if (autoAdvanceRef.current !== null) {
        window.clearTimeout(autoAdvanceRef.current);
      }
    };
  }, [stopWatering]);

  const startWatering = () => {
    if (completedRef.current) return;
    setIsWatering(true);
  };

  const handleContinueNow = () => {
    if (autoAdvanceRef.current !== null) {
      window.clearTimeout(autoAdvanceRef.current);
      autoAdvanceRef.current = null;
    }
    onComplete();
  };

  const percent = Math.round(progress * 100);

  return (
    <section
      aria-label="Interactive flower bouquet watering"
      className="relative z-10 mx-auto flex min-h-[calc(100dvh-4rem)] w-full max-w-2xl flex-col items-center justify-center px-4 pt-16 pb-12 text-center"
    >
      <motion.header
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="mb-2 max-w-lg"
      >
        <p className="text-xs font-bold tracking-[0.22em] text-rose-700 uppercase">
          A Little Care
        </p>
        <h1 className="mt-1.5 font-serif text-3xl font-semibold tracking-tight text-[#4A1D2F] sm:text-5xl text-balance">
          Give Them <span className="italic text-rose-600">Some Water</span>
        </h1>
        <p className="mt-1.5 text-sm text-rose-900/75 sm:text-base">
          Every beautiful flower deserves a little love. Just like you.
        </p>
      </motion.header>

      {/* Bouquet + Floating Interactive Watering Can */}
      <div className="relative w-full max-w-[360px] sm:max-w-[400px]">
        <FlowerBouquet bloomProgress={progress} />

        {/* Cute Pink Watering Can with White Heart */}
        <motion.button
          type="button"
          onPointerDown={startWatering}
          onPointerUp={stopWatering}
          onPointerLeave={stopWatering}
          onPointerCancel={stopWatering}
          onKeyDown={(e) => {
            if (e.key === ' ' || e.key === 'Enter') {
              e.preventDefault();
              startWatering();
            }
          }}
          onKeyUp={(e) => {
            if (e.key === ' ' || e.key === 'Enter') {
              stopWatering();
            }
          }}
          disabled={completed}
          aria-label="Hold watering can to water the bouquet"
          animate={
            isWatering
              ? { rotate: -34, x: -34, y: 12, scale: 1.05 }
              : { rotate: 0, x: 0, y: [0, -6, 0], scale: 1 }
          }
          transition={
            isWatering
              ? { duration: 0.25 }
              : { y: { duration: 2.8, repeat: Infinity, ease: 'easeInOut' } }
          }
          className="absolute right-1 top-3 z-20 flex h-20 w-24 cursor-pointer items-center justify-center rounded-2xl bg-transparent focus-visible:outline-2 focus-visible:outline-rose-500 disabled:cursor-default"
        >
          <svg viewBox="0 0 110 85" className="h-20 w-24 drop-shadow-md">
            {/* Spout pointing down-left toward flowers */}
            <path
              d="M36 46 L10 34 L14 27 L42 36 Z"
              fill="#d83a69"
              stroke="#9f1239"
              strokeWidth="2"
              strokeLinejoin="round"
            />
            <ellipse cx="10" cy="31" rx="3.5" ry="6" fill="#be2655" />
            {/* Handle */}
            <path
              d="M72 34 C88 22 98 42 82 56"
              fill="none"
              stroke="#e14776"
              strokeWidth="6"
              strokeLinecap="round"
            />
            {/* Can Body */}
            <rect
              x="36"
              y="30"
              width="42"
              height="36"
              rx="10"
              fill="#e14776"
              stroke="#9f1239"
              strokeWidth="2"
            />
            {/* Top rim */}
            <ellipse cx="57" cy="30" rx="18" ry="5" fill="#fb7185" stroke="#9f1239" strokeWidth="1.5" />
            {/* Cute white heart on can */}
            <path
              d="M57 55 C49 49 48 42 53 40 C56 39 57 42 57 42 C57 42 58 39 61 40 C66 42 65 49 57 55 Z"
              fill="#ffffff"
            />
          </svg>

          {/* Animated Falling Water Droplets while holding */}
          <AnimatePresence>
            {isWatering && (
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -left-5 top-8 h-28 w-16"
              >
                {DROPLETS.map((d) => (
                  <motion.span
                    key={d.id}
                    initial={{ opacity: 0, y: 0, x: 0 }}
                    animate={{
                      opacity: [0, 1, 0],
                      y: [0, 72],
                      x: [0, d.x],
                    }}
                    transition={{
                      duration: 0.65,
                      repeat: Infinity,
                      delay: d.delay,
                      ease: 'easeIn',
                    }}
                    className="absolute right-2 top-0 text-sm text-sky-400"
                  >
                    💧
                  </motion.span>
                ))}
              </div>
            )}
          </AnimatePresence>
        </motion.button>
      </div>

      {/* Bottom Watering Controls & Progress Bar */}
      <div className="mt-2 w-full max-w-md px-2">
        {!completed ? (
          <div className="flex flex-col items-center gap-3 sm:flex-row sm:justify-between">
            <div className="w-full sm:flex-1">
              <div
                role="progressbar"
                aria-valuenow={percent}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-label="Bouquet watering progress"
                className="h-3 w-full overflow-hidden rounded-full bg-white/80 shadow-inner border border-rose-200/70"
              >
                <div
                  className="h-full rounded-full bg-gradient-to-r from-sky-300 via-pink-400 to-rose-500 transition-[width] duration-75"
                  style={{ width: `${percent}%` }}
                />
              </div>
              <p className="mt-1.5 text-xs font-medium text-rose-800/75 tabular-nums">
                {percent > 0 ? `Blooming... ${percent}%` : 'Hold the button or watering can'}
              </p>
            </div>

            <motion.button
              type="button"
              onPointerDown={startWatering}
              onPointerUp={stopWatering}
              onPointerLeave={stopWatering}
              onPointerCancel={stopWatering}
              onKeyDown={(e) => {
                if (e.key === ' ' || e.key === 'Enter') {
                  e.preventDefault();
                  startWatering();
                }
              }}
              onKeyUp={(e) => {
                if (e.key === ' ' || e.key === 'Enter') {
                  stopWatering();
                }
              }}
              whileTap={{ scale: 0.96 }}
              className={`inline-flex min-h-[48px] shrink-0 select-none items-center gap-2 rounded-full px-6 py-3 text-sm font-bold shadow-md transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-600 ${
                isWatering
                  ? 'bg-gradient-to-r from-sky-500 to-rose-500 text-white shadow-rose-500/30'
                  : 'bg-white/95 text-[#4A1D2F] border border-rose-200 hover:bg-rose-50'
              }`}
            >
              <span aria-hidden="true">💧</span>
              <span>Hold to Water</span>
            </motion.button>
          </div>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col items-center gap-3"
          >
            <p className="font-serif text-base italic font-medium text-rose-800 sm:text-lg">
              Just like these flowers, you make my world more beautiful every day. ❤️
            </p>
            <button
              type="button"
              onClick={handleContinueNow}
              className="inline-flex min-h-[46px] items-center gap-2 rounded-full bg-gradient-to-r from-rose-500 to-pink-600 px-6 py-2.5 text-sm font-bold text-white shadow-md shadow-rose-500/25 hover:opacity-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-600"
            >
              <span>Look Closer at the Flowers</span>
              <span aria-hidden="true">→</span>
            </button>
          </motion.div>
        )}
      </div>
    </section>
  );
}
