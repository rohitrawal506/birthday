import { useCallback, useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { Mic, MicOff } from 'lucide-react';
import { isBlowDetected } from '../utils/birthdayState';

interface CandleBlowingProps {
  onBlowOut: () => void;
}

export function CandleBlowing({ onBlowOut }: CandleBlowingProps) {
  const [micActive, setMicActive] = useState(false);
  const [micError, setMicError] = useState<string | null>(null);
  const [breathLevel, setBreathLevel] = useState(0);

  const streamRef = useRef<MediaStream | null>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const rafRef = useRef<number | null>(null);
  const blownRef = useRef(false);

  const cleanupMic = useCallback(() => {
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    }
    if (audioCtxRef.current) {
      audioCtxRef.current.close().catch(() => {});
      audioCtxRef.current = null;
    }
    setMicActive(false);
    setBreathLevel(0);
  }, []);

  useEffect(() => {
    return () => {
      cleanupMic();
    };
  }, [cleanupMic]);

  const startMicrophone = async () => {
    setMicError(null);
    if (
      typeof navigator === 'undefined' ||
      !navigator.mediaDevices ||
      !navigator.mediaDevices.getUserMedia
    ) {
      setMicError('Microphone is not supported on this browser. Tap the button above instead!');
      return;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        audio: {
          echoCancellation: false,
          noiseSuppression: false,
          autoGainControl: false,
        },
      });
      streamRef.current = stream;

      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext })
          .webkitAudioContext;
      const ctx = new AudioCtx();
      audioCtxRef.current = ctx;

      const source = ctx.createMediaStreamSource(stream);
      const analyser = ctx.createAnalyser();
      analyser.fftSize = 512;
      source.connect(analyser);

      const dataArray = new Uint8Array(analyser.fftSize);
      setMicActive(true);

      const tick = () => {
        if (blownRef.current) return;
        analyser.getByteTimeDomainData(dataArray);
        let sumSq = 0;
        for (let i = 0; i < dataArray.length; i++) {
          const centered = (dataArray[i] - 128) / 128;
          sumSq += centered * centered;
        }
        const rms = Math.sqrt(sumSq / dataArray.length);
        setBreathLevel(Math.min(1, rms * 6));

        if (isBlowDetected(rms, 0.085)) {
          blownRef.current = true;
          cleanupMic();
          onBlowOut();
          return;
        }
        rafRef.current = requestAnimationFrame(tick);
      };

      rafRef.current = requestAnimationFrame(tick);
    } catch {
      cleanupMic();
      setMicError(
        'Microphone permission was declined or unavailable. Tap the button above to blow out the candles!'
      );
    }
  };

  const handleManualBlow = () => {
    blownRef.current = true;
    cleanupMic();
    onBlowOut();
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
      className="flex flex-col items-center gap-3"
    >
      <p className="text-sm font-medium text-rose-900 sm:text-base">
        Beautiful! Now close your eyes and make a wish...
      </p>

      <div className="flex flex-wrap items-center justify-center gap-3">
        <motion.button
          type="button"
          onClick={handleManualBlow}
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-gradient-to-r from-rose-500 to-pink-600 px-6 py-3 text-sm font-bold text-white shadow-lg shadow-rose-500/25 transition-shadow hover:shadow-rose-500/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-600"
        >
          <span aria-hidden="true">🎂</span>
          <span>Make a Wish &amp; Blow the Candles</span>
        </motion.button>

        <button
          type="button"
          onClick={micActive ? cleanupMic : startMicrophone}
          className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-white/90 px-4 py-2.5 text-xs font-semibold text-rose-800 border border-rose-200 shadow-xs transition-colors hover:bg-rose-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-500"
        >
          {micActive ? (
            <>
              <MicOff className="h-4 w-4 text-rose-600" aria-hidden="true" />
              <span>Stop Mic</span>
            </>
          ) : (
            <>
              <Mic className="h-4 w-4 text-rose-600" aria-hidden="true" />
              <span>Blow via Mic</span>
            </>
          )}
        </button>
      </div>

      {micActive && (
        <div className="mt-1 flex flex-col items-center gap-1.5">
          <p className="text-xs font-medium text-rose-700">
            Blow gently toward your microphone...
          </p>
          <div className="h-2 w-40 overflow-hidden rounded-full bg-rose-200/70">
            <div
              className="h-full rounded-full bg-gradient-to-r from-pink-400 to-rose-600 transition-all duration-75"
              style={{ width: `${Math.round(breathLevel * 100)}%` }}
            />
          </div>
        </div>
      )}

      {micError && (
        <p role="status" className="max-w-xs text-xs text-rose-700/90">
          {micError}
        </p>
      )}
    </motion.div>
  );
}
