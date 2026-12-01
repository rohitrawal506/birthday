import { STAGE_LABELS, STAGE_ORDER, type StageId } from '../utils/birthdayState';

interface ProgressIndicatorProps {
  currentStage: StageId;
  maxReachedIndex: number;
  onSelectStage: (stage: StageId) => void;
}

export function ProgressIndicator({
  currentStage,
  maxReachedIndex,
  onSelectStage,
}: ProgressIndicatorProps) {
  const currentIndex = STAGE_ORDER.indexOf(currentStage);

  return (
    <nav
      aria-label="Birthday surprise progress"
      className="fixed top-4 left-1/2 -translate-x-1/2 z-30 flex items-center gap-2 rounded-full bg-white/85 px-3.5 py-2 shadow-sm shadow-rose-900/5 backdrop-blur-md border border-rose-200/70"
    >
      {STAGE_ORDER.map((stage, index) => {
        const isCurrent = index === currentIndex;
        const isUnlocked = index <= maxReachedIndex;
        const label = STAGE_LABELS[stage];

        return (
          <button
            key={stage}
            type="button"
            disabled={!isUnlocked}
            onClick={() => isUnlocked && onSelectStage(stage)}
            aria-label={`Stage ${index + 1} of ${STAGE_ORDER.length}: ${label}${
              isCurrent ? ' (current)' : ''
            }`}
            aria-current={isCurrent ? 'step' : undefined}
            title={isUnlocked ? label : `${label} (locked)`}
            className="group relative flex h-6 w-6 items-center justify-center rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-500 disabled:cursor-default"
          >
            <span
              className={`block rounded-full transition-all duration-300 ${
                isCurrent
                  ? 'h-2.5 w-5 bg-rose-500 shadow-xs shadow-rose-500/40'
                  : isUnlocked
                    ? 'h-2 w-2 bg-rose-400 group-hover:scale-125'
                    : 'h-2 w-2 bg-rose-200/90'
              }`}
            />
          </button>
        );
      })}
    </nav>
  );
}
