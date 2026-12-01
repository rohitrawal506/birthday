import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, ChevronRight, Heart, X } from 'lucide-react';
import type { MemoryItem } from '../data/birthdayConfig';

interface MemoryModalProps {
  memory: MemoryItem | null;
  currentIndex: number;
  totalCount: number;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}

export function MemoryModal({
  memory,
  currentIndex,
  totalCount,
  onClose,
  onPrev,
  onNext,
}: MemoryModalProps) {
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    setImgFailed(false);
  }, [memory?.id]);

  useEffect(() => {
    if (!memory) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowLeft' && totalCount > 1) {
        onPrev();
      } else if (e.key === 'ArrowRight' && totalCount > 1) {
        onNext();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [memory, totalCount, onClose, onPrev, onNext]);

  return (
    <AnimatePresence>
      {memory && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="memory-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-rose-950/35 p-4 backdrop-blur-md"
        >
          <motion.div
            key={memory.id}
            initial={{ opacity: 0, scale: 0.88, y: 24, rotate: -2 }}
            animate={{ opacity: 1, scale: 1, y: 0, rotate: -1 }}
            exit={{ opacity: 0, scale: 0.9, y: 16 }}
            transition={{ type: 'spring', stiffness: 280, damping: 24 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-sm sm:max-w-md rounded-2xl bg-white p-4 pb-6 shadow-2xl shadow-rose-950/30 border border-rose-100"
          >
            {/* Close Button */}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close memory"
              className="absolute -right-3 -top-3 z-20 flex h-11 w-11 items-center justify-center rounded-full bg-rose-500 text-white shadow-lg shadow-rose-900/25 ring-4 ring-white transition-transform hover:scale-105 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-600"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>

            {/* Polaroid Photograph Frame (uncropped, preserves natural aspect ratio) */}
            <div className="relative flex w-full items-center justify-center overflow-hidden rounded-xl bg-gradient-to-br from-rose-50 via-pink-50 to-amber-50 p-1.5 border border-rose-100/80">
              {!imgFailed ? (
                <img
                  src={memory.image}
                  alt={memory.title}
                  referrerPolicy="no-referrer"
                  onError={() => setImgFailed(true)}
                  className="max-h-[46vh] w-auto max-w-full h-auto object-contain rounded-lg"
                />
              ) : (
                <div className="flex min-h-[220px] w-full flex-col items-center justify-center p-6 text-center text-rose-500">
                  <Heart className="h-12 w-12 fill-rose-200 text-rose-400" />
                  <p className="mt-3 font-serif text-base italic text-rose-800">
                    {memory.title}
                  </p>
                  <p className="mt-1 text-xs text-rose-700/70">
                    Add your photo at {memory.image}
                  </p>
                </div>
              )}
            </div>

            {/* Handwritten-Feel Romantic Title & Message */}
            <div className="mt-4 px-2 text-center">
              <h2
                id="memory-modal-title"
                className="font-serif text-xl italic font-semibold text-[#4A1D2F] sm:text-2xl text-balance"
              >
                {memory.title}
              </h2>
              <p className="mt-2 font-serif text-sm italic leading-relaxed text-rose-900/80 sm:text-base">
                {memory.message}
              </p>
            </div>

            {/* Previous / Next Memory Controls */}
            {totalCount > 1 && (
              <div className="mt-5 flex items-center justify-between border-t border-rose-100 pt-3 px-1">
                <button
                  type="button"
                  onClick={onPrev}
                  aria-label="Previous memory"
                  className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-semibold text-rose-700 hover:bg-rose-50 transition-colors focus-visible:outline-2 focus-visible:outline-rose-500"
                >
                  <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                  <span>Previous</span>
                </button>

                <span className="text-xs font-medium text-rose-700/70 tabular-nums">
                  {currentIndex + 1} of {totalCount}
                </span>

                <button
                  type="button"
                  onClick={onNext}
                  aria-label="Next memory"
                  className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-semibold text-rose-700 hover:bg-rose-50 transition-colors focus-visible:outline-2 focus-visible:outline-rose-500"
                >
                  <span>Next</span>
                  <ChevronRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
