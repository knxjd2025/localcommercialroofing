import { describe, expect, it } from 'vitest';
import {
  BASE_RECOVER,
  INSULATION_ADDERS,
  estimateFlatRoofCost,
  sizeFactor,
  type EstimatorSystem,
  type InsulationTier,
} from './flatRoofCost';

const SYSTEMS = Object.keys(BASE_RECOVER) as EstimatorSystem[];

describe('estimateFlatRoofCost', () => {
  it('rejects inputs under 1,000 sq ft and non-finite sizes', () => {
    expect(estimateFlatRoofCost({ squareFeet: 500, system: 'tpo', scope: 'recover', insulation: 'existing' })).toBeNull();
    expect(estimateFlatRoofCost({ squareFeet: NaN, system: 'tpo', scope: 'recover', insulation: 'existing' })).toBeNull();
  });

  it('produces a positive range with low below high for every system', () => {
    for (const system of SYSTEMS) {
      const r = estimateFlatRoofCost({ squareFeet: 20000, system, scope: 'tear-off', insulation: 'r25' });
      expect(r).not.toBeNull();
      expect(r!.lowTotal).toBeGreaterThan(0);
      expect(r!.highTotal).toBeGreaterThan(r!.lowTotal);
      expect(r!.lowPerSqFt).toBeLessThan(r!.highPerSqFt);
    }
  });

  it('charges more for tear-off than recover, all else equal', () => {
    const recover = estimateFlatRoofCost({ squareFeet: 20000, system: 'tpo', scope: 'recover', insulation: 'existing' })!;
    const tearOff = estimateFlatRoofCost({ squareFeet: 20000, system: 'tpo', scope: 'tear-off', insulation: 'existing' })!;
    expect(tearOff.lowTotal).toBeGreaterThan(recover.lowTotal);
    expect(tearOff.highTotal).toBeGreaterThan(recover.highTotal);
  });

  it('insulation adders are monotonic: existing < r20 < r25 < r30', () => {
    const tiers: InsulationTier[] = ['existing', 'r20', 'r25', 'r30'];
    let prevLow = -1;
    for (const tier of tiers) {
      const r = estimateFlatRoofCost({ squareFeet: 20000, system: 'epdm', scope: 'recover', insulation: tier })!;
      expect(r.lowTotal).toBeGreaterThan(prevLow);
      prevLow = r.lowTotal;
    }
  });

  it('applies the small-roof premium and large-roof discount', () => {
    expect(sizeFactor(5000)).toBeGreaterThan(1);
    expect(sizeFactor(20000)).toBe(1);
    expect(sizeFactor(80000)).toBeLessThan(1);
  });

  it('reproduces the hand math for a known case', () => {
    // 20,000 sf TPO tear-off with R-25: (4.5 + 1.0 + 1.6) = 7.10 low,
    // (7.5 + 2.5 + 2.2) = 12.20 high, size factor 1.0.
    const r = estimateFlatRoofCost({ squareFeet: 20000, system: 'tpo', scope: 'tear-off', insulation: 'r25' })!;
    expect(r.lowPerSqFt).toBeCloseTo(7.1, 5);
    expect(r.highPerSqFt).toBeCloseTo(12.2, 5);
    expect(r.lowTotal).toBe(142000);
    expect(r.highTotal).toBe(244000);
  });

  it('data sanity: every base range and adder is ordered low to high', () => {
    for (const system of SYSTEMS) {
      expect(BASE_RECOVER[system][0]).toBeLessThan(BASE_RECOVER[system][1]);
    }
    for (const tier of Object.keys(INSULATION_ADDERS) as InsulationTier[]) {
      expect(INSULATION_ADDERS[tier][0]).toBeLessThanOrEqual(INSULATION_ADDERS[tier][1]);
    }
  });
});
