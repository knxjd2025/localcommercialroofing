import Link from 'next/link';
import type { DocMeta } from '@/lib/content';
import { formatDate } from '@/lib/format';

export default function ArticleCard({ doc }: { doc: DocMeta }) {
  const base = doc.collection === 'guides' ? '/guides/' : '/blog/';
  return (
    <article className="group rounded-[2px] border border-seam bg-panel p-5 transition-colors hover:border-spec">
      <p className="spec-label">{doc.categoryLabel}</p>
      <h3 className="display mt-2 text-lg leading-snug">
        <Link href={`${base}${doc.slug}/`} className="group-hover:text-spec">
          {doc.title}
        </Link>
      </h3>
      <p className="mt-2 text-sm leading-relaxed text-graphite-soft">{doc.description}</p>
      <p className="mt-3 font-mono text-[11px] uppercase tracking-[0.1em] text-graphite-soft">
        {formatDate(doc.updated || doc.date)} &middot; {doc.readingMinutes} min read
        {doc.placeholder ? ' · in progress' : ''}
      </p>
    </article>
  );
}
