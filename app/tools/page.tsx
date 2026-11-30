import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumbs from '@/components/Breadcrumbs';
import { TOOLS, toolPath } from '@/lib/tools';

export const metadata: Metadata = {
  title: 'Free commercial roofing calculators and decision tools',
  description:
    'Flat roof cost estimator, lifecycle budget calculator, and a repair vs restore vs replace decision tree. Free, in-browser, no contact information required.',
  alternates: { canonical: '/tools/' },
};

export default function ToolsIndexPage() {
  return (
    <div className="mx-auto max-w-6xl px-5 py-10">
      <Breadcrumbs items={[{ name: 'Tools' }]} />
      <header className="max-w-3xl">
        <p className="spec-label">Field tools</p>
        <h1 className="display mt-2 text-3xl sm:text-4xl">Run the numbers before anyone runs them at you</h1>
        <p className="mt-3 text-[17px] leading-relaxed text-graphite-soft">
          Three tools built for the owner side of the table. Everything runs in your browser:
          no address, no phone number, nothing sent anywhere. Use them before the first
          contractor meeting and the meeting changes.
        </p>
      </header>

      <div className="mt-10 grid gap-5 md:grid-cols-3">
        {TOOLS.map((tool) => (
          <Link
            key={tool.slug}
            href={toolPath(tool.slug)}
            className="group flex flex-col rounded-[2px] border border-seam bg-panel p-6 transition-colors hover:border-spec"
          >
            <h2 className="display text-xl leading-snug group-hover:text-spec">{tool.name}</h2>
            <p className="mt-2 flex-1 text-sm leading-relaxed text-graphite-soft">{tool.short}</p>
            <p className="mt-5 font-mono text-[11px] uppercase tracking-[0.1em] text-spec">Open tool &rarr;</p>
          </Link>
        ))}
      </div>

      <p className="mt-8 max-w-[70ch] font-mono text-[11px] leading-relaxed text-graphite-soft">
        All results are planning figures with stated assumptions, not quotes.{' '}
        <Link href="/disclaimer/" className="underline underline-offset-2 hover:text-spec">
          Full disclaimer
        </Link>
        .
      </p>
    </div>
  );
}
