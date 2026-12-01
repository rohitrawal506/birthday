export type StageId = 'cake' | 'parcel' | 'watering' | 'memories' | 'letter';

export const STAGE_ORDER: readonly StageId[] = [
  'cake',
  'parcel',
  'watering',
  'memories',
  'letter',
] as const;

export const STAGE_LABELS: Record<StageId, string> = {
  cake: 'Birthday Cake',
  parcel: 'Special Delivery',
  watering: 'Water Your Bouquet',
  memories: 'Our Moments',
  letter: 'Birthday Letter',
};

export const TOTAL_CANDLES = 5;

export function createInitialCandles(count: number = TOTAL_CANDLES): boolean[] {
  return Array.from({ length: count }, () => false);
}

export function lightCandle(litCandles: readonly boolean[], index: number): boolean[] {
  if (index < 0 || index >= litCandles.length) {
    return [...litCandles];
  }
  return litCandles.map((lit, idx) => (idx === index ? true : lit));
}

export function lightAllCandles(count: number = TOTAL_CANDLES): boolean[] {
  return Array.from({ length: count }, () => true);
}

export function extinguishAllCandles(count: number = TOTAL_CANDLES): boolean[] {
  return Array.from({ length: count }, () => false);
}

export function countLitCandles(litCandles: readonly boolean[]): number {
  return litCandles.reduce((sum, lit) => sum + (lit ? 1 : 0), 0);
}

export function areAllCandlesLit(litCandles: readonly boolean[]): boolean {
  return litCandles.length > 0 && litCandles.every(Boolean);
}

export function isBlowDetected(rmsVolume: number, threshold: number = 0.08): boolean {
  if (!Number.isFinite(rmsVolume) || rmsVolume < 0) {
    return false;
  }
  return rmsVolume >= threshold;
}

export function advanceWaterProgress(
  currentProgress: number,
  deltaMs: number,
  totalDurationMs: number = 2800
): number {
  if (!Number.isFinite(currentProgress)) return 0;
  if (!Number.isFinite(deltaMs) || deltaMs <= 0 || totalDurationMs <= 0) {
    return Math.min(1, Math.max(0, currentProgress));
  }
  const next = currentProgress + deltaMs / totalDurationMs;
  return Math.min(1, Math.max(0, next));
}

export function isWateringComplete(progress: number): boolean {
  return Number.isFinite(progress) && progress >= 0.999;
}

export function markMemoryDiscovered(
  discoveredIds: readonly string[],
  memoryId: string
): string[] {
  if (!memoryId || discoveredIds.includes(memoryId)) {
    return [...discoveredIds];
  }
  return [...discoveredIds, memoryId];
}

export function areAllMemoriesDiscovered(
  discoveredIds: readonly string[],
  totalMemories: number
): boolean {
  if (totalMemories <= 0) return true;
  return discoveredIds.length >= totalMemories;
}

export function getNextMemoryIndex(currentIndex: number, total: number): number {
  if (total <= 0) return -1;
  return (currentIndex + 1 + total) % total;
}

export function getPrevMemoryIndex(currentIndex: number, total: number): number {
  if (total <= 0) return -1;
  return (currentIndex - 1 + total) % total;
}

export interface PolaroidSlot {
  /** Horizontal percentage from bouquet left edge */
  leftPercent: number;
  /** Vertical percentage from bouquet top edge */
  topPercent: number;
  /** Tilt in degrees */
  rotateDeg: number;
  /** Stacking order so outer Polaroids tuck naturally behind petals */
  zIndex: number;
}

const PRESET_SLOTS: Record<number, PolaroidSlot[]> = {
  1: [{ leftPercent: 50, topPercent: 21, rotateDeg: -4, zIndex: 22 }],
  2: [
    { leftPercent: 32, topPercent: 22, rotateDeg: -9, zIndex: 21 },
    { leftPercent: 68, topPercent: 23, rotateDeg: 8, zIndex: 22 },
  ],
  3: [
    { leftPercent: 23, topPercent: 24, rotateDeg: -11, zIndex: 20 },
    { leftPercent: 50, topPercent: 18, rotateDeg: -2, zIndex: 22 },
    { leftPercent: 77, topPercent: 25, rotateDeg: 10, zIndex: 21 },
  ],
  4: [
    { leftPercent: 19, topPercent: 25, rotateDeg: -11, zIndex: 20 },
    { leftPercent: 39, topPercent: 17, rotateDeg: -5, zIndex: 22 },
    { leftPercent: 62, topPercent: 18, rotateDeg: 6, zIndex: 21 },
    { leftPercent: 81, topPercent: 27, rotateDeg: 11, zIndex: 23 },
  ],
  5: [
    { leftPercent: 16, topPercent: 26, rotateDeg: -12, zIndex: 20 },
    { leftPercent: 34, topPercent: 18, rotateDeg: -6, zIndex: 22 },
    { leftPercent: 52, topPercent: 14, rotateDeg: 1, zIndex: 24 },
    { leftPercent: 70, topPercent: 19, rotateDeg: 7, zIndex: 21 },
    { leftPercent: 84, topPercent: 28, rotateDeg: 12, zIndex: 23 },
  ],
  6: [
    { leftPercent: 15, topPercent: 27, rotateDeg: -13, zIndex: 20 },
    { leftPercent: 32, topPercent: 18, rotateDeg: -7, zIndex: 22 },
    { leftPercent: 49, topPercent: 14, rotateDeg: -2, zIndex: 24 },
    { leftPercent: 67, topPercent: 17, rotateDeg: 6, zIndex: 21 },
    { leftPercent: 83, topPercent: 26, rotateDeg: 12, zIndex: 23 },
    { leftPercent: 51, topPercent: 31, rotateDeg: 4, zIndex: 25 },
  ],
};

export function computePolaroidSlots(count: number): PolaroidSlot[] {
  if (count <= 0) return [];
  if (PRESET_SLOTS[count]) {
    return PRESET_SLOTS[count];
  }
  // Adaptive fan for >6 photos
  return Array.from({ length: count }, (_, idx) => {
    const t = count === 1 ? 0.5 : idx / (count - 1);
    const leftPercent = 16 + t * 68;
    const arch = Math.sin(t * Math.PI) * 11;
    const topPercent = 28 - arch + (idx % 2 === 0 ? 0 : 4);
    const rotateDeg = Math.round((t - 0.5) * 24);
    return {
      leftPercent,
      topPercent,
      rotateDeg,
      zIndex: 20 + (idx % 4),
    };
  });
}
