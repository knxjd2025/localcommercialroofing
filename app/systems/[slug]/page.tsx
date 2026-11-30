// System page template. Structured data (cross-section, layer schedule,
// datasheet) comes from data/systems/<slug>.json; the long-form body comes
// from content/systems/<slug>.mdx. Phase 1 agents rewrite the MDX bodies;
// this template does not change.

import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { evaluate } from '@mdx-js/mdx';
import * as jsxRuntime from 'react/jsx-runtime';
import rehypeSlug from 'rehype-slug';
import remarkGfm from 'remark-gfm';
import AssessmentCta from '@/components/AssessmentCta';
import Breadcrumbs from '@/components/Breadcrumbs';
import CrossSection from '@/components/CrossSection';
import FaqSection from '@/components/FaqSection';
import JsonLd from '@/components/JsonLd';
import LayerSchedule from '@/components/LayerSchedule';
import { buildMdxComponents } from '@/components/mdx';
import { getDoc, getPublishedSlugs } from '@/lib/content';
import { formatDate, formatPerSqFt } from '@/lib/format';
import { articleSchema } from '@/lib/schema';
import { AUTHOR } from '@/lib/site';
import { SYSTEM_SLUGS, getAllSystems, getSystem, systemPath } from '@/lib/systems';

export const dynamicParams = false;

export function generateStaticParams() {
  return SYSTEM_SLUGS.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const doc = getDoc('systems', slug);
  if (!doc) return {};
  return {
    title: doc.meta.title,
    description: doc.meta.description,
    alternates: { canonical: `/systems/${slug}/` },
  };
}

export default async function SystemPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const system = getSystem(slug);
  const doc = getDoc('systems', slug);
  if (!system || !doc) notFound();

  const { meta, content } = doc;

  const { default: MDXContent } = await evaluate(content, {
    ...jsxRuntime,
    remarkPlugins: [remarkGfm],
    rehypePlugins: [rehypeSlug],
  } as unknown as Parameters<typeof evaluate>[1]);

  const components = buildMdxComponents({
    publishedBlog: getPublishedSlugs('blog'),
    publishedGuides: getPublishedSlugs('guides'),
  });

  const others = getAllSystems().filter((s) => s.slug !== slug);

  return (
    <div className="mx-auto max-w-4xl px-5 py-10">
      <JsonLd
        data={articleSchema({
          title: meta.title,
          description: meta.description,
          path: `/systems/${slug}/`,
          datePublished: meta.date,
          dateModified: meta.updated,
          section: 'Roof Systems',
        })}
      />
      <Breadcrumbs items={[{ name: 'Systems', path: '/systems/' }, { name: system.shortName }]} />

      <header className="max-w-3xl">
        <p className="spec-label">
          System sheet {system.sheetCode}
        </p>
        <h1 className="display mt-2 text-3xl sm:text-4xl">{system.name}</h1>
        <p className="mt-3 text-[17px] leading-relaxed text-graphite-soft">{meta.description}</p>
        <p className="mt-4 border-y border-seam py-3 font-mono text-[11px] uppercase tracking-[0.1em] text-graphite-soft">
          Reviewed by {AUTHOR.name}, {AUTHOR.jobTitle} &middot; Published {formatDate(meta.date)}
          {meta.updated && meta.updated !== meta.date ? ` · Updated ${formatDate(meta.updated)}` : ''}
        </p>
      </header>

      {meta.placeholder && (
        <p className="data-callout mt-6 text-sm leading-relaxed">
          The full guide for this system is in production. The drawing, layer schedule, and
          datasheet below are current; long-form guidance lands in the next update.
        </p>
      )}

      {/* Signature element: the assembly cross-section and its layer schedule */}
      <section className="mt-8" aria-label="Assembly cross-section">
        <CrossSection layers={system.layers} title={system.assembly} sheetCode={system.sheetCode} animate />
        <div className="mt-6">
          <LayerSchedule layers={system.layers} sheetCode={system.sheetCode} />
        </div>
      </section>

      {/* Datasheet */}
      <section className="mt-10" aria-label="System datasheet">
        <div className="table-scroll">
          <table className="data-table">
            <caption className="spec-label">System datasheet</caption>
            <tbody>
              <tr>
                <th scope="row" className="w-44 font-semibold">
                  Service life
                </th>
                <td className="num">
                  {system.specs.serviceLifeYears[0]} to {system.specs.serviceLifeYears[1]} years
                </td>
              </tr>
              <tr>
                <th scope="row" className="font-semibold">Installed cost</th>
                <td className="num">
                  {formatPerSqFt(system.specs.installedCostPerSqFt[0])} to{' '}
                  {formatPerSqFt(system.specs.installedCostPerSqFt[1])} per sq ft
                </td>
              </tr>
              <tr>
                <th scope="row" className="font-semibold">Seams</th>
                <td>{system.specs.seams}</td>
              </tr>
              <tr>
                <th scope="row" className="font-semibold">Attachment</th>
                <td>{system.specs.attachment}</td>
              </tr>
              <tr>
                <th scope="row" className="font-semibold">Surface</th>
                <td>{system.specs.surface}</td>
              </tr>
              <tr>
                <th scope="row" className="font-semibold">Best fit</th>
                <td>{system.specs.bestFor}</td>
              </tr>
              <tr>
                <th scope="row" className="font-semibold">Watch for</th>
                <td>{system.specs.watchFor}</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="mt-2 font-mono text-[11px] leading-relaxed text-graphite-soft">
          Cost figures are 2026 planning ranges for typical US commercial work, not quotes.
        </p>
      </section>

      <article className="prose-lco mt-10">
        <MDXContent components={components} />
      </article>

      {meta.faq && meta.faq.length > 0 && <FaqSection faqs={meta.faq} />}

      <AssessmentCta
        context={`system-${slug}`}
        heading={`Deciding on ${system.shortName} for a real building?`}
        body="Request a no-obligation assessment. A commercial specialist looks at the actual roof, the actual deck, and the actual details before anyone talks numbers."
      />

      <section className="mt-12" aria-label="Other systems">
        <p className="spec-label mb-3">Other system sheets</p>
        <div className="flex flex-wrap gap-2">
          {others.map((s) => (
            <Link
              key={s.slug}
              href={systemPath(s.slug)}
              className="rounded-[2px] border border-seam bg-panel px-3 py-1.5 text-sm font-semibold hover:border-spec hover:text-spec"
            >
              {s.shortName}
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
