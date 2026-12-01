import { useMemo, useState } from 'react';
import { motion } from 'motion/react';
import { Check, Heart } from 'lucide-react';
import type { MemoryItem } from '../data/birthdayConfig';
import {
  areAllMemoriesDiscovered,
  computePolaroidSlots,
  getNextMemoryIndex,
  getPrevMemoryIndex,
  markMemoryDiscovered,
} from '../utils/birthdayState';
import { playPhotoRevealSound } from '../utils/soundEffects';
import { FlowerBouquet } from './FlowerBouquet';
import { MemoryModal } from './MemoryModal';

interface MemoryGalleryProps {
  memories: MemoryItem[];
  onComplete: () => void;
}

export function MemoryGallery({ memories, onComplete }: MemoryGalleryProps) {
  const [discoveredIds, setDiscoveredIds] = useState<string[]>([]);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [failedThumbIds, setFailedThumbIds] = useState<Record<string, boolean>>({});

  const slots = useMemo(
    () => computePolaroidSlots(memories.length),
    [memories.length]
  );

  const allDiscovered = areAllMemoriesDiscovered(discoveredIds, memories.length);
  const activeMemory = activeIndex !== null ? memories[activeIndex] ?? null : null;

  const openMemoryAt = (index: number) => {
    const item = memories[index];
    if (!item) return;
    playPhotoRevealSound();
    setActiveIndex(index);
    setDiscoveredIds((prev) => markMemoryDiscovered(prev, item.id));
  };

  const handleClose = () => {
    setActiveIndex(null);
  };

  const handlePrev = () => {
    if (activeIndex === null) return;
    const prevIdx = getPrevMemoryIndex(activeIndex, memories.length);
    if (prevIdx >= 0) openMemoryAt(prevIdx);
  };

  const handleNext = () => {
    if (activeIndex === null) return;
    const nextIdx = getNextMemoryIndex(activeIndex, memories.length);
    if (nextIdx >= 0) openMemoryAt(nextIdx);
  };

  return (
    <section
      aria-label="Our memories hidden among the flowers"
      className="relative z-10 mx-auto flex min-h-[calc(100dvh-4rem)] w-full max-w-2xl flex-col items-center justify-center px-4 pt-16 pb-12 text-center"
    >
      <motion.header
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="mb-3 max-w-lg"
      >
        <p className="text-xs font-bold tracking-[0.22em] text-rose-700 uppercase">
          Tucked Between The Stems
        </p>
        <h1 className="mt-1.5 font-serif text-3xl font-semibold tracking-tight text-[#4A1D2F] sm:text-5xl text-balance">
          Some of <span className="italic text-rose-600">Our Moments</span>
        </h1>
        <p className="mt-1.5 text-sm text-rose-900/75 sm:text-base">
          Some of my favourite memories are hidden right here. Find them all, my love. ❤️
        </p>
      </motion.header>

      {/* Bouquet with Tucked Interactive Polaroids */}
      <div className="relative w-full max-w-[360px] sm:max-w-[400px]">
        <FlowerBouquet bloomProgress={1}>
          {memories.map((memory, idx) => {
            const slot = slots[idx];
            if (!slot) return null;
            const isDiscovered = discoveredIds.includes(memory.id);
            const hasFailed = failedThumbIds[memory.id];

            return (
              <motion.button
                key={memory.id}
                type="button"
                onClick={() => openMemoryAt(idx)}
                aria-label={`Open memory ${idx + 1} of ${memories.length}: ${
                  memory.title
                }${isDiscovered ? ' (discovered)' : ''}`}
                initial={{ opacity: 0, scale: 0.85 }}
                animate={{
                  opacity: 1,
                  scale: 1,
                  rotate: slot.rotateDeg,
                }}
                transition={{
                  opacity: { duration: 0.45, delay: idx * 0.1 },
                  scale: { duration: 0.45, delay: idx * 0.1 },
                }}
                whileHover={{ scale: 1.12, y: -6, zIndex: 35 }}
                whileTap={{ scale: 0.96 }}
                style={{
                  left: `${slot.leftPercent}%`,
                  top: `${slot.topPercent}%`,
                  zIndex: slot.zIndex,
                }}
                className="absolute -translate-x-1/2 -translate-y-1/2 w-[74px] sm:w-[86px] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-600"
              >
                <motion.div
                  animate={{ y: [0, -4, 0] }}
                  transition={{
                    duration: 3.4 + idx * 0.4,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }}
                  className={`relative w-full rounded-md bg-white p-1.5 pb-3.5 shadow-lg shadow-rose-950/20 ring-1 transition-shadow ${
                    isDiscovered
                      ? 'ring-rose-400 shadow-rose-500/20'
                      : 'ring-rose-200/80 hover:ring-rose-400'
                  }`}
                >
                  <div className="flex h-[62px] sm:h-[74px] w-full items-center justify-center overflow-hidden rounded-[3px] bg-rose-50/70">
                    {!hasFailed ? (
                      <img
                        src={memory.image}
                        alt={memory.title}
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setFailedThumbIds((prev) => ({
                            ...prev,
                            [memory.id]: true,
                          }))
                        }
                        className="max-h-full max-w-full w-auto h-auto object-contain"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-rose-100 to-pink-200">
                        <Heart className="h-5 w-5 text-rose-500 fill-rose-400" />
                      </div>
                    )}
                  </div>

                  {/* Discovered Check Badge */}
                  {isDiscovered && (
                    <span
                      aria-hidden="true"
                      className="absolute -right-1.5 -top-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-rose-500 text-white shadow-xs ring-2 ring-white"
                    >
                      <Check className="h-3 w-3 stroke-[3]" />
                    </span>
                  )}
                </motion.div>
              </motion.button>
            );
          })}
        </FlowerBouquet>

        {/* Cute hugging bears sticker peeking on bottom right (inspired by Screenshot 4) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-2 bottom-20 z-20 hidden sm:flex h-16 w-16 items-center justify-center rounded-2xl bg-white/95 shadow-md border border-rose-100"
        >
          <svg viewBox="0 0 64 64" className="h-12 w-12">
            {/* Brown bear left */}
            <circle cx="20" cy="22" r="5" fill="#a67352" />
            <circle cx="32" cy="22" r="5" fill="#a67352" />
            <circle cx="25" cy="34" r="12" fill="#b8825e" />
            <circle cx="22" cy="32" r="1.5" fill="#3b1d28" />
            {/* Cream bear right */}
            <circle cx="36" cy="24" r="5" fill="#f3e8ee" />
            <circle cx="48" cy="24" r="5" fill="#f3e8ee" />
            <circle cx="41" cy="35" r="11.5" fill="#fffaf8" stroke="#f3d2e0" strokeWidth="1.5" />
            <circle cx="43" cy="33" r="1.5" fill="#3b1d28" />
            {/* Tiny floating heart */}
            <path
              d="M32 16 C28 13 27 9 30 8 C31.5 7.5 32 9 32 9 C32 9 32.5 7.5 34 8 C37 9 36 13 32 16 Z"
              fill="#f43f5e"
            />
          </svg>
        </div>
      </div>

      {/* Discovery Progress & Final Reveal CTA */}
      <div className="mt-3 flex flex-col items-center gap-3">
        <p
          aria-live="polite"
          className="text-sm font-medium text-rose-900/85 tabular-nums"
        >
          {discoveredIds.length} of {memories.length} memories discovered
        </p>

        {allDiscovered && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="flex flex-col items-center gap-3"
          >
            <p className="font-serif text-base italic font-semibold text-rose-700 sm:text-lg">
              You&apos;ve discovered all our little moments. ❤️
            </p>
            <motion.button
              type="button"
              onClick={onComplete}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-gradient-to-r from-rose-500 to-pink-600 px-7 py-3 text-sm font-bold text-white shadow-lg shadow-rose-500/25 transition-shadow hover:shadow-rose-500/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-600"
            >
              <span>One Last Surprise...</span>
              <span aria-hidden="true">💌</span>
            </motion.button>
          </motion.div>
        )}
      </div>

      <MemoryModal
        memory={activeMemory}
        currentIndex={activeIndex ?? 0}
        totalCount={memories.length}
        onClose={handleClose}
        onPrev={handlePrev}
        onNext={handleNext}
      />
    </section>
  );
}
