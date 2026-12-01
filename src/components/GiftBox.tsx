import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import confetti from 'canvas-confetti';
import { playGiftOpenSound } from '../utils/soundEffects';

interface GiftBoxProps {
  herName: string;
  onOpened: () => void;
}

export function GiftBox({ herName, onOpened }: GiftBoxProps) {
  const [isOpening, setIsOpening] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const handleOpen = () => {
    if (isOpening) return;
    setIsOpening(true);
    playGiftOpenSound();

    confetti({
      particleCount: 45,
      spread: 70,
      origin: { y: 0.54 },
      colors: ['#fb7185', '#f472b6', '#fbcfe8', '#fde68a', '#ffffff'],
    });

    timerRef.current = window.setTimeout(() => {
      onOpened();
    }, 1350);
  };

  return (
    <section
      aria-label="Special delivery gift parcel"
      className="relative z-10 mx-auto flex min-h-[calc(100dvh-4rem)] w-full max-w-2xl flex-col items-center justify-center px-4 pt-16 pb-12 text-center"
    >
      <motion.header
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="mb-6 max-w-lg"
      >
        <p className="text-xs font-bold tracking-[0.22em] text-rose-700 uppercase">
          Ding Dong · Special Delivery
        </p>
        <h1 className="mt-2 font-serif text-3xl font-semibold tracking-tight text-[#4A1D2F] sm:text-5xl text-balance">
          A Parcel for{' '}
          <span className="italic text-rose-600">{herName}</span>
        </h1>
        <p className="mt-2 text-sm text-rose-900/75 sm:text-base">
          Someone left something very special at your door.
        </p>
      </motion.header>

      {/* Interactive Cardboard Parcel */}
      <motion.div
        initial={{ opacity: 0, scale: 0.92, y: 18 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="relative mx-auto w-full max-w-[320px] sm:max-w-[360px]"
      >
        {/* Emerging hearts & sparkles when opened */}
        <AnimatePresence>
          {isOpening && (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 -top-12 z-30 flex justify-center"
            >
              {[
                { x: -55, y: -95, delay: 0.05, symbol: '❤️' },
                { x: -18, y: -120, delay: 0.12, symbol: '✨' },
                { x: 24, y: -110, delay: 0.08, symbol: '💐' },
                { x: 60, y: -90, delay: 0.18, symbol: '💖' },
              ].map((p, i) => (
                <motion.span
                  key={i}
                  initial={{ opacity: 0, y: 35, x: 0, scale: 0.5 }}
                  animate={{ opacity: [0, 1, 0], y: p.y, x: p.x, scale: 1.25 }}
                  transition={{ duration: 1.1, delay: p.delay, ease: 'easeOut' }}
                  className="absolute text-2xl"
                >
                  {p.symbol}
                </motion.span>
              ))}
            </div>
          )}
        </AnimatePresence>

        {/* Parcel Box SVG + Overlay Note & Pull Button */}
        <div className="relative select-none">
          <svg
            viewBox="0 0 360 320"
            className="w-full h-auto drop-shadow-[0_18px_32px_rgba(120,53,15,0.16)]"
            role="img"
            aria-label={`Cardboard gift parcel addressed to ${herName} tied with a pink ribbon`}
          >
            {/* Box Base */}
            <rect
              x="36"
              y="92"
              width="288"
              height="208"
              rx="14"
              fill="#d9b282"
              stroke="#b48a57"
              strokeWidth="3"
            />
            {/* Box inner top shadow */}
            <rect x="38" y="96" width="284" height="16" fill="#a67c4b" opacity="0.45" />

            {/* Subtle heart stamp top right */}
            <path
              d="M276 128 C268 122 267 115 272 113 C275 112 276 115 276 115 C276 115 277 112 280 113 C285 115 284 122 276 128 Z"
              fill="none"
              stroke="#8c6239"
              strokeWidth="2"
              opacity="0.7"
            />

            {/* FRAGILE · FLOWERS Stamp */}
            <text
              x="160"
              y="272"
              textAnchor="middle"
              fontFamily="Plus Jakarta Sans, sans-serif"
              fontWeight="700"
              fontSize="12"
              letterSpacing="1.5"
              fill="#8c6239"
              opacity="0.65"
            >
              FRAGILE · FLOWERS
            </text>

            {/* Horizontal Pink Ribbon */}
            <motion.rect
              x="36"
              y="196"
              width="288"
              height="28"
              fill="#d83a69"
              animate={isOpening ? { opacity: 0, scaleX: 1.08 } : { opacity: 1 }}
              transition={{ duration: 0.45 }}
            />

            {/* Vertical Pink Ribbon */}
            <motion.rect
              x="166"
              y="92"
              width="28"
              height="208"
              fill="#e14776"
              animate={isOpening ? { opacity: 0, y: 24 } : { opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
            />

            {/* Animated Parcel Lid */}
            <motion.g
              animate={
                isOpening
                  ? { y: -42, rotate: -6, opacity: 0 }
                  : { y: 0, rotate: 0, opacity: 1 }
              }
              transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
              style={{ transformOrigin: '40px 80px' }}
            >
              <rect
                x="22"
                y="64"
                width="316"
                height="36"
                rx="10"
                fill="#e4c295"
                stroke="#b48a57"
                strokeWidth="3"
              />
              {/* Ribbon band across lid */}
              <rect x="166" y="64" width="28" height="36" fill="#e14776" />
              {/* Bow on Top of Lid */}
              <path
                d="M174 64 C146 40 120 48 128 66 C134 78 164 72 174 64 Z"
                fill="#d83a69"
                stroke="#9f1239"
                strokeWidth="2"
              />
              <path
                d="M186 64 C214 40 240 48 232 66 C226 78 196 72 186 64 Z"
                fill="#d83a69"
                stroke="#9f1239"
                strokeWidth="2"
              />
              <circle
                cx="180"
                cy="64"
                r="9"
                fill="#be2655"
                stroke="#9f1239"
                strokeWidth="2"
              />
            </motion.g>

            {/* Cute Teddy Bear in Little Box Sticker (bottom right) */}
            <g transform="translate(262, 212)">
              <rect
                x="0"
                y="0"
                width="82"
                height="82"
                rx="18"
                fill="#ffffff"
                stroke="#f3e8ee"
                strokeWidth="2"
              />
              {/* Mini cardboard box */}
              <polygon points="16,52 46,42 66,54 36,66" fill="#e6c79c" stroke="#9a6e42" strokeWidth="1.5" />
              <polygon points="16,52 36,66 36,75 16,62" fill="#d4ab78" stroke="#9a6e42" strokeWidth="1.5" />
              <polygon points="36,66 66,54 66,64 36,75" fill="#c39562" stroke="#9a6e42" strokeWidth="1.5" />
              {/* Cute brown bear */}
              <circle cx="32" cy="27" r="6" fill="#a67352" />
              <circle cx="52" cy="27" r="6" fill="#a67352" />
              <ellipse cx="42" cy="37" rx="15" ry="13" fill="#b8825e" />
              <ellipse cx="42" cy="40" rx="6" ry="4.5" fill="#f5e1d3" />
              <circle cx="36" cy="36" r="1.8" fill="#3b1d28" />
              <circle cx="48" cy="36" r="1.8" fill="#3b1d28" />
              <circle cx="42" cy="39" r="1.8" fill="#3b1d28" />
            </g>
          </svg>

          {/* Vertical Pull Cord from Bow to PULL badge */}
          <motion.div
            aria-hidden="true"
            animate={isOpening ? { opacity: 0, y: 12 } : { opacity: 1, y: 0 }}
            className="pointer-events-none absolute left-[60%] top-[21%] -translate-x-1/2 h-[32%] w-2 rounded-full bg-gradient-to-b from-rose-500 to-rose-600 shadow-xs"
          />

          {/* Tilted Personalised Note Card */}
          <div
            className="pointer-events-none absolute left-[5%] top-[43%] w-[45%] -rotate-6 rounded-md bg-[#fffdf8] p-2.5 text-left shadow-md shadow-amber-950/15 border border-amber-200/70 sm:p-3.5"
          >
            <p className="text-[10px] font-extrabold tracking-wider text-rose-600 uppercase">
              TO: {herName}
            </p>
            <p className="mt-1 font-serif text-xs italic leading-snug text-[#4A1D2F] sm:text-sm">
              Special delivery for the prettiest girl in the world. ❤️
            </p>
          </div>

          {/* Center Interactive "PULL" Button */}
          <motion.button
            type="button"
            onClick={handleOpen}
            disabled={isOpening}
            whileHover={{ scale: 1.07 }}
            whileTap={{ scale: 0.94 }}
            aria-label="Pull ribbon and open birthday parcel"
            className="absolute left-[60%] top-[53%] -translate-x-1/2 -translate-y-1/2 flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-b from-rose-400 to-rose-600 text-xs font-extrabold tracking-wider text-white shadow-lg shadow-rose-900/25 ring-4 ring-white/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-600 sm:h-16 sm:w-16"
          >
            {isOpening ? 'OPEN!' : 'PULL'}
          </motion.button>
        </div>

        {/* Accessible Box Tap Button Below */}
        <div className="mt-4 flex justify-center">
          <button
            type="button"
            onClick={handleOpen}
            disabled={isOpening}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-white/95 px-5 py-2.5 text-sm font-semibold text-[#4A1D2F] shadow-sm border border-rose-200/80 transition-colors hover:bg-rose-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-500"
          >
            <span aria-hidden="true">👆</span>
            <span>Tap the box to open your surprise</span>
          </button>
        </div>
      </motion.div>
    </section>
  );
}
