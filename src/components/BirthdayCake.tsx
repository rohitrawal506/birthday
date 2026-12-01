import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  areAllCandlesLit,
  countLitCandles,
  createInitialCandles,
  extinguishAllCandles,
  lightAllCandles,
  lightCandle,
  TOTAL_CANDLES,
} from '../utils/birthdayState';
import {
  playBlowCandlesSound,
  playCelebrationSound,
  playCandleLightSound,
} from '../utils/soundEffects';
import { CandleBlowing } from './CandleBlowing';
import { Celebration } from './Celebration';

interface BirthdayCakeProps {
  herName: string;
  age: number | null;
  mainHeading: string;
  celebrationSubtitle: string;
  onFirstInteraction: () => void;
  onProceedToParcel: () => void;
}

const CANDLE_STYLES = [
  { x: 86, y: 120, stripe: '#ec4899', height: 52 },
  { x: 136, y: 112, stripe: '#f59e0b', height: 54 },
  { x: 200, y: 92, stripe: '#f43f5e', height: 58 },
  { x: 264, y: 112, stripe: '#8b5cf6', height: 54 },
  { x: 314, y: 120, stripe: '#ec4899', height: 52 },
];

const SPRINKLES = [
  { x: 142, y: 158, color: '#fde047', rot: 25 },
  { x: 162, y: 152, color: '#60a5fa', rot: -35 },
  { x: 178, y: 165, color: '#4ade80', rot: 12 },
  { x: 196, y: 154, color: '#ffffff', rot: -18 },
  { x: 215, y: 164, color: '#fb923c', rot: 45 },
  { x: 234, y: 151, color: '#fde047', rot: -28 },
  { x: 252, y: 162, color: '#a78bfa', rot: 20 },
  { x: 268, y: 154, color: '#ffffff', rot: -40 },
  { x: 128, y: 166, color: '#38bdf8', rot: 30 },
  { x: 282, y: 166, color: '#4ade80', rot: -15 },
];

