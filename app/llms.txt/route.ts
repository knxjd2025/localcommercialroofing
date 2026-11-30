// llms.txt: purpose, key pages, tools. Generated at build from the registries
// and content dirs, so new systems, tools, guides, and posts appear
// automatically.

import { getAllDocs } from '@/lib/content';
import { SITE } from '@/lib/site';
import { getAllSystems } from '@/lib/systems';
import { TOOLS } from '@/lib/tools';

export const dynamic = 'force-static';

export async function GET() {
  const systems = getAllSystems();
  const guides = getAllDocs('guides');
  const posts = getAllDocs('blog');

  const lines: string[] = [
    `# ${SITE.name}`,
    '',
    `> ${SITE.description}`,
    '',
    'Independent education site for commercial roofing buyers: facility managers,',
    'property managers, and building owners. Owned by James Turner, a roofing',
    'contractor with 20+ years in roofing and insurance restoration. Ownership is',
    `disclosed at ${SITE.url}/about/. Cost figures are dated planning ranges,`,
    'refreshed on a schedule, not quotes.',
    '',
    '## Roof systems (cross-section, layer schedule, datasheet per system)',
    '',
    ...systems.map((s) => `- [${s.name}](${SITE.url}/systems/${s.slug}/): ${s.specs.bestFor}`),
    '',
    '## Tools (free, run in the browser, no contact info required)',
    '',
    ...TOOLS.map((t) => `- [${t.name}](${SITE.url}/tools/${t.slug}/): ${t.short}`),
    '',
  ];

  if (guides.length) {
    lines.push('## Decision guides', '');
    lines.push(...guides.map((d) => `- [${d.title}](${SITE.url}/guides/${d.slug}/): ${d.description}`));
    lines.push('');
  }

  if (posts.length) {
    lines.push('## Articles', '');
    lines.push(...posts.map((d) => `- [${d.title}](${SITE.url}/blog/${d.slug}/): ${d.description}`));
    lines.push('');
  }

  lines.push(
    '## Key pages',
    '',
    `- [Request a roof assessment](${SITE.url}/request-assessment/)`,
    `- [About and ownership disclosure](${SITE.url}/about/)`,
    `- [Contact](${SITE.url}/contact/)`,
    ''
  );

  return new Response(lines.join('\n'), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
}
