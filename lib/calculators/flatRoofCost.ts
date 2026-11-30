// Flat roof cost estimator math. Pure functions, unit-tested, no I/O.
//
// All dollar figures are 2026 planning ranges for typical US commercial work.
// [JAMES: review every number in BASE_RECOVER, TEAR_OFF_ADDER, INSULATION_ADDERS,
// and SIZE_FACTORS before launch. They are wide on purpose until reviewed.]

export type EstimatorSystem = 'tpo' | 'epdm' | 'pvc' | 'modified-bitumen' | 'built-up' | 'metal';
export type Scope = 'recover' | 'tear-off';
export type InsulationTier = 'existing' | 'r20' | 'r25' | 'r30';

export interface EstimatorInput {
  squareFeet: number;
  system: EstimatorSystem;
  scope: Scope;
  insulation: InsulationTier;
}

export interface EstimatorResult {
  lowTotal: number;
  highTotal: number;
  lowPerSqFt: number;
  highPerSqFt: number;
  sizeFactor: number;
  breakdown: {
    base: [number, number];
    tearOff: [number, number];
    insulation: [number, number];
  };
}

// Installed cost per sq ft for a recover (overlay) with a new cover board,
// membrane, and standard details. Labor + material + typical accessories.
export const BASE_RECOVER: Record<EstimatorSystem, [number, number]> = {
  tpo: [4.5, 7.5],
  epdm: [4.0, 7.0],
  pvc: [5.5, 8.5],
  'modified-bitumen': [4.5, 8.0],
  'built-up': [5.5, 9.0],
  metal: [8.0, 14.0],
};

// Removing and disposing of the existing roof down to the deck.
export const TEAR_OFF_ADDER: [number, number] = [1.0, 2.5];

// New polyiso insulation, installed, by target R-value.
export const INSULATION_ADDERS: Record<InsulationTier, [number, number]> = {
  existing: [0, 0],
  r20: [1.3, 1.8],
  r25: [1.6, 2.2],
  r30: [1.9, 2.6],
};

// Mobilization and setup spread over fewer squares makes small roofs cost
// more per square foot; very large roofs bid tighter.
export const SIZE_FACTORS = {
  smallThresholdSqFt: 10000,
  largeThresholdSqFt: 50000,
  small: 1.15,
  standard: 1.0,
  large: 0.92,
} as const;

export function sizeFactor(squareFeet: number): number {
  if (squareFeet < SIZE_FACTORS.smallThresholdSqFt) return SIZE_FACTORS.small;
  if (squareFeet > SIZE_FACTORS.largeThresholdSqFt) return SIZE_FACTORS.large;
  return SIZE_FACTORS.standard;
}

export function estimateFlatRoofCost(input: EstimatorInput): EstimatorResult | null {
  const sf = input.squareFeet;
  if (!Number.isFinite(sf) || sf < 1000) return null;

  const base = BASE_RECOVER[input.system];
  const tearOff: [number, number] = input.scope === 'tear-off' ? TEAR_OFF_ADDER : [0, 0];
  const insulation = INSULATION_ADDERS[input.insulation];
  const factor = sizeFactor(sf);

  const lowPerSqFt = (base[0] + tearOff[0] + insulation[0]) * factor;
  const highPerSqFt = (base[1] + tearOff[1] + insulation[1]) * factor;

  return {
    lowTotal: Math.round((lowPerSqFt * sf) / 100) * 100,
    highTotal: Math.round((highPerSqFt * sf) / 100) * 100,
    lowPerSqFt,
    highPerSqFt,
    sizeFactor: factor,
    breakdown: { base, tearOff, insulation },
  };
}
