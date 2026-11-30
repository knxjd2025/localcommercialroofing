import { describe, expect, it } from 'vitest';
import { SERVICE_LIFE, lifecycleBudget, remainingLife, type LifecycleSystem } from './lifecycleBudget';

const SYSTEMS = Object.keys(SERVICE_LIFE) as LifecycleSystem[];

describe('lifecycleBudget', () => {
  it('rejects out-of-range inputs', () => {
    expect(lifecycleBudget({ system: 'tpo', ageYears: 10, condition: 'good', squareFeet: 500 })).toBeNull();
    expect(lifecycleBudget({ system: 'tpo', ageYears: -1, condition: 'good', squareFeet: 20000 })).toBeNull();
    expect(lifecycleBudget({ system: 'tpo', ageYears: 99, condition: 'good', squareFeet: 20000 })).toBeNull();
  });

  it('recommends maintain for a young roof in good condition', () => {
    const r = lifecycleBudget({ system: 'tpo', ageYears: 3, condition: 'good', squareFeet: 20000 })!;
    expect(r.action).toBe('maintain');
    expect(r.remainingYears).toBeGreaterThanOrEqual(8);
    expect(r.restoreCost).toBeNull();
  });

  it('recommends restore in the mid-life window', () => {
    // TPO midpoint life 20; age 14 fair leaves 6 years: restoration window.
    const r = lifecycleBudget({ system: 'tpo', ageYears: 14, condition: 'fair', squareFeet: 20000 })!;
    expect(r.action).toBe('restore');
    expect(r.restoreCost).not.toBeNull();
    expect(r.restoreCost![0]).toBeLessThan(r.replacementCost[0]);
  });

  it('recommends replace for an old roof in poor condition', () => {
    const r = lifecycleBudget({ system: 'epdm', ageYears: 28, condition: 'poor', squareFeet: 20000 })!;
    expect(r.action).toBe('replace');
    expect(r.remainingYears).toBeLessThan(3);
  });

  it('worse condition never increases remaining life', () => {
    for (const system of SYSTEMS) {
      const good = remainingLife(system, 12, 'good');
      const fair = remainingLife(system, 12, 'fair');
      const poor = remainingLife(system, 12, 'poor');
      expect(good).toBeGreaterThanOrEqual(fair);
      expect(fair).toBeGreaterThanOrEqual(poor);
    }
  });

  it('annual reserve equals replacement cost spread over remaining years', () => {
    const r = lifecycleBudget({ system: 'tpo', ageYears: 3, condition: 'good', squareFeet: 10000 })!;
    const years = Math.max(1, r.remainingYears);
    expect(r.annualReserve[0]).toBeCloseTo(r.replacementCost[0] / years, 5);
    expect(r.annualReserve[1]).toBeCloseTo(r.replacementCost[1] / years, 5);
  });

  it('data sanity: every range is ordered low to high', () => {
    for (const system of SYSTEMS) {
      expect(SERVICE_LIFE[system][0]).toBeLessThan(SERVICE_LIFE[system][1]);
    }
  });
});
