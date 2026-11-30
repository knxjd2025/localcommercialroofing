// Build-time sitemap. New systems (lib/systems.ts), tools (lib/tools.ts), and
// MDX content (content/blog, content/guides) appear automatically.

import type { MetadataRoute } from 'next';
import { getAllDocs } from '@/lib/content';
import { SITE } from '@/lib/site';
import { SYSTEM_SLUGS } from '@/lib/systems';
import { TOOLS } from '@/lib/tools';

export const dynamic = 'force-static';

const STATIC_PATHS = [
  '/',
  '/systems/',
  '/tools/',
  '/guides/',
  '/blog/',
  '/request-assessment/',
  '/about/',
  '/contact/',
  '/privacy/',
  '/terms/',
  '/disclaimer/',
];

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const entries: MetadataRoute.Sitemap = STATIC_PATHS.map((path) => ({
    url: `${SITE.url}${path}`,
    lastModified: now,
    changeFrequency: path === '/' || path === '/blog/' ? 'weekly' : 'monthly',
    priority: path === '/' ? 1 : path === '/request-assessment/' ? 0.9 : 0.6,
  }));

  for (const slug of SYSTEM_SLUGS) {
    const doc = getAllDocs('systems').find((d) => d.slug === slug);
    entries.push({
      url: `${SITE.url}/systems/${slug}/`,
      lastModified: doc ? new Date(doc.updated || doc.date) : now,
      changeFrequency: 'monthly',
      priority: 0.9,
    });
  }

  for (const tool of TOOLS) {
    entries.push({
      url: `${SITE.url}/tools/${tool.slug}/`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.9,
    });
  }

  for (const collection of ['guides', 'blog'] as const) {
    for (const doc of getAllDocs(collection)) {
      entries.push({
        url: `${SITE.url}/${collection}/${doc.slug}/`,
        lastModified: new Date(doc.updated || doc.date),
        changeFrequency: 'monthly',
        priority: 0.8,
      });
    }
  }

  return entries;
}
