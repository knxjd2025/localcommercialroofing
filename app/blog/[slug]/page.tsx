import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import ArticleLayout from '@/components/ArticleLayout';
import { getAllDocs, getDoc } from '@/lib/content';
import { AUTHOR } from '@/lib/site';

export const dynamicParams = false;

export function generateStaticParams() {
  return getAllDocs('blog').map((doc) => ({ slug: doc.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const doc = getDoc('blog', slug);
  if (!doc) return {};
  return {
    title: doc.meta.title,
    description: doc.meta.description,
    alternates: { canonical: `/blog/${slug}/` },
    openGraph: {
      type: 'article',
      title: doc.meta.title,
      description: doc.meta.description,
      publishedTime: doc.meta.date,
      modifiedTime: doc.meta.updated || doc.meta.date,
      authors: [AUTHOR.name],
    },
  };
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const doc = getDoc('blog', slug);
  if (!doc) notFound();
  return <ArticleLayout doc={doc} basePath="/blog/" baseName="Blog" />;
}
