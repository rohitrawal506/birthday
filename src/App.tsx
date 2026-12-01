import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import { birthdayConfig } from './data/birthdayConfig';
import { STAGE_ORDER, type StageId } from './utils/birthdayState';
import { BackgroundMusic } from './components/BackgroundMusic';
import { BirthdayCake } from './components/BirthdayCake';
import { FinalBirthdayCard } from './components/FinalBirthdayCard';
import { FloatingDecorations } from './components/FloatingDecorations';
import { GiftBox } from './components/GiftBox';
import { MemoryGallery } from './components/MemoryGallery';
import { ProgressIndicator } from './components/ProgressIndicator';
import { WateringInteraction } from './components/WateringInteraction';

const STAGE_BACKGROUNDS: Record<StageId, string> = {
  cake: 'from-[#fff7fa] via-[#ffedf4] to-[#ffe0ec]',
  parcel: 'from-[#fff8fa] via-[#ffedf3] to-[#ffe3ee]',
  watering: 'from-[#fff9fb] via-[#fcecf3] to-[#f9dee9]',
  memories: 'from-[#fff7fa] via-[#fcebf2] to-[#f8dbe6]',
  letter: 'from-[#fff6f9] via-[#ffeef4] to-[#ffe3ee]',
};

export default function App() {
  const [stage, setStage] = useState<StageId>('cake');
  const [maxReachedIndex, setMaxReachedIndex] = useState<number>(0);
  const [hasInteracted, setHasInteracted] = useState<boolean>(false);
  const [experienceRunId, setExperienceRunId] = useState<number>(0);

  const handleFirstInteraction = useCallback(() => {
    setHasInteracted(true);
  }, []);

  const goToStage = useCallback((nextStage: StageId) => {
    setHasInteracted(true);
    setStage(nextStage);
    const nextIdx = STAGE_ORDER.indexOf(nextStage);
    setMaxReachedIndex((prev) => Math.max(prev, nextIdx));
  }, []);

  const handleRestart = useCallback(() => {
    setExperienceRunId((prev) => prev + 1);
    setStage('cake');
    setMaxReachedIndex(0);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, [stage]);

  return (
    <MotionConfig reducedMotion="user">
      <div
        data-stage={stage}
        className={`relative min-h-dvh w-full overflow-x-hidden bg-gradient-to-b ${STAGE_BACKGROUNDS[stage]} transition-colors duration-700`}
      >
        <FloatingDecorations stage={stage} />

        <ProgressIndicator
          currentStage={stage}
          maxReachedIndex={maxReachedIndex}
          onSelectStage={goToStage}
        />

        <BackgroundMusic
          musicPath={birthdayConfig.musicPath}
          hasInteracted={hasInteracted}
        />

        <main className="relative z-10 w-full">
          <AnimatePresence mode="wait">
            {stage === 'cake' && (
              <motion.div
                key={`cake-${experienceRunId}`}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              >
                <BirthdayCake
                  herName={birthdayConfig.herName}
                  age={birthdayConfig.age}
                  mainHeading={birthdayConfig.mainHeading}
                  celebrationSubtitle={birthdayConfig.celebrationSubtitle}
                  onFirstInteraction={handleFirstInteraction}
                  onProceedToParcel={() => goToStage('parcel')}
                />
              </motion.div>
            )}

            {stage === 'parcel' && (
              <motion.div
                key={`parcel-${experienceRunId}`}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 1.04 }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              >
                <GiftBox
                  herName={birthdayConfig.herName}
                  onOpened={() => goToStage('watering')}
                />
              </motion.div>
            )}

            {stage === 'watering' && (
              <motion.div
                key={`watering-${experienceRunId}`}
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              >
                <WateringInteraction
                  onComplete={() => goToStage('memories')}
                />
              </motion.div>
            )}

            {stage === 'memories' && (
              <motion.div
                key={`memories-${experienceRunId}`}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              >
                <MemoryGallery
                  memories={birthdayConfig.memories}
                  onComplete={() => goToStage('letter')}
                />
              </motion.div>
            )}

            {stage === 'letter' && (
              <motion.div
                key={`letter-${experienceRunId}`}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              >
                <FinalBirthdayCard
                  herName={birthdayConfig.herName}
                  yourName={birthdayConfig.yourName}
                  letterParagraphs={birthdayConfig.letterParagraphs}
                  featuredPhoto={birthdayConfig.finalCardPhoto}
                  onRestart={handleRestart}
                />
              </motion.div>
            )}
          </AnimatePresence>
        </main>
      </div>
    </MotionConfig>
  );
}
