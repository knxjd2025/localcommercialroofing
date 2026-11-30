// Visible breadcrumbs plus BreadcrumbList JSON-LD, on every inner page.

import Link from 'next/link';
import JsonLd from './JsonLd';
import { breadcrumbSchema } from '@/lib/schema';

export default function Breadcrumbs({ items }: { items: { name: string; path?: string }[] }) {
  const all = [{ name: 'Home', path: '/' }, ...items];
  return (
    <nav aria-label="Breadcrumb" className="mb-6">
      <JsonLd data={breadcrumbSchema(all)} />
      <ol className="flex flex-wrap items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.1em] text-graphite-soft">
        {all.map((item, i) => (
          <li key={i} className="flex items-center gap-1.5">
            {i > 0 && <span aria-hidden="true">/</span>}
            {item.path && i < all.length - 1 ? (
              <Link href={item.path} className="hover:text-spec">
                {item.name}
              </Link>
            ) : (
              <span aria-current="page" className="text-graphite">
                {item.name}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
