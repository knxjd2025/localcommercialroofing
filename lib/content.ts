// Build-time MDX content loader. Server-only (uses fs).
//
// CONTENT CONTRACT (downstream agents write to these, no code changes needed):
//   content/blog/<slug>.mdx     Articles. Frontmatter contract below.
//   content/guides/<slug>.mdx   Evergreen decision guides. Same contract.
//   content/systems/<slug>.mdx  Long-form body for each system page. Slug must
//                               match a slug in lib/systems.ts SYSTEM_SLUGS.
//   content/drafts/<slug>.mdx   Pipeline drafts. NEVER rendered. Must contain a
//                               [JAMES: ...] marker. James moves a reviewed
//                               draft into blog/ or guides/ to publish it.
//
// Frontmatter contract (validated by lib/content.test.ts):
//   title: string, > 10 chars
//   description: string, 110 to 180 chars (becomes meta description)
//   date: YYYY-MM-DD (published date)
//   updated: YYYY-MM-DD (optional, drives visible date + dateModified)
//   author: 'james-turner'
//   category: one of lib/taxonomy.ts CATEGORIES (blog + guides only)
//   faq: [{ q, a }] with 3+ items (blog + guides; optional for systems)
//   placeholder: true (optional) renders a visible "full guide in progress"
//     notice and relaxes the word-count QA gate. Remove it when content ships.
//
// Body rules (enforced by QA test where machine-checkable):
//   One H1 comes from the template, so the body starts at H2. Question-style
//   H2s, each followed immediately by a 40 to 60 word direct answer. At least
//   2 quotable atoms (sourced stat, named rule, comparison table, standalone
//   definition). Comparisons are real markdown tables. At least 3 internal
//   links to /systems/, /tools/, /guides/, or /blog/ paths. No em dashes.

import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import GithubSlugger from 'github-slugger';
import { CATEGORIES, isCategory, type CategorySlug } from './taxonomy';

export interface Faq {
  q: string;
  a: string;
}

export type Collection = 'blog' | 'guides' | 'systems';

export interface DocMeta {
  collection: Collection;
  slug: string;
  title: string;
  description: string;
  date: string;
  updated?: string;
  category: CategorySlug;
  categoryLabel: string;
  author: string;
  placeholder: boolean;
  faq?: Faq[];
  wordCount: number;
  readingMinutes: number;
}

export interface Doc {
  meta: DocMeta;
  content: string;
}

export interface TocItem {
  id: string;
  text: string;
  level: 2 | 3;
}

function dirFor(collection: Collection): string {
  return path.join(process.cwd(), 'content', collection);
}

function normalizeDate(value: unknown): string {
  if (value instanceof Date) return value.toISOString().slice(0, 10);
  if (typeof value === 'string' && value.trim()) return value.trim().slice(0, 10);
  return '';
}

function stripCodeFences(content: string): string {
  return content.replace(/```[\s\S]*?```/g, '');
}

export function countWords(content: string): number {
  const text = stripCodeFences(content)
    .replace(/<[^>]+>/g, ' ')
    .replace(/[#>*_`~[\]()]/g, ' ');
  return text.split(/\s+/).filter(Boolean).length;
}

function parseDocFile(collection: Collection, filePath: string, slug: string): Doc {
  const raw = fs.readFileSync(filePath, 'utf8');
  const { data, content } = matter(raw);
  const category: CategorySlug = isCategory(String(data.category)) ? (data.category as CategorySlug) : 'systems';
  const wordCount = countWords(content);
  const meta: DocMeta = {
    collection,
    slug,
    title: String(data.title || slug),
    description: String(data.description || ''),
    date: normalizeDate(data.date),
    updated: normalizeDate(data.updated) || undefined,
    category,
    categoryLabel: CATEGORIES[category],
    author: String(data.author || 'james-turner'),
    placeholder: data.placeholder === true,
    faq: Array.isArray(data.faq)
      ? data.faq
          .filter((f: unknown): f is { q: unknown; a: unknown } => !!f && typeof f === 'object')
          .map((f) => ({ q: String(f.q ?? ''), a: String(f.a ?? '') }))
          .filter((f) => f.q && f.a)
      : undefined,
    wordCount,
    readingMinutes: Math.max(1, Math.round(wordCount / 230)),
  };
  return { meta, content };
}

const cache = new Map<Collection, Doc[]>();

function loadCollection(collection: Collection): Doc[] {
  const cached = cache.get(collection);
  if (cached) return cached;
  const dir = dirFor(collection);
  if (!fs.existsSync(dir)) {
    cache.set(collection, []);
    return [];
  }
  const files = fs.readdirSync(dir).filter((f) => f.endsWith('.mdx') || f.endsWith('.md'));
  const docs = files
    .map((file) => parseDocFile(collection, path.join(dir, file), file.replace(/\.mdx?$/, '')))
    .sort((a, b) => (a.meta.date < b.meta.date ? 1 : -1));
  cache.set(collection, docs);
  return docs;
}

export function getAllDocs(collection: Collection): DocMeta[] {
  return loadCollection(collection).map((d) => d.meta);
}

export function getDoc(collection: Collection, slug: string): Doc | undefined {
  return loadCollection(collection).find((d) => d.meta.slug === slug);
}

export function getPublishedSlugs(collection: Collection): Set<string> {
  return new Set(getAllDocs(collection).map((d) => d.slug));
}

// Templates reference docs that may not be published yet. This resolves a
// wish-list of slugs down to whatever is actually live, so links never 404.
export function getPublishedFromSlugs(collection: Collection, slugs: string[]): DocMeta[] {
  const all = new Map(getAllDocs(collection).map((d) => [d.slug, d]));
  return slugs.map((s) => all.get(s)).filter((d): d is DocMeta => Boolean(d));
}

export function getRelatedDocs(collection: Collection, slug: string, category: CategorySlug, limit = 3): DocMeta[] {
  const all = getAllDocs(collection);
  const sameCategory = all.filter((d) => d.slug !== slug && d.category === category);
  const others = all.filter((d) => d.slug !== slug && d.category !== category);
  return [...sameCategory, ...others].slice(0, limit);
}

export function extractToc(content: string): TocItem[] {
  const slugger = new GithubSlugger();
  const items: TocItem[] = [];
  const headingRe = /^(#{2,3})\s+(.+)$/gm;
  const clean = stripCodeFences(content);
  let match: RegExpExecArray | null;
  while ((match = headingRe.exec(clean)) !== null) {
    const text = match[2].replace(/\[([^\]]+)\]\([^)]*\)/g, '$1').replace(/[*_`]/g, '').trim();
    items.push({ id: slugger.slug(text), text, level: match[1].length as 2 | 3 });
  }
  return items;
}
