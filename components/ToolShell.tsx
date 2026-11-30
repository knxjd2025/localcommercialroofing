// Tool page shell pieces, the Manual's tool-page pattern adapted to LCO:
// header, long-form explainer, related tools, disclaimer. Every tool page is
// tool component + 800 word explainer + FAQPage schema + assessment CTA
// below the result.

import Link from 'next/link';
import { TOOLS, toolPath } from '@/lib/tools';

export function ToolHeader({ title, dek }: { title: string; dek: string }) {
  return (
    <header className="mb-8 max-w-3xl">
      <p className="spec-label">Field tool &middot; runs in your browser, no contact info required</p>
      <h1 className="display mt-2 text-3xl sm:text-4xl">{title}</h1>
      <p className="mt-3 text-[17px] leading-relaxed text-graphite-soft">{dek}</p>
    </header>
  );
}

// Long-form explainer below each tool: 800+ words of genuinely useful copy.
export function Explainer({ children }: { children: React.ReactNode }) {
  return <section className="prose-lco mt-12">{children}</section>;
}

export function RelatedTools({ current }: { current: string }) {
  const tools = TOOLS.filter((t) => t.slug !== current);
  if (!tools.length) return null;
  return (
    <section className="mt-12" aria-label="Related tools">
      <p className="spec-label mb-3">Also in the toolbox</p>
      <div className="grid gap-2.5">
        {tools.map((tool) => (
          <Link
            key={tool.slug}
            href={toolPath(tool.slug)}
            className="group rounded-[2px] border border-seam bg-panel px-4 py-3 hover:border-spec"
          >
            <span className="block text-sm font-semibold group-hover:text-spec">{tool.name}</span>
            <span className="mt-0.5 block text-[13px] leading-snug text-graphite-soft">{tool.short}</span>
          </Link>
        ))}
      </div>
    </section>
  );
}

export function ToolDisclaimer({ children }: { children?: React.ReactNode }) {
  return (
    <p className="mt-6 max-w-[70ch] font-mono text-[11px] leading-relaxed text-graphite-soft">
      {children ||
        'All results are informational planning figures based on the stated assumptions, not a quote or professional advice. Actual bids vary with roof condition, access, code requirements, and local market.'}{' '}
      <Link href="/disclaimer/" className="underline underline-offset-2 hover:text-spec">
        Full disclaimer
      </Link>
      .
    </p>
  );
}
