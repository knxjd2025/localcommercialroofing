'use client';

import { useState } from 'react';
import { lifecycleBudget, type Condition, type LifecycleSystem } from '@/lib/calculators/lifecycleBudget';
import { formatRange } from '@/lib/format';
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

const SYSTEM_OPTIONS: { value: LifecycleSystem; label: string }[] = [
  { value: 'tpo', label: 'TPO' },
  { value: 'epdm', label: 'EPDM' },
  { value: 'pvc', label: 'PVC' },
  { value: 'modified-bitumen', label: 'Modified bitumen' },
  { value: 'built-up', label: 'Built-up (BUR)' },
  { value: 'metal', label: 'Standing seam metal' },
];

const ACTION_COPY = {
  maintain: {
    title: 'Maintain and reserve',
    body: 'This roof has real life left. Fund preventive maintenance and build the replacement reserve so the eventual project is a plan, not an emergency.',
  },
  restore: {
    title: 'Restoration window open',
    body: 'The membrane is aging but likely restorable. A coating over a sound, dry substrate costs a fraction of replacement and resets the clock 10 to 20 years. Verify moisture first.',
  },
  replace: {
    title: 'Budget replacement',
    body: 'Remaining life is too short to maintain or coat economically. Move replacement into the capital plan now; roofs replaced on schedule cost less than roofs replaced after failure.',
  },
} as const;

export default function LifecycleBudgetCalculator() {
  const [system, setSystem] = useState<LifecycleSystem>('tpo');
  const [age, setAge] = useState('12');
  const [condition, setCondition] = useState<Condition>('fair');
  const [squareFeet, setSquareFeet] = useState('20000');

  const result = lifecycleBudget({
    system,
    ageYears: parseFloat(age),
    condition,
    squareFeet: parseFloat(squareFeet),
  });

  return (
    <ToolCardShell
      label="Roof lifecycle budget calculator"
      inputs={
        <>
          <SelectField id="lc-system" label="Roof system" value={system} onChange={(v) => setSystem(v as LifecycleSystem)}>
            {SYSTEM_OPTIONS.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </SelectField>
          <NumField
            id="lc-age"
            label="Roof age"
            value={age}
            onChange={setAge}
            suffix="years"
            min={0}
            step={1}
            hint="Check the warranty paperwork, permit records, or closing documents."
          />
          <SegField
            label="Condition today"
            value={condition}
            onChange={setCondition}
            options={[
              { value: 'good', label: 'Good: tight, no leaks' },
              { value: 'fair', label: 'Fair: aging, minor repairs' },
              { value: 'poor', label: 'Poor: recurring leaks' },
            ]}
            hint="Base this on the last inspection report, not memory."
          />
          <NumField id="lc-sqft" label="Roof area" value={squareFeet} onChange={setSquareFeet} suffix="sq ft" min={1000} step={1000} />
        </>
      }
      results={
        result ? (
          <>
            <ResultHero
              label={ACTION_COPY[result.action].title}
              value={`${result.remainingYears} yr`}
              unit="estimated remaining life"
              sub={ACTION_COPY[result.action].body}
            />
            <ResultList>
              <ResultRow
                label="Annual preventive maintenance"
                value={formatRange(result.annualPmBudget[0], result.annualPmBudget[1])}
                sub="Two inspections plus minor repairs per year"
              />
              {result.restoreCost && (
                <ResultRow
                  label="Restoration budget (if substrate is dry)"
                  value={formatRange(result.restoreCost[0], result.restoreCost[1])}
                  sub="Fluid-applied system, adds 10 to 20 years"
                />
              )}
              <ResultRow
                label="Full replacement budget"
                value={formatRange(result.replacementCost[0], result.replacementCost[1])}
              />
              <ResultRow
                label="Annual replacement reserve"
                value={formatRange(Math.round(result.annualReserve[0]), Math.round(result.annualReserve[1]))}
                sub={`Replacement cost spread over ${Math.max(1, result.remainingYears)} remaining years`}
              />
            </ResultList>
            <Assumptions
              items={[
                `Service life basis: ${result.serviceLife[0]} to ${result.serviceLife[1]} years for this system, adjusted for reported condition.`,
                'A documented preventive maintenance program is what gets a roof to the top of its range.',
                'Restoration numbers assume a moisture survey confirms dry insulation.',
                'Planning figures pending final contractor review, not quotes.',
              ]}
            />
            <ResultCta context="roof-lifecycle-budget-calculator" />
          </>
        ) : (
          <EmptyResult message="Enter a roof area of at least 1,000 sq ft and an age between 0 and 60 years to build the budget timeline." />
        )
      }
    />
  );
}
