// Related content block. Pass wish-list slugs; only published docs render, so
// links never 404 while the content calendar catches up.

import Link from 'next/link';
import { getPublishedFromSlugs, type Collection } from '@/lib/content';

export default function RelatedPosts({
  collection,
  slugs,
  title = 'Related reading',
}: {
  collection: Collection;
  slugs: string[];
  title?: string;
}) {
  const docs = getPublishedFromSlugs(collection, slugs);
  if (!docs.length) return null;
  const base = collection === 'guides' ? '/guides/' : '/blog/';
  return (
    <section className="mt-12" aria-label={title}>
      <p className="spec-label mb-3">{title}</p>
      <ul className="space-y-2">
        {docs.map((doc) => (
          <li key={doc.slug}>
            <Link
              href={`${base}${doc.slug}/`}
              className="group block rounded-[2px] border border-seam bg-panel px-4 py-3 hover:border-spec"
            >
              <span className="text-sm font-semibold group-hover:text-spec">{doc.title}</span>
              <span className="mt-0.5 block font-mono text-[11px] uppercase tracking-[0.1em] text-graphite-soft">
                {doc.categoryLabel}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
