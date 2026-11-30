import type { Metadata } from 'next';
import ArticleCard from '@/components/ArticleCard';
import Breadcrumbs from '@/components/Breadcrumbs';
import { getAllDocs } from '@/lib/content';

export const metadata: Metadata = {
  title: 'Commercial roofing decision guides',
  description:
    'Evergreen decision guides for commercial roof owners: repair or replace, reading proposals, warranties, claims, and budgeting. Answer first, then the depth.',
  alternates: { canonical: '/guides/' },
};

export default function GuidesIndexPage() {
  const guides = getAllDocs('guides');

  return (
    <div className="mx-auto max-w-6xl px-5 py-10">
      <Breadcrumbs items={[{ name: 'Guides' }]} />
      <header className="max-w-3xl">
        <p className="spec-label">Decision guides</p>
        <h1 className="display mt-2 text-3xl sm:text-4xl">Guides for the decisions that cost real money</h1>
        <p className="mt-3 text-[17px] leading-relaxed text-graphite-soft">
          Evergreen references for the calls a building owner actually has to make: repair or
          replace, which warranty means anything, how to read a proposal, when a coating is real
          and when it is paint.
        </p>
      </header>

      {guides.length ? (
        <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {guides.map((doc) => (
            <ArticleCard key={doc.slug} doc={doc} />
          ))}
        </div>
      ) : (
        <p className="mt-10 rounded-[2px] border border-seam bg-panel p-6 text-sm leading-relaxed text-graphite-soft">
          The first guides are in production. Meanwhile, the system sheets and tools cover the
          fundamentals.
        </p>
      )}
    </div>
  );
}
