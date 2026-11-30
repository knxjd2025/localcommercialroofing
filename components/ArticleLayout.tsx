// Shared article template for blog posts and guides: schema, byline with
// credentials, visible published/updated dates wired to dateModified, MDX
// body, FAQ block, related content, and the assessment CTA at the end
// (never above the content).

import { evaluate } from '@mdx-js/mdx';
import * as jsxRuntime from 'react/jsx-runtime';
import rehypeSlug from 'rehype-slug';
import remarkGfm from 'remark-gfm';
import AssessmentCta from '@/components/AssessmentCta';
import Breadcrumbs from '@/components/Breadcrumbs';
import FaqSection from '@/components/FaqSection';
import JsonLd from '@/components/JsonLd';
import RelatedPosts from '@/components/RelatedPosts';
import { buildMdxComponents } from '@/components/mdx';
import { getPublishedSlugs, getRelatedDocs, type Doc } from '@/lib/content';
import { formatDate } from '@/lib/format';
import { articleSchema } from '@/lib/schema';
import { AUTHOR } from '@/lib/site';

export default async function ArticleLayout({
  doc,
  basePath,
  baseName,
}: {
  doc: Doc;
  basePath: '/blog/' | '/guides/';
  baseName: 'Blog' | 'Guides';
}) {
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

  const related = getRelatedDocs(meta.collection, meta.slug, meta.category);

  return (
    <div className="mx-auto max-w-3xl px-5 py-10">
      <JsonLd
        data={articleSchema({
          title: meta.title,
          description: meta.description,
          path: `${basePath}${meta.slug}/`,
          datePublished: meta.date,
          dateModified: meta.updated,
          section: meta.categoryLabel,
        })}
      />
      <Breadcrumbs items={[{ name: baseName, path: basePath }, { name: meta.title }]} />

      <article>
        <header>
          <p className="spec-label">{meta.categoryLabel}</p>
          <h1 className="display mt-2 text-3xl leading-tight sm:text-4xl">{meta.title}</h1>
          <p className="mt-3 text-[17px] leading-relaxed text-graphite-soft">{meta.description}</p>
          <div className="mt-6 border-y border-seam py-3.5">
            <p className="text-sm font-bold">
              Written and reviewed by {AUTHOR.name}
            </p>
            <p className="text-sm text-graphite-soft">{AUTHOR.credential}</p>
            <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.1em] text-graphite-soft">
              Published {formatDate(meta.date)}
              {meta.updated && meta.updated !== meta.date ? ` · Updated ${formatDate(meta.updated)}` : ''} &middot;{' '}
              {meta.readingMinutes} min read
            </p>
          </div>
        </header>

        {meta.placeholder && (
          <p className="data-callout mt-6 text-sm leading-relaxed">
            This is an early version. The full article, with complete numbers and sources, lands
            in an upcoming update.
          </p>
        )}

        <div className="prose-lco mt-8">
          <MDXContent components={components} />
        </div>
      </article>

      {meta.faq && meta.faq.length > 0 && <FaqSection faqs={meta.faq} />}

      <AssessmentCta context={`${meta.collection}-${meta.slug}`} />

      {related.length > 0 && (
        <RelatedPosts collection={meta.collection} slugs={related.map((d) => d.slug)} title="Keep reading" />
      )}
    </div>
  );
}
