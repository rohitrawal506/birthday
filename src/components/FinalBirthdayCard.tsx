import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import confetti from 'canvas-confetti';
import { RotateCcw } from 'lucide-react';
import { FlowerBouquet } from './FlowerBouquet';

interface FinalBirthdayCardProps {
  herName: string;
  yourName: string;
  letterParagraphs: string[];
  featuredPhoto?: string;
  onRestart: () => void;
}

export function FinalBirthdayCard({
  herName,
  yourName,
  letterParagraphs,
  featuredPhoto,
  onRestart,
}: FinalBirthdayCardProps) {
  const prefersReducedMotion = useReducedMotion();
  const [photoFailed, setPhotoFailed] = useState(false);

  useEffect(() => {
    if (prefersReducedMotion) return;
    const t = window.setTimeout(() => {
      confetti({
        particleCount: 65,
        spread: 80,
        origin: { y: 0.35 },
        colors: ['#f43f5e', '#fb7185', '#fbcfe8', '#fde68a', '#ffffff'],
      });
    }, 500);

    return () => window.clearTimeout(t);
  }, [prefersReducedMotion]);

  return (
    <section
      aria-label="Personalised birthday letter"
      className="relative z-10 mx-auto flex min-h-dvh w-full max-w-3xl flex-col items-center px-4 pt-16 pb-16"
    >
      {/* Top Kicker & Bouquet Showcase */}
      <motion.header
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45 }}
        className="text-center"
      >
        <p className="text-xs font-bold tracking-[0.22em] text-rose-700 uppercase">
          A Bouquet For {herName}
        </p>
      </motion.header>

      <motion.div
        initial={{ opacity: 0, scale: 0.92 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
        className="mt-2 w-full max-w-[270px] sm:max-w-[310px]"
      >
        <FlowerBouquet bloomProgress={1} />
      </motion.div>

      <motion.p
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, delay: 0.2 }}
        className="mt-1 font-serif text-2xl italic font-semibold text-[#4A1D2F] sm:text-3xl text-center"
      >
        Flowers fade. This won&apos;t. 💐
      </motion.p>

      {/* Cream & Thin-Pink-Bordered Birthday Letter Card */}
      <motion.article
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.3 }}
        className="mt-7 w-full rounded-3xl bg-[#fffdfb]/95 p-6 shadow-xl shadow-rose-900/10 border border-rose-200 sm:p-10"
      >
        <div className="mx-auto max-w-xl space-y-4 font-serif text-base leading-relaxed text-[#4A1D2F] sm:text-lg">
          {letterParagraphs.map((paragraph, idx) => (
            <p
              key={idx}
              className={
                idx === 0
                  ? 'text-xl font-semibold italic text-rose-700 sm:text-2xl'
                  : ''
              }
            >
              {paragraph}
            </p>
          ))}

          <div className="pt-4">
            <p className="italic text-rose-800">Forever yours,</p>
            <p className="mt-1 font-serif text-2xl italic font-semibold text-rose-600 sm:text-3xl">
              {yourName}
            </p>
          </div>
        </div>

        {/* Optional Final Keepsake Photo */}
        {featuredPhoto && !photoFailed && (
          <div className="mx-auto mt-8 max-w-[220px] -rotate-2 rounded-xl bg-white p-2.5 pb-6 shadow-md border border-rose-100">
            <div className="flex items-center justify-center overflow-hidden rounded-lg bg-rose-50/60">
              <img
                src={featuredPhoto}
                alt={`A favourite memory with ${herName}`}
                referrerPolicy="no-referrer"
                onError={() => setPhotoFailed(true)}
                className="max-h-[260px] w-full h-auto object-contain rounded-lg"
              />
            </div>
            <p className="mt-2.5 text-center font-serif text-xs italic text-rose-700">
              Always my favourite person ❤️
            </p>
          </div>
        )}
      </motion.article>

      {/* Final Declaration & Replay Button */}
      <motion.footer
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.5 }}
        className="mt-8 flex flex-col items-center gap-5 text-center"
      >
        <h2 className="max-w-xl font-serif text-xl font-bold tracking-wide text-rose-700 sm:text-2xl text-balance">
          I LOVE YOU, {herName.toUpperCase()}. TODAY, TOMORROW &amp; ALWAYS. ❤️
        </h2>

        <button
          type="button"
          onClick={onRestart}
          className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-white/95 px-6 py-3 text-sm font-bold text-[#4A1D2F] shadow-md shadow-rose-900/10 border border-rose-200 transition-transform hover:scale-105 hover:bg-rose-50 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-600"
        >
          <RotateCcw className="h-4 w-4 text-rose-500" aria-hidden="true" />
          <span>Relive Our Little Surprise ❤️</span>
        </button>
      </motion.footer>
    </section>
  );
}
