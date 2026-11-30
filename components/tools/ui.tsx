'use client';

// Shared primitives for the calculators: consistent labels, keyboard-friendly
// segmented controls, and the results panel with live updates.

import type { ReactNode } from 'react';

export function ToolCardShell({ label, inputs, results }: { label: string; inputs: ReactNode; results: ReactNode }) {
  return (
    <section className="rounded-[2px] border border-seam bg-panel">
      <div className="flex items-center justify-between gap-3 border-b border-seam px-5 py-2.5">
        <p className="spec-label !text-graphite">{label}</p>
        <p className="spec-label hidden sm:block">Runs in your browser</p>
      </div>
      <div className="grid lg:grid-cols-2">
        <div className="space-y-5 p-5 sm:p-6">{inputs}</div>
        <div className="border-t border-seam bg-membrane p-5 sm:p-6 lg:border-l lg:border-t-0" aria-live="polite">
          {results}
        </div>
      </div>
    </section>
  );
}

export function NumField({
  id,
  label,
  value,
  onChange,
  suffix,
  hint,
  min,
  step,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  suffix?: string;
  hint?: ReactNode;
  min?: number;
  step?: number | string;
}) {
  return (
    <div>
      <label htmlFor={id} className="field-label">
        {label}
      </label>
      <div className="relative">
        <input
          id={id}
          type="number"
          inputMode="decimal"
          className="field-input"
          value={value}
          min={min}
          step={step}
          onChange={(e) => onChange(e.target.value)}
        />
        {suffix && (
          <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 font-mono text-xs text-graphite-soft">
            {suffix}
          </span>
        )}
      </div>
      {hint && <p className="field-hint">{hint}</p>}
    </div>
  );
}

export function SelectField({
  id,
  label,
  value,
  onChange,
  hint,
  children,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  hint?: ReactNode;
  children: ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className="field-label">
        {label}
      </label>
      <select id={id} className="field-input" value={value} onChange={(e) => onChange(e.target.value)}>
        {children}
      </select>
      {hint && <p className="field-hint">{hint}</p>}
    </div>
  );
}

export function SegField<T extends string>({
  label,
  options,
  value,
  onChange,
  hint,
}: {
  label: string;
  options: { value: T; label: string }[];
  value: T;
  onChange: (value: T) => void;
  hint?: ReactNode;
}) {
  return (
    <fieldset>
      <legend className="field-label">{label}</legend>
      <div className="seg-group">
        {options.map((option) => (
          <button
            key={option.value}
            type="button"
            className="seg-option"
            aria-pressed={value === option.value}
            onClick={() => onChange(option.value)}
          >
            {option.label}
          </button>
        ))}
      </div>
      {hint && <p className="field-hint">{hint}</p>}
    </fieldset>
  );
}

export function ResultHero({ label, value, unit, sub }: { label: string; value: string; unit?: string; sub?: string }) {
  return (
    <div>
      <p className="spec-label">{label}</p>
      <p className="mt-1.5 font-mono text-2xl font-semibold tracking-tight sm:text-3xl">
        <span className="border-b-[3px] border-polyiso pb-0.5">{value}</span>
        {unit && <span className="ml-2 text-base font-medium text-graphite-soft">{unit}</span>}
      </p>
      {sub && <p className="mt-2 text-sm text-graphite-soft">{sub}</p>}
    </div>
  );
}

export function ResultList({ children }: { children: ReactNode }) {
  return <dl className="mt-5 border-t-2 border-graphite">{children}</dl>;
}

export function ResultRow({ label, value, sub }: { label: string; value: string; sub?: string }) {
  return (
    <div className="flex items-baseline justify-between gap-4 border-b border-seam py-2.5">
      <dt className="text-sm text-graphite-soft">
        {label}
        {sub && <span className="mt-0.5 block text-xs text-graphite-soft">{sub}</span>}
      </dt>
      <dd className="text-right font-mono text-sm font-semibold">{value}</dd>
    </div>
  );
}

export function Assumptions({ items }: { items: string[] }) {
  return (
    <div className="mt-5 rounded-[2px] border border-seam bg-panel px-4 py-3">
      <p className="spec-label">Assumptions</p>
      <ul className="mt-2 list-disc space-y-1 pl-5 text-[13px] leading-relaxed text-graphite-soft">
        {items.map((item, i) => (
          <li key={i}>{item}</li>
        ))}
      </ul>
    </div>
  );
}

export function EmptyResult({ message }: { message: string }) {
  return <p className="text-sm leading-relaxed text-graphite-soft">{message}</p>;
}

// CTA below the result, per the tool page pattern. Kept inside the results
// panel so it appears only where the reader already got their answer.
export function ResultCta({ context }: { context: string }) {
  return (
    <div className="mt-6 border-t border-seam pt-4">
      <p className="text-sm font-semibold">Want these numbers verified on your actual roof?</p>
      <a href={`/request-assessment/?context=${encodeURIComponent(context)}`} className="btn btn-primary mt-3 text-sm">
        Request an assessment
      </a>
    </div>
  );
}
