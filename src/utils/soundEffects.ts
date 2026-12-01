// Gentle Web Audio API sound effects + fallback music-box lullaby.
// Never throws if AudioContext is unavailable or blocked by autoplay rules.

let sharedAudioCtx: AudioContext | null = null;
let globalMuted = false;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const AudioCtx =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext })
      .webkitAudioContext;
  if (!AudioCtx) return null;
  if (!sharedAudioCtx) {
    sharedAudioCtx = new AudioCtx();
  }
  if (sharedAudioCtx.state === 'suspended') {
    sharedAudioCtx.resume().catch(() => {});
  }
  return sharedAudioCtx;
}

export function setSfxMuted(muted: boolean): void {
  globalMuted = muted;
}

export function getSfxMuted(): boolean {
  return globalMuted;
}

function playTone(
  freq: number,
  duration: number,
  options?: {
    type?: OscillatorType;
    volume?: number;
    delay?: number;
    endFreq?: number;
  }
): void {
  if (globalMuted) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  const {
    type = 'sine',
    volume = 0.06,
    delay = 0,
    endFreq,
  } = options ?? {};

  try {
    const start = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, start);
    if (endFreq !== undefined) {
      osc.frequency.exponentialRampToValueAtTime(
        Math.max(40, endFreq),
        start + duration
      );
    }

    gain.gain.setValueAtTime(0.0001, start);
    gain.gain.linearRampToValueAtTime(volume, start + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(start);
    osc.stop(start + duration + 0.02);
  } catch {
    // Ignore audio errors gracefully
  }
}

const CANDLE_NOTES = [523.25, 587.33, 659.25, 783.99, 880.0]; // C5 D5 E5 G5 A5

export function playCandleLightSound(candleIndex: number): void {
  const freq = CANDLE_NOTES[candleIndex % CANDLE_NOTES.length];
  playTone(freq, 0.36, { type: 'triangle', volume: 0.065 });
  playTone(freq * 2, 0.25, { type: 'sine', volume: 0.025, delay: 0.03 });
}

export function playBlowCandlesSound(): void {
  if (globalMuted) return;
  const ctx = getAudioContext();
  if (!ctx) return;
  try {
    // Soft airy puff using filtered white noise
    const duration = 0.45;
    const bufferSize = Math.floor(ctx.sampleRate * duration);
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * (1 - i / bufferSize);
    }

    const noise = ctx.createBufferSource();
    noise.buffer = buffer;

    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(650, ctx.currentTime);
    filter.frequency.exponentialRampToValueAtTime(240, ctx.currentTime + duration);

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.001, ctx.currentTime);
    gain.gain.linearRampToValueAtTime(0.07, ctx.currentTime + 0.05);
    gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + duration);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    noise.start();
  } catch {
    // Ignore audio errors
  }
}

export function playCelebrationSound(): void {
  const chord = [523.25, 659.25, 783.99, 987.77, 1046.5];
  chord.forEach((freq, i) => {
    playTone(freq, 0.55, {
      type: 'triangle',
      volume: 0.055,
      delay: i * 0.075,
    });
  });
}

export function playGiftOpenSound(): void {
  const notes = [587.33, 739.99, 880.0, 1174.66];
  notes.forEach((freq, i) => {
    playTone(freq, 0.42, {
      type: 'sine',
      volume: 0.055,
      delay: i * 0.07,
    });
  });
}

export function playWaterDropletSound(): void {
  const base = 680 + Math.random() * 260;
  playTone(base, 0.14, {
    type: 'sine',
    volume: 0.035,
    endFreq: base * 1.38,
  });
}

export function playPhotoRevealSound(): void {
  playTone(659.25, 0.3, { type: 'sine', volume: 0.045 });
  playTone(880, 0.38, { type: 'triangle', volume: 0.035, delay: 0.06 });
}

// Gentle music-box fallback melody ("Happy Birthday" waltz cadence in F major)
const LULLABY_NOTES: Array<{ freq: number; beats: number }> = [
  { freq: 349.23, beats: 0.75 }, // F4
  { freq: 349.23, beats: 0.25 }, // F4
  { freq: 392.0, beats: 1 }, // G4
  { freq: 349.23, beats: 1 }, // F4
  { freq: 466.16, beats: 1 }, // Bb4
  { freq: 440.0, beats: 2 }, // A4

  { freq: 349.23, beats: 0.75 }, // F4
  { freq: 349.23, beats: 0.25 }, // F4
  { freq: 392.0, beats: 1 }, // G4
  { freq: 349.23, beats: 1 }, // F4
  { freq: 523.25, beats: 1 }, // C5
  { freq: 466.16, beats: 2 }, // Bb4

  { freq: 349.23, beats: 0.75 }, // F4
  { freq: 349.23, beats: 0.25 }, // F4
  { freq: 698.46, beats: 1 }, // F5
  { freq: 587.33, beats: 1 }, // D5
  { freq: 466.16, beats: 1 }, // Bb4
  { freq: 440.0, beats: 1 }, // A4
  { freq: 392.0, beats: 2 }, // G4

  { freq: 622.25, beats: 0.75 }, // Eb5
  { freq: 622.25, beats: 0.25 }, // Eb5
  { freq: 587.33, beats: 1 }, // D5
  { freq: 466.16, beats: 1 }, // Bb4
  { freq: 523.25, beats: 1 }, // C5
  { freq: 466.16, beats: 2.5 }, // Bb4
];

export class MusicBoxPlayer {
  private timerId: number | null = null;
  private noteIndex = 0;
  private running = false;

  start(): void {
    if (this.running) return;
    this.running = true;
    this.scheduleNext();
  }

  stop(): void {
    this.running = false;
    if (this.timerId !== null) {
      window.clearTimeout(this.timerId);
      this.timerId = null;
    }
  }

  private scheduleNext(): void {
    if (!this.running) return;
    const item = LULLABY_NOTES[this.noteIndex % LULLABY_NOTES.length];
    this.noteIndex = (this.noteIndex + 1) % LULLABY_NOTES.length;

    if (!globalMuted) {
      playTone(item.freq, Math.min(1.1, item.beats * 0.55), {
        type: 'sine',
        volume: 0.032,
      });
      playTone(item.freq * 2, 0.28, {
        type: 'triangle',
        volume: 0.01,
      });
    }

    const beatMs = 540;
    this.timerId = window.setTimeout(() => {
      this.scheduleNext();
    }, item.beats * beatMs);
  }
}
