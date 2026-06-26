import { LieType } from './types';

// Broadstone / PGA Tour style Strokes Gained baseline (Simplified for MVP)
// This table represents expected strokes to hole out from a certain distance and lie.
// Values are mocked/interpolated for this demonstration.
const SG_BASELINES: Record<LieType, Record<number, number>> = {
  'Tee': {
    500: 4.5,
    450: 4.3,
    400: 4.1,
    350: 3.9,
    300: 3.7,
  },
  'Fairway': {
    400: 4.2,
    350: 4.0,
    300: 3.8,
    250: 3.6,
    200: 3.4,
    150: 3.1,
    100: 2.8,
    50: 2.5,
  },
  'Rough': {
    400: 4.5,
    350: 4.3,
    300: 4.1,
    250: 3.9,
    200: 3.7,
    150: 3.4,
    100: 3.1,
    50: 2.8,
  },
  'Sand': {
    200: 4.0,
    150: 3.7,
    100: 3.4,
    50: 3.0,
    20: 2.6,
  },
  'Green': {
    50: 2.5,
    30: 2.2,
    20: 2.0,
    10: 1.7,
    5: 1.4,
    3: 1.1,
  },
  'Recovery': {
    100: 4.0,
  },
  'Penalty': {
    0: 2.0, // Arbitrary baseline for penalty handling
  },
  'Out': {
    0: 2.0,
  }
};

function getExpectedStrokes(lie: LieType, distance: number): number {
  const table = SG_BASELINES[lie];
  const distances = Object.keys(table).map(Number).sort((a, b) => a - b);

  if (distance <= 0) return 0;

  // Find nearest values for interpolation
  let lower = distances[0];
  let upper = distances[distances.length - 1];

  if (distance <= lower) return table[lower];
  if (distance >= upper) return table[upper];

  for (let i = 0; i < distances.length - 1; i++) {
    if (distance >= distances[i] && distance <= distances[i+1]) {
      lower = distances[i];
      upper = distances[i+1];
      break;
    }
  }

  // Linear interpolation
  const lowerVal = table[lower];
  const upperVal = table[upper];
  const ratio = (distance - lower) / (upper - lower);
  return lowerVal + ratio * (upperVal - lowerVal);
}

export function calculateStrokesGained(
  startLie: LieType,
  startDistance: number,
  endLie: LieType,
  endDistance: number,
  isPenalty: boolean = false
): number {
  const expectedBefore = getExpectedStrokes(startLie, startDistance);
  const expectedAfter = getExpectedStrokes(endLie, endDistance);

  // SG = Expected before - Expected after - 1
  // If penalty, it might be different depending on how shots are tracked,
  // but usually a penalty adds a stroke, so it's -1 additional.
  return expectedBefore - expectedAfter - (isPenalty ? 2 : 1);
}

export function categorizeShot(startLie: LieType, startDistance: number): 'Off the Tee' | 'Approach' | 'Around the Green' | 'Putting' {
  if (startLie === 'Tee') return 'Off the Tee';
  if (startLie === 'Green') return 'Putting';
  if (startDistance < 30) return 'Around the Green';
  return 'Approach';
}
