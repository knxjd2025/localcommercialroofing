import type { Metadata } from 'next';
import ArticleCard from '@/components/ArticleCard';
import Breadcrumbs from '@/components/Breadcrumbs';
import { getAllDocs } from '@/lib/content';

export const metadata: Metadata = {
  title: 'Commercial roofing articles',
  description:
    'Articles on commercial roof systems, costs, maintenance, insurance claims, and asset management. Data-forward, no sales pitch, reviewed by a working contractor.',
  alternates: { canonical: '/blog/' },
};

export default function BlogIndexPage() {
  const posts = getAllDocs('blog');

  return (
    <div className="mx-auto max-w-6xl px-5 py-10">
      <Breadcrumbs items={[{ name: 'Blog' }]} />
      <header className="max-w-3xl">
        <p className="spec-label">Articles</p>
        <h1 className="display mt-2 text-3xl sm:text-4xl">The commercial roofing blog</h1>
        <p className="mt-3 text-[17px] leading-relaxed text-graphite-soft">
          Current numbers, claims realities, and maintenance math for people responsible for
          commercial roofs. Every piece answers its question in the first paragraph.
        </p>
      </header>

      {posts.length ? (
        <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {posts.map((doc) => (
            <ArticleCard key={doc.slug} doc={doc} />
          ))}
        </div>
      ) : (
        <p className="mt-10 rounded-[2px] border border-seam bg-panel p-6 text-sm leading-relaxed text-graphite-soft">
          First articles are in production. The system sheets and tools are live now.
        </p>
      )}
    </div>
  );
}
