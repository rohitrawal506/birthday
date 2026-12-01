import test from 'node:test';
import assert from 'node:assert/strict';
import {
  advanceWaterProgress,
  areAllCandlesLit,
  areAllMemoriesDiscovered,
  computePolaroidSlots,
  countLitCandles,
  createInitialCandles,
  extinguishAllCandles,
  getNextMemoryIndex,
  getPrevMemoryIndex,
  isBlowDetected,
  isWateringComplete,
  lightAllCandles,
  lightCandle,
  markMemoryDiscovered,
} from './birthdayState';

test('candle lighting tracks progress accurately and ignores out-of-range indices', () => {
  let candles = createInitialCandles(5);
  assert.equal(countLitCandles(candles), 0);
  assert.equal(areAllCandlesLit(candles), false);

  candles = lightCandle(candles, 0);
  candles = lightCandle(candles, 2);
  candles = lightCandle(candles, 99);
  assert.equal(countLitCandles(candles), 2);
  assert.equal(areAllCandlesLit(candles), false);

  candles = lightAllCandles(5);
  assert.equal(countLitCandles(candles), 5);
  assert.equal(areAllCandlesLit(candles), true);

  candles = extinguishAllCandles(5);
  assert.equal(countLitCandles(candles), 0);
  assert.equal(areAllCandlesLit(candles), false);
});

test('microphone blow threshold detection handles normal, boundary, and invalid values', () => {
  assert.equal(isBlowDetected(0.02, 0.08), false);
  assert.equal(isBlowDetected(0.08, 0.08), true);
  assert.equal(isBlowDetected(0.24, 0.08), true);
  assert.equal(isBlowDetected(-0.5, 0.08), false);
  assert.equal(isBlowDetected(Number.NaN, 0.08), false);
});

test('watering progress advances smoothly and clamps between 0 and 1', () => {
  let progress = 0;
  progress = advanceWaterProgress(progress, 1400, 2800);
  assert.equal(progress, 0.5);
  assert.equal(isWateringComplete(progress), false);

  progress = advanceWaterProgress(progress, 2000, 2800);
  assert.equal(progress, 1);
  assert.equal(isWateringComplete(progress), true);

  assert.equal(advanceWaterProgress(0.3, -100, 2800), 0.3);
});

test('memory discovery prevents duplicates and handles modal wraparound navigation', () => {
  let discovered: string[] = [];
  discovered = markMemoryDiscovered(discovered, 'm1');
  discovered = markMemoryDiscovered(discovered, 'm1');
  assert.deepEqual(discovered, ['m1']);
  assert.equal(areAllMemoriesDiscovered(discovered, 4), false);

  discovered = markMemoryDiscovered(discovered, 'm2');
  discovered = markMemoryDiscovered(discovered, 'm3');
  discovered = markMemoryDiscovered(discovered, 'm4');
  assert.equal(areAllMemoriesDiscovered(discovered, 4), true);

  assert.equal(getNextMemoryIndex(3, 4), 0);
  assert.equal(getPrevMemoryIndex(0, 4), 3);
  assert.equal(getNextMemoryIndex(0, 0), -1);
});

test('computePolaroidSlots adapts gracefully for 0 to 8 memories', () => {
  assert.equal(computePolaroidSlots(0).length, 0);
  assert.equal(computePolaroidSlots(1).length, 1);
  assert.equal(computePolaroidSlots(4).length, 4);
  assert.equal(computePolaroidSlots(6).length, 6);
  const eight = computePolaroidSlots(8);
  assert.equal(eight.length, 8);
  for (const slot of eight) {
    assert.ok(slot.leftPercent >= 10 && slot.leftPercent <= 90);
    assert.ok(slot.topPercent >= 10 && slot.topPercent <= 40);
  }
});
