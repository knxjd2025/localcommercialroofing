import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumbs from '@/components/Breadcrumbs';
import CrossSection from '@/components/CrossSection';
import { formatPerSqFt } from '@/lib/format';
import { getAllSystems, systemPath } from '@/lib/systems';

export const metadata: Metadata = {
  title: 'Commercial roof systems compared: TPO, EPDM, PVC, mod-bit, BUR, metal, coatings',
  description:
    'Every major commercial roof system with a labeled cross-section, layer schedule, service life, and 2026 installed cost range. Written for owners, not contractors.',
  alternates: { canonical: '/systems/' },
};

export default function SystemsIndexPage() {
  const systems = getAllSystems();

  return (
    <div className="mx-auto max-w-6xl px-5 py-10">
      <Breadcrumbs items={[{ name: 'Systems' }]} />
      <header className="max-w-3xl">
        <p className="spec-label">System sheets</p>
        <h1 className="display mt-2 text-3xl sm:text-4xl">Commercial roof systems</h1>
        <p className="mt-3 text-[17px] leading-relaxed text-graphite-soft">
          The seven system families that cover nearly every commercial roof in North America.
          Each sheet opens with the assembly cross-section and layer schedule, then the numbers:
          service life, installed cost range, and what to watch for.
        </p>
      </header>

      <div className="mt-10 grid gap-6 lg:grid-cols-2">
        {systems.map((system) => (
          <Link
            key={system.slug}
            href={systemPath(system.slug)}
            className="group rounded-[2px] border border-seam bg-panel p-5 transition-colors hover:border-spec"
          >
            <CrossSection layers={system.layers} title={system.assembly} sheetCode={system.sheetCode} />
            <div className="mt-4 flex items-baseline justify-between gap-3">
              <h2 className="display text-xl group-hover:text-spec">{system.name}</h2>
              <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-graphite-soft">
                {system.specs.serviceLifeYears[0]} to {system.specs.serviceLifeYears[1]} yr
              </span>
            </div>
            <p className="mt-1.5 text-sm leading-relaxed text-graphite-soft">{system.specs.bestFor}</p>
            <p className="mt-3 font-mono text-[12px] text-graphite">
              {formatPerSqFt(system.specs.installedCostPerSqFt[0])} to{' '}
              {formatPerSqFt(system.specs.installedCostPerSqFt[1])} per sq ft installed
            </p>
          </Link>
        ))}
      </div>
    </div>
  );
}
