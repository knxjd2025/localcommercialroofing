// MDX component map for article rendering. Internal links to unpublished
// blog/guide docs render as plain text (never a 404). Tables get the
// data-table treatment and scroll inside their own container.

import Link from 'next/link';
import type { ReactNode } from 'react';

function Note({ title, tone = 'info', children }: { title?: string; tone?: 'info' | 'data'; children: ReactNode }) {
  const tones = {
    info: 'border-spec bg-spec-wash',
    data: 'border-polyiso bg-polyiso-wash',
  } as const;
  const defaultTitles = { info: 'Note', data: 'By the numbers' } as const;
  return (
    <aside className={`my-6 rounded-[2px] border-l-4 px-5 py-4 ${tones[tone]}`}>
      <p className="spec-label !text-graphite mb-1.5">{title || defaultTitles[tone]}</p>
      <div className="text-[15px] leading-relaxed [&>p]:my-1.5">{children}</div>
    </aside>
  );
}

export function buildMdxComponents(opts: { publishedBlog: Set<string>; publishedGuides: Set<string> }) {
  return {
    a: (props: { href?: string; children?: ReactNode }) => {
      const href = props.href || '';
      if (href.startsWith('/blog/')) {
        const slug = href.split('/').filter(Boolean)[1];
        if (slug && !opts.publishedBlog.has(slug)) {
          return <span>{props.children}</span>;
        }
      }
      if (href.startsWith('/guides/')) {
        const slug = href.split('/').filter(Boolean)[1];
        if (slug && !opts.publishedGuides.has(slug)) {
          return <span>{props.children}</span>;
        }
      }
      if (href.startsWith('/')) {
        return <Link href={href}>{props.children}</Link>;
      }
      return (
        <a href={href} target="_blank" rel="noopener">
          {props.children}
        </a>
      );
    },
    table: (props: { children?: ReactNode }) => (
      <div className="table-scroll">
        <table>{props.children}</table>
      </div>
    ),
    Note,
  };
}
