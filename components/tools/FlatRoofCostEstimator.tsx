'use client';

import { useState } from 'react';
import {
  estimateFlatRoofCost,
  type EstimatorSystem,
  type InsulationTier,
  type Scope,
} from '@/lib/calculators/flatRoofCost';
import { formatCurrency, formatPerSqFt, formatRange } from '@/lib/format';
import {
  Assumptions,
  EmptyResult,
  NumField,
  ResultCta,
  ResultHero,
  ResultList,
  ResultRow,
  SegField,
  SelectField,
  ToolCardShell,
} from './ui';

const SYSTEM_OPTIONS: { value: EstimatorSystem; label: string }[] = [
  { value: 'tpo', label: 'TPO' },
  { value: 'epdm', label: 'EPDM' },
  { value: 'pvc', label: 'PVC' },
  { value: 'modified-bitumen', label: 'Modified bitumen' },
  { value: 'built-up', label: 'Built-up (BUR)' },
  { value: 'metal', label: 'Standing seam metal' },
];

export default function FlatRoofCostEstimator() {
  const [squareFeet, setSquareFeet] = useState('20000');
  const [system, setSystem] = useState<EstimatorSystem>('tpo');
  const [scope, setScope] = useState<Scope>('tear-off');
  const [insulation, setInsulation] = useState<InsulationTier>('r25');

  const sf = parseFloat(squareFeet);
  const result = estimateFlatRoofCost({ squareFeet: sf, system, scope, insulation });

  return (
    <ToolCardShell
      label="Flat roof cost estimator"
      inputs={
        <>
          <NumField
            id="fr-sqft"
            label="Roof area"
            value={squareFeet}
            onChange={setSquareFeet}
            suffix="sq ft"
            min={1000}
            step={1000}
            hint="Building footprint is close enough for a flat roof. Minimum 1,000 sq ft."
          />
          <SelectField id="fr-system" label="Roof system" value={system} onChange={(v) => setSystem(v as EstimatorSystem)}>
            {SYSTEM_OPTIONS.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </SelectField>
          <SegField
            label="Scope"
            value={scope}
            onChange={setScope}
            options={[
              { value: 'tear-off', label: 'Tear-off and replace' },
              { value: 'recover', label: 'Recover (overlay)' },
            ]}
            hint="A recover is only viable over one existing roof with dry insulation; code allows a maximum of two roofs."
          />
          <SegField
            label="New insulation"
            value={insulation}
            onChange={setInsulation}
            options={[
              { value: 'existing', label: 'Keep existing' },
              { value: 'r20', label: 'R-20' },
              { value: 'r25', label: 'R-25' },
              { value: 'r30', label: 'R-30' },
            ]}
            hint="Most energy codes require R-25 to R-30 above deck on replacement. Check your jurisdiction."
          />
        </>
      }
      results={
        result ? (
          <>
            <ResultHero
              label="Planning range"
              value={formatRange(result.lowTotal, result.highTotal)}
              sub={`${formatRange(result.lowPerSqFt, result.highPerSqFt, formatPerSqFt)} per sq ft installed`}
            />
            <ResultList>
              <ResultRow
                label="Base system (recover)"
                value={`${formatPerSqFt(result.breakdown.base[0])} to ${formatPerSqFt(result.breakdown.base[1])} /sf`}
              />
              <ResultRow
                label="Tear-off and disposal"
                value={
                  result.breakdown.tearOff[1] > 0
                    ? `${formatPerSqFt(result.breakdown.tearOff[0])} to ${formatPerSqFt(result.breakdown.tearOff[1])} /sf`
                    : 'not included'
                }
              />
              <ResultRow
                label="New insulation"
                value={
                  result.breakdown.insulation[1] > 0
                    ? `${formatPerSqFt(result.breakdown.insulation[0])} to ${formatPerSqFt(result.breakdown.insulation[1])} /sf`
                    : 'keeping existing'
                }
              />
              <ResultRow
                label="Size factor"
                value={`x ${result.sizeFactor.toFixed(2)}`}
                sub="Small roofs carry mobilization; large roofs bid tighter"
              />
            </ResultList>
            <Assumptions
              items={[
                'National 2026 planning ranges for typical single-story commercial work.',
                `${formatCurrency(result.lowTotal)} assumes clean access and a sound deck; the high end covers detail-heavy roofs and premium spec.`,
                'Deck repairs, code-required upgrades beyond insulation, and rooftop equipment work are extras.',
                'Ranges pending final contractor review; treat as budgeting figures, not bids.',
              ]}
            />
            <ResultCta context="flat-roof-cost-estimator" />
          </>
        ) : (
          <EmptyResult message="Enter a roof area of at least 1,000 sq ft to see a planning range. Commercial pricing below that size behaves like service work, not roofing." />
        )
      }
    />
  );
}
