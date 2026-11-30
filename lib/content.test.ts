// Executable content contract. Every MDX file in content/blog, content/guides,
// and content/systems must pass these checks; pipeline drafts in content/drafts
// are held to the draft rules ([JAMES: ...] marker required, never rendered).
// A malformed file (from a human or the automation) fails CI before it ships.

import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import { describe, expect, it } from 'vitest';
import { countWords } from './content';
import { isCategory } from './taxonomy';
import { SYSTEM_SLUGS } from './systems';

const CONTENT = path.join(process.cwd(), 'content');

function mdxFiles(dir: string): string[] {
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir).filter((f) => f.endsWith('.mdx'));
}

function internalLinkCount(content: string): number {
  const links = content.match(/\]\((\/(?:systems|tools|guides|blog|request-assessment)\/[a-z0-9/-]*)\)/g) || [];
  return links.length;
}

function commonChecks(dir: string, file: string) {
  const raw = fs.readFileSync(path.join(dir, file), 'utf8');
  const { data, content } = matter(raw);
  const placeholder = data.placeholder === true;

  it('has complete frontmatter', () => {
    expect(String(data.title || '').length, 'title').toBeGreaterThan(10);
    expect(String(data.description || '').length, 'description length').toBeGreaterThanOrEqual(110);
    expect(String(data.description || '').length, 'description length').toBeLessThanOrEqual(180);
    expect(String(data.date || '')).toMatch(/^\d{4}-\d{2}-\d{2}/);
    expect(data.author).toBe('james-turner');
  });

  it('contains no em or en dashes', () => {
    expect(raw).not.toMatch(new RegExp('[\\u2013\\u2014]'));
  });

  it('has at least 3 internal links', () => {
    expect(internalLinkCount(content), 'internal links').toBeGreaterThanOrEqual(3);
  });

  it('starts headings at H2 (the template owns the H1)', () => {
    expect(content).not.toMatch(/^#\s/m);
  });

  if (!placeholder) {
    it('meets the substance bar (900+ words; placeholder: true relaxes this)', () => {
      expect(countWords(content), 'word count').toBeGreaterThanOrEqual(900);
    });
  } else {
    it('placeholder still carries enough copy to be useful (250+ words)', () => {
      expect(countWords(content), 'word count').toBeGreaterThanOrEqual(250);
    });
  }

  return { data, content };
}

for (const collection of ['blog', 'guides'] as const) {
  const dir = path.join(CONTENT, collection);
  describe(`${collection} content`, () => {
    for (const file of mdxFiles(dir)) {
      describe(file, () => {
        const { data, content } = commonChecks(dir, file);

        it('has a valid category and 3+ FAQ items', () => {
          expect(isCategory(String(data.category)), `category: ${data.category}`).toBe(true);
          expect(Array.isArray(data.faq) && data.faq.length >= 3, 'faq with 3+ items').toBe(true);
        });

        it('has no visible [JAMES: ...] markers (published content)', () => {
          expect(content.includes('[JAMES:'), 'visible marker').toBe(false);
        });
      });
    }
  });
}

describe('systems content', () => {
  const dir = path.join(CONTENT, 'systems');

  it('has one MDX body per system slug', () => {
    const slugs = mdxFiles(dir).map((f) => f.replace(/\.mdx$/, ''));
    for (const slug of SYSTEM_SLUGS) {
      expect(slugs, `missing content/systems/${slug}.mdx`).toContain(slug);
    }
  });

  for (const file of mdxFiles(dir)) {
    describe(file, () => {
      const { content } = commonChecks(dir, file);
      it('has no visible [JAMES: ...] markers (published content)', () => {
        expect(content.includes('[JAMES:'), 'visible marker').toBe(false);
      });
    });
  }
});

// Drafts: never rendered, must keep the human gate marker.
const draftsDir = path.join(CONTENT, 'drafts');
const draftFiles = mdxFiles(draftsDir);
if (draftFiles.length > 0) {
  describe('pipeline drafts', () => {
    for (const file of draftFiles) {
      describe(file, () => {
        const raw = fs.readFileSync(path.join(draftsDir, file), 'utf8');
        it('keeps the human gate: [JAMES: ...] marker present', () => {
          expect(raw).toMatch(/\[JAMES:/);
        });
        it('contains no em or en dashes', () => {
          expect(raw).not.toMatch(new RegExp('[\\u2013\\u2014]'));
        });
      });
    }
  });
}
