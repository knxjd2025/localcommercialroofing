import Link from 'next/link';
import ArticleCard from '@/components/ArticleCard';
import AssessmentCta from '@/components/AssessmentCta';
import CrossSection from '@/components/CrossSection';
import { getAllDocs } from '@/lib/content';
import { formatPerSqFt } from '@/lib/format';
import { getAllSystems, getSystem, systemPath } from '@/lib/systems';
import { TOOLS, toolPath } from '@/lib/tools';

export default function HomePage() {
  const systems = getAllSystems();
  const tpo = getSystem('tpo')!;
  const latest = [...getAllDocs('guides'), ...getAllDocs('blog')]
    .sort((a, b) => (a.date < b.date ? 1 : -1))
    .slice(0, 3);

  return (
    <>
      {/* Hero: the reference material IS the hero. */}
      <section className="border-b border-seam bg-panel">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-12 lg:grid-cols-[1fr_1.05fr] lg:py-16">
          <div>
            <p className="spec-label">Independent commercial roofing reference</p>
            <h1 className="display mt-3 text-4xl sm:text-5xl">
              Know the roof over your building.
            </h1>
            <p className="mt-4 max-w-[52ch] text-[17px] leading-relaxed text-graphite-soft">
              System cross-sections, honest cost ranges, and lifecycle budgeting tools for
              facility managers, property managers, and building owners. No sales pitch stapled
              to the data.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href="/systems/" className="btn btn-primary">
                Browse roof systems
              </Link>
              <Link href="/tools/flat-roof-cost-estimator/" className="btn btn-outline">
                Estimate a roof cost
              </Link>
            </div>
            <p className="mt-6 font-mono text-[11px] uppercase tracking-[0.12em] text-graphite-soft">
              No display ads &middot; ranges dated and refreshed &middot; ownership disclosed
            </p>
          </div>
          <div>
            <CrossSection layers={tpo.layers} title={tpo.assembly} sheetCode={tpo.sheetCode} animate />
            <p className="mt-2 text-right font-mono text-[11px] uppercase tracking-[0.1em] text-graphite-soft">
              <Link href={systemPath('tpo')} className="hover:text-spec">
                Full TPO system sheet &rarr;
              </Link>
            </p>
          </div>
        </div>
      </section>

      {/* Drawing index: the seven systems as a spec-book index table. */}
      <section className="mx-auto max-w-6xl px-5 py-14" aria-label="Roof system index">
        <div className="flex items-baseline justify-between gap-4">
          <h2 className="display text-2xl sm:text-3xl">Roof system index</h2>
          <Link href="/systems/" className="text-sm font-semibold text-spec hover:text-spec-deep">
            All systems &rarr;
          </Link>
        </div>
        <div className="table-scroll mt-6">
          <table className="data-table">
            <caption className="sr-only">
              Commercial roof systems with service life and installed cost planning ranges
            </caption>
            <thead>
              <tr>
                <th scope="col">Sheet</th>
                <th scope="col">System</th>
                <th scope="col" className="num">
                  Service life
                </th>
                <th scope="col" className="num">
                  Installed cost / sq ft
                </th>
                <th scope="col">
                  <span className="sr-only">Link</span>
                </th>
              </tr>
            </thead>
            <tbody>
              {systems.map((s) => (
                <tr key={s.slug}>
                  <td className="num">{s.sheetCode}</td>
                  <td>
                    <Link href={systemPath(s.slug)} className="font-semibold hover:text-spec">
                      {s.name}
                    </Link>
                  </td>
                  <td className="num">
                    {s.specs.serviceLifeYears[0]} to {s.specs.serviceLifeYears[1]} yr
                  </td>
                  <td className="num">
                    {formatPerSqFt(s.specs.installedCostPerSqFt[0])} to {formatPerSqFt(s.specs.installedCostPerSqFt[1])}
                  </td>
                  <td className="num">
                    <Link href={systemPath(s.slug)} aria-label={`Open ${s.shortName} system sheet`} className="font-mono text-spec hover:text-spec-deep">
                      &rarr;
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-3 font-mono text-[11px] leading-relaxed text-graphite-soft">
          Planning ranges for typical US commercial work, 2026. Not quotes. Methodology and
          assumptions on each system sheet.
        </p>
      </section>

      <hr className="layer-divider mx-auto max-w-6xl" aria-hidden="true" />

      {/* Tools */}
      <section className="mx-auto max-w-6xl px-5 py-14" aria-label="Tools">
        <h2 className="display text-2xl sm:text-3xl">Run your own numbers first</h2>
        <p className="mt-2 max-w-[60ch] text-[15px] leading-relaxed text-graphite-soft">
          Free calculators that work in your browser. No address, no phone number, no gate. Walk
          into the contractor conversation already knowing the shape of the answer.
        </p>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {TOOLS.map((tool) => (
            <Link
              key={tool.slug}
              href={toolPath(tool.slug)}
              className="group rounded-[2px] border border-seam bg-panel p-5 transition-colors hover:border-spec"
            >
              <h3 className="display text-lg leading-snug group-hover:text-spec">{tool.name}</h3>
              <p className="mt-2 text-sm leading-relaxed text-graphite-soft">{tool.short}</p>
              <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.1em] text-spec">
                Open tool &rarr;
              </p>
            </Link>
          ))}
        </div>
      </section>

      <hr className="layer-divider mx-auto max-w-6xl" aria-hidden="true" />

      {/* Latest content, auto-populated from content/guides + content/blog. */}
      <section className="mx-auto max-w-6xl px-5 py-14" aria-label="Latest guides and articles">
        <div className="flex items-baseline justify-between gap-4">
          <h2 className="display text-2xl sm:text-3xl">Latest from the reference</h2>
          <Link href="/blog/" className="text-sm font-semibold text-spec hover:text-spec-deep">
            All articles &rarr;
          </Link>
        </div>
        {latest.length ? (
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {latest.map((doc) => (
              <ArticleCard key={`${doc.collection}-${doc.slug}`} doc={doc} />
            ))}
          </div>
        ) : (
          <p className="mt-6 text-sm text-graphite-soft">Guides and articles are in production.</p>
        )}
      </section>

      {/* Why trust this site */}
      <section className="border-t border-seam bg-panel" aria-label="How this site works">
        <div className="mx-auto grid max-w-6xl gap-8 px-5 py-14 md:grid-cols-3">
          <div>
            <p className="spec-label">Who writes this</p>
            <p className="mt-2 text-[15px] leading-relaxed text-graphite-soft">
              Every page is reviewed by James Turner, a roofing contractor with 20+ years in
              roofing and insurance restoration. Ownership and incentives are disclosed on the{' '}
              <Link href="/about/" className="font-semibold text-spec hover:text-spec-deep">
                about page
              </Link>
              .
            </p>
          </div>
          <div>
            <p className="spec-label">Why no ads</p>
            <p className="mt-2 text-[15px] leading-relaxed text-graphite-soft">
              No display ads, anywhere. The site is funded by assessment requests from readers
              who want a specialist to verify the numbers on their actual roof. That is the whole
              model.
            </p>
          </div>
          <div>
            <p className="spec-label">How numbers stay honest</p>
            <p className="mt-2 text-[15px] leading-relaxed text-graphite-soft">
              Cost figures are planning ranges with stated assumptions and visible dates. Stale
              numbers are worse than no numbers; money pages get refreshed on a schedule.
            </p>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-5 pb-16">
        <AssessmentCta context="home" />
      </div>
    </>
  );
}
