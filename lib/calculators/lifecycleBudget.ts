// Roof lifecycle budget math. Pure functions, unit-tested, no I/O.
//
// Model: each system has a service life range. Condition shifts effective
// remaining life. The recommendation and the reserve math fall out of how many
// serviceable years remain versus what a restoration could add.
// [JAMES: review SERVICE_LIFE, REPLACEMENT_COST, RESTORE_COST, and PM_BUDGET
// planning ranges before launch.]

export type LifecycleSystem =
  | 'tpo'
  | 'epdm'
  | 'pvc'
  | 'modified-bitumen'
  | 'built-up'
  | 'metal';

export type Condition = 'good' | 'fair' | 'poor';

export interface LifecycleInput {
  system: LifecycleSystem;
  ageYears: number;
  condition: Condition;
  squareFeet: number;
}

export type LifecycleAction = 'maintain' | 'restore' | 'replace';

export interface LifecycleResult {
  action: LifecycleAction;
  remainingYears: number;
  serviceLife: [number, number];
  annualPmBudget: [number, number];
  annualReserve: [number, number];
  replacementCost: [number, number];
  restoreCost: [number, number] | null;
}

export const SERVICE_LIFE: Record<LifecycleSystem, [number, number]> = {
  tpo: [15, 25],
  epdm: [20, 30],
  pvc: [20, 30],
  'modified-bitumen': [15, 25],
  'built-up': [20, 30],
  metal: [30, 45],
};

// Full replacement, installed, per sq ft. Matches the system datasheets.
export const REPLACEMENT_COST: Record<LifecycleSystem, [number, number]> = {
  tpo: [6.5, 12.0],
  epdm: [6.0, 11.5],
  pvc: [7.5, 13.5],
  'modified-bitumen': [6.5, 12.5],
  'built-up': [7.0, 13.0],
  metal: [10.0, 18.0],
};

// Fluid-applied restoration over a sound, dry substrate.
export const RESTORE_COST: [number, number] = [2.5, 6.0];

// Preventive maintenance per sq ft per year (2 inspections, minor repairs).
export const PM_BUDGET: [number, number] = [0.08, 0.15];

// Condition adjustment to remaining life, in years relative to the midpoint
// of the service life range at the roof's age.
const CONDITION_SHIFT: Record<Condition, number> = {
  good: 3,
  fair: 0,
  poor: -6,
};

export function remainingLife(system: LifecycleSystem, ageYears: number, condition: Condition): number {
  const [low, high] = SERVICE_LIFE[system];
  const midLife = (low + high) / 2;
  return Math.max(0, Math.round(midLife - ageYears + CONDITION_SHIFT[condition]));
}

export function lifecycleBudget(input: LifecycleInput): LifecycleResult | null {
  const { system, ageYears, condition, squareFeet } = input;
  if (!Number.isFinite(squareFeet) || squareFeet < 1000) return null;
  if (!Number.isFinite(ageYears) || ageYears < 0 || ageYears > 60) return null;

  const serviceLife = SERVICE_LIFE[system];
  const remaining = remainingLife(system, ageYears, condition);
  const replacement: [number, number] = [
    REPLACEMENT_COST[system][0] * squareFeet,
    REPLACEMENT_COST[system][1] * squareFeet,
  ];

  // Decision logic:
  // - 8+ serviceable years and not poor: maintain and reserve.
  // - 3 to 8 years, or poor condition with meaningful life left: a restoration
  //   window is open while the substrate can still take a coating.
  // - Under 3 years, or poor and past the window: budget replacement.
  let action: LifecycleAction;
  if (remaining >= 8 && condition !== 'poor') {
    action = 'maintain';
  } else if (remaining >= 3 && system !== 'metal') {
    action = 'restore';
  } else if (remaining >= 3 && system === 'metal') {
    // Metal restores well too (seam sealing + coating).
    action = 'restore';
  } else {
    action = 'replace';
  }

  const reserveYears = Math.max(1, remaining);
  const annualReserve: [number, number] = [replacement[0] / reserveYears, replacement[1] / reserveYears];

  return {
    action,
    remainingYears: remaining,
    serviceLife,
    annualPmBudget: [PM_BUDGET[0] * squareFeet, PM_BUDGET[1] * squareFeet],
    annualReserve,
    replacementCost: replacement,
    restoreCost: action === 'restore' ? [RESTORE_COST[0] * squareFeet, RESTORE_COST[1] * squareFeet] : null,
  };
}
