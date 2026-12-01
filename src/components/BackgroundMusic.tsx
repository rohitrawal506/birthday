import { useEffect, useRef, useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { MusicBoxPlayer, setSfxMuted } from '../utils/soundEffects';

interface BackgroundMusicProps {
  musicPath: string;
  hasInteracted: boolean;
}

export function BackgroundMusic({
  musicPath,
  hasInteracted,
}: BackgroundMusicProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [userMuted, setUserMuted] = useState(false);
  const [audioFileAvailable, setAudioFileAvailable] = useState<boolean | null>(
    null
  );

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const musicBoxRef = useRef<MusicBoxPlayer | null>(null);

  // Safely check whether the optional local MP3 exists with an audio MIME type
  // so missing /audio/birthday-song.mp3 never emits broken media errors.
  useEffect(() => {
    let active = true;
    async function probeAudioFile() {
      if (!musicPath) {
        if (active) setAudioFileAvailable(false);
        return;
      }
      try {
        const res = await fetch(musicPath, { method: 'HEAD' });
        const contentType = res.headers.get('content-type') ?? '';
        const isAudio = res.ok && contentType.startsWith('audio/');
        if (active) {
          setAudioFileAvailable(isAudio);
        }
      } catch {
        if (active) setAudioFileAvailable(false);
      }
    }
    probeAudioFile();
    return () => {
      active = false;
    };
  }, [musicPath]);

  // Create/clean up audio element when real file is available
  useEffect(() => {
    if (audioFileAvailable !== true) return;
    const audio = new Audio(musicPath);
    audio.loop = true;
    audio.volume = 0.35;
    audio.preload = 'auto';
    audioRef.current = audio;

    return () => {
      audio.pause();
      audio.src = '';
      audioRef.current = null;
    };
  }, [audioFileAvailable, musicPath]);

  // Clean up music-box fallback on unmount
  useEffect(() => {
    return () => {
      musicBoxRef.current?.stop();
      musicBoxRef.current = null;
    };
  }, []);

  // Auto-start gently after first user interaction unless user muted
  useEffect(() => {
    if (!hasInteracted || userMuted || audioFileAvailable === null) return;

    if (audioFileAvailable && audioRef.current) {
      audioRef.current
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => {});
    } else if (!audioFileAvailable) {
      if (!musicBoxRef.current) {
        musicBoxRef.current = new MusicBoxPlayer();
      }
      musicBoxRef.current.start();
      setIsPlaying(true);
    }
  }, [hasInteracted, userMuted, audioFileAvailable]);

  const handleToggle = () => {
    if (isPlaying) {
      setUserMuted(true);
      setSfxMuted(true);
      audioRef.current?.pause();
      musicBoxRef.current?.stop();
      setIsPlaying(false);
    } else {
      setUserMuted(false);
      setSfxMuted(false);
      if (audioFileAvailable && audioRef.current) {
        audioRef.current
          .play()
          .then(() => setIsPlaying(true))
          .catch(() => {});
      } else {
        if (!musicBoxRef.current) {
          musicBoxRef.current = new MusicBoxPlayer();
        }
        musicBoxRef.current.start();
        setIsPlaying(true);
      }
    }
  };

  return (
    <button
      type="button"
      onClick={handleToggle}
      aria-label={isPlaying ? 'Pause background music' : 'Play background music'}
      aria-pressed={isPlaying}
      title={isPlaying ? 'Pause music' : 'Play music'}
      className="fixed bottom-5 left-5 z-30 flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-rose-500 to-rose-600 text-white shadow-lg shadow-rose-900/20 ring-2 ring-white/80 transition-transform duration-200 hover:scale-105 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-600"
    >
      {isPlaying ? (
        <Volume2 className="h-5 w-5" aria-hidden="true" />
      ) : (
        <VolumeX className="h-5 w-5" aria-hidden="true" />
      )}
    </button>
  );
}