export function BirthdayCake({
  herName,
  age,
  mainHeading,
  celebrationSubtitle,
  onFirstInteraction,
  onProceedToParcel,
}: BirthdayCakeProps) {
  const [litCandles, setLitCandles] = useState<boolean[]>(() =>
    createInitialCandles(TOTAL_CANDLES)
  );
  const [phase, setPhase] = useState<'lighting' | 'wish' | 'celebrating'>(
    'lighting'
  );
  const [showSmoke, setShowSmoke] = useState(false);
  const smokeTimeoutRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (smokeTimeoutRef.current !== null) {
        window.clearTimeout(smokeTimeoutRef.current);
      }
    };
  }, []);

  const litCount = countLitCandles(litCandles);
  const allLit = areAllCandlesLit(litCandles);

  const handleLightSingle = (index: number) => {
    onFirstInteraction();
    if (phase !== 'lighting' || litCandles[index]) return;
    playCandleLightSound(index);
    const next = lightCandle(litCandles, index);
    setLitCandles(next);
    if (areAllCandlesLit(next)) {
      window.setTimeout(() => setPhase('wish'), 420);
    }
  };

  const handleLightAll = () => {
    onFirstInteraction();
    if (phase !== 'lighting') return;
    CANDLE_STYLES.forEach((_, idx) => {
      if (!litCandles[idx]) {
        window.setTimeout(() => playCandleLightSound(idx), idx * 75);
      }
    });
    setLitCandles(lightAllCandles(TOTAL_CANDLES));
    window.setTimeout(() => setPhase('wish'), 450);
  };

  const handleBlowOut = () => {
    onFirstInteraction();
    if (phase !== 'wish') return;
    playBlowCandlesSound();
    setLitCandles(extinguishAllCandles(TOTAL_CANDLES));
    setShowSmoke(true);
    setPhase('celebrating');
    window.setTimeout(() => playCelebrationSound(), 180);

    if (smokeTimeoutRef.current !== null) {
      window.clearTimeout(smokeTimeoutRef.current);
    }
    smokeTimeoutRef.current = window.setTimeout(() => {
      setShowSmoke(false);
    }, 1800);
  };

  return (
    <section
      aria-label="Birthday cake and candle surprise"
      className="relative z-10 mx-auto flex min-h-[calc(100dvh-4rem)] w-full max-w-2xl flex-col items-center justify-center px-4 pt-16 pb-10 text-center"
    >
      {/* Top Heading */}
      <AnimatePresence mode="wait">
        {phase !== 'celebrating' ? (
          <motion.header
            key="cake-header"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.35 }}
            className="mb-4 max-w-lg"
          >
            <p className="text-xs font-bold tracking-[0.22em] text-rose-600 uppercase">
              Happy Birthday, {herName}
            </p>
            <h1 className="mt-1.5 font-serif text-3xl font-bold tracking-tight text-[#4A1D2F] sm:text-5xl text-balance">
              {allLit ? 'Make a Wish' : 'Light Your Candles'}
            </h1>
            <p className="mt-2 text-sm text-rose-900/75 sm:text-base">
              Make a wish, my love. Today is all about you! ❤️
            </p>
            {phase === 'lighting' && (
              <p
                className="mt-2.5 text-sm font-medium text-rose-800/90 tabular-nums"
                aria-live="polite"
              >
                Tap each candle to light it ({litCount} of {TOTAL_CANDLES}) 🕯️
              </p>
            )}
          </motion.header>
        ) : (
          <motion.div
            key="celebration-header"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.45 }}
            className="mb-2"
          >
            <Celebration
              mainHeading={mainHeading}
              subtitle={celebrationSubtitle}
              onContinue={onProceedToParcel}
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Cake Illustration + Interactive Candle Hitboxes */}
      <motion.div
        initial={{ opacity: 0, scale: 0.94 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="relative mx-auto w-full max-w-[350px] sm:max-w-[400px]"
      >
        <svg
          viewBox="0 0 400 325"
          className="w-full h-auto drop-shadow-[0_16px_30px_rgba(190,24,93,0.12)]"
          role="img"
          aria-label={`Pink and cream birthday cake with ${herName} written on the front and ${litCount} of ${TOTAL_CANDLES} candles lit`}
        >
          <defs>
            <linearGradient id="cakeBody" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#fbcfe8" />
              <stop offset="22%" stopColor="#fff1f5" />
              <stop offset="48%" stopColor="#f9a8d4" />
              <stop offset="100%" stopColor="#f472b6" />
            </linearGradient>
            <linearGradient id="icingTop" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#fb508e" />
              <stop offset="100%" stopColor="#e12d6c" />
            </linearGradient>
            <radialGradient id="flameGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#fef08a" stopOpacity="0.85" />
              <stop offset="55%" stopColor="#fb923c" stopOpacity="0.28" />
              <stop offset="100%" stopColor="#fb923c" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="flameGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#fffbeb" />
              <stop offset="45%" stopColor="#fde047" />
              <stop offset="100%" stopColor="#f97316" />
            </linearGradient>
          </defs>

          {/* White Cake Plate */}
          <ellipse cx="200" cy="276" rx="164" ry="26" fill="#f5d0de" />
          <ellipse
            cx="200"
            cy="271"
            rx="162"
            ry="24"
            fill="#ffffff"
            stroke="#fce7f3"
            strokeWidth="2"
          />

          {/* Cake Sponge Cylinder */}
          <path
            d="M84 168 L84 256 C84 274 316 274 316 256 L316 168 Z"
            fill="url(#cakeBody)"
          />

          {/* Cream Horizontal Ribbon Band */}
          <path
            d="M84 218 C142 232 258 232 316 218 L316 227 C258 241 142 241 84 227 Z"
            fill="#fef3c7"
            opacity="0.9"
          />

          {/* Personalized Name on Cake Front */}
          <text
            x="200"
            y="249"
            textAnchor="middle"
            fontFamily="Playfair Display, Georgia, serif"
            fontStyle="italic"
            fontWeight="600"
            fontSize="24"
            fill="#9f1239"
          >
            {herName}
          </text>

          {/* Pearl Frosting Beads along Base */}
          {Array.from({ length: 16 }).map((_, i) => {
            const t = i / 15;
            const px = 90 + t * 220;
            const py = 262 + Math.sin(t * Math.PI) * 9;
            return (
              <circle
                key={`bead-${i}`}
                cx={px}
                cy={py}
                r="7.2"
                fill="#ffffff"
                stroke="#fce7f3"
                strokeWidth="1.2"
              />
            );
          })}

          {/* Glossy Dripping Icing */}
          <path
            d="M84 166
               C84 150 316 150 316 166
               L316 196
               C312 208 298 208 294 192
               C290 180 280 180 276 198
               C271 215 256 215 252 195
               C248 180 236 180 232 204
               C226 226 210 226 205 198
               C201 180 189 180 185 202
               C179 220 165 218 160 196
               C155 180 144 182 140 198
               C134 214 118 214 114 194
               C110 180 100 182 96 196
               C92 206 84 204 84 192 Z"
            fill="url(#icingTop)"
          />

          {/* Top Ellipse of Cake Icing */}
          <ellipse cx="200" cy="164" rx="116" ry="20" fill="#fb5d98" />
          <ellipse
            cx="155"
            cy="159"
            rx="42"
            ry="6"
            fill="#ffffff"
            opacity="0.28"
          />

          {/* Colorful Sprinkles */}
          {SPRINKLES.map((s, idx) => (
            <rect
              key={`spr-${idx}`}
              x={s.x}
              y={s.y}
              width="8"
              height="3.2"
              rx="1.6"
              fill={s.color}
              transform={`rotate(${s.rot} ${s.x + 4} ${s.y + 1.6})`}
            />
          ))}

          {/* 5 Candles */}
          {CANDLE_STYLES.map((candle, idx) => {
            const isLit = litCandles[idx];
            const topY = candle.y;
            const bottomY = topY + candle.height;

            return (
              <g key={`candle-${idx}`}>
                {/* Soft radial glow when lit */}
                {isLit && (
                  <circle
                    cx={candle.x}
                    cy={topY - 22}
                    r="26"
                    fill="url(#flameGlow)"
                  />
                )}

                {/* Candle Stick */}
                <rect
                  x={candle.x - 6.5}
                  y={topY}
                  width="13"
                  height={candle.height}
                  rx="4"
                  fill="#ffffff"
                  stroke="#f3d2e0"
                  strokeWidth="1.2"
                />
                {/* Diagonal candy stripes */}
                {[0, 1, 2, 3].map((stripeIdx) => (
                  <path
                    key={stripeIdx}
                    d={`M${candle.x - 6} ${topY + 10 + stripeIdx * 10} L${
                      candle.x + 6
                    } ${topY + 4 + stripeIdx * 10}`}
                    stroke={candle.stripe}
                    strokeWidth="3.5"
                    strokeLinecap="round"
                  />
                ))}
                {/* Candle base shadow on icing */}
                <ellipse
                  cx={candle.x}
                  cy={bottomY}
                  rx="8"
                  ry="2.5"
                  fill="#be185d"
                  opacity="0.22"
                />
                {/* Wick */}
                <line
                  x1={candle.x}
                  y1={topY}
                  x2={candle.x}
                  y2={topY - 8}
                  stroke="#3b1d28"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                />

                {/* Animated Flame */}
                {isLit && (
                  <g
                    transform={`translate(${candle.x}, ${topY - 10})`}
                    className="animate-flame"
                  >
                    <path
                      d="M0 -24 C7 -14 8 -4 0 0 C-8 -4 -7 -14 0 -24 Z"
                      fill="url(#flameGrad)"
                    />
                    <path
                      d="M0 -13 C3 -8 3.5 -3 0 -1 C-3.5 -3 -3 -8 0 -13 Z"
                      fill="#ffffff"
                      opacity="0.9"
                    />
                  </g>
                )}

                {/* Gentle Smoke Wisp after blowing out */}
                {showSmoke && !isLit && (
                  <g
                    transform={`translate(${candle.x}, ${topY - 12})`}
                    className="animate-smoke"
                  >
                    <circle cx="0" cy="-6" r="4" fill="#cbd5e1" opacity="0.65" />
                    <circle cx="3" cy="-14" r="5.5" fill="#e2e8f0" opacity="0.45" />
                  </g>
                )}
              </g>
            );
          })}

          {/* Optional Age Number Topper (in front of center candle base) */}
          {age !== null && (
            <g transform="translate(200, 152)">
              <text
                x="0"
                y="0"
                textAnchor="middle"
                fontFamily="Plus Jakarta Sans, sans-serif"
                fontWeight="800"
                fontSize="34"
                fill="#ee3f78"
                stroke="#ffffff"
                strokeWidth="5.5"
                paintOrder="stroke"
              >
                {age}
              </text>
            </g>
          )}
        </svg>

        {/* Accessible 44x44+ clickable overlay buttons positioned directly over each candle */}
        {phase === 'lighting' &&
          CANDLE_STYLES.map((candle, idx) => {
            const leftPct = (candle.x / 400) * 100;
            const topPct = ((candle.y - 16) / 325) * 100;
            const isLit = litCandles[idx];

            return (
              <button
                key={`candle-btn-${idx}`}
                type="button"
                onClick={() => handleLightSingle(idx)}
                aria-label={`Candle ${idx + 1} of ${TOTAL_CANDLES}${
                  isLit ? ', lit' : ', tap to light'
                }`}
                aria-pressed={isLit}
                style={{
                  left: `${leftPct}%`,
                  top: `${topPct}%`,
                }}
                className="absolute -translate-x-1/2 -translate-y-1/4 h-20 w-11 rounded-full cursor-pointer bg-transparent hover:bg-amber-200/20 focus-visible:outline-2 focus-visible:outline-rose-500 transition-colors"
              />
            );
          })}
      </motion.div>

      {/* Bottom Interactive Controls */}
      <div className="mt-4 min-h-[96px] flex flex-col items-center justify-start">
        {phase === 'lighting' && (
          <motion.button
            type="button"
            onClick={handleLightAll}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            className="inline-flex min-h-[46px] items-center gap-2 rounded-full bg-white/95 px-6 py-3 text-sm font-bold text-[#4A1D2F] shadow-md shadow-rose-900/10 border border-rose-200/80 transition-colors hover:bg-rose-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-500"
          >
            <span aria-hidden="true">🔥</span>
            <span>Light them all</span>
          </motion.button>
        )}

        {phase === 'wish' && <CandleBlowing onBlowOut={handleBlowOut} />}
      </div>
    </section>
  );
}
