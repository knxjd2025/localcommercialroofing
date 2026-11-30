// Credential claims guard. Best Roofing Now holds exactly one manufacturer
// credential: CertainTeed ShingleMaster. It is not GAF certified, not GAF
// Master Elite, not Owens Corning Preferred or Platinum, and not CertainTeed
// SELECT ShingleMaster. Claiming a credential we do not hold is false
// advertising, so this test fails if site source or content says that Best
// Roofing Now or James Turner holds one of them.
//
// Two shapes count as a self-claim:
// 1. A sentence that pairs the credential with us: the company or owner by
//    name, or a first-person claim ("we are", "our crews", "our <credential>").
//    A negation between us and the credential ("We are not GAF certified.")
//    is a truthful disclaimer and passes.
// 2. A badge: the credential standing on its own as a label, list item, string,
//    or sentence fragment ("<li>GAF Master Elite</li>"), with nothing that
//    explains it. On our own site a bare badge reads as our credential.
//
// Educational mentions are fine ("GAF Master Elite is the top GAF tier",
// "Should my roofer be GAF certified?"). To restore a claim, first confirm it
// on the manufacturer's own directory, then update this test.

import fs from 'fs';
import path from 'path';
import { describe, expect, it } from 'vitest';

const ROOT = process.cwd();
const SCAN_DIRS = ['app', 'components', 'lib', 'content', 'data'];
const SCAN_EXT = /\.(ts|tsx|js|jsx|mjs|md|mdx|json)$/;

const OC = '(?:Owens[-\\s]+Corning|\\bOC\\b)';
const CREDENTIALS: RegExp[] = [
  /GAF[-\s]+Master(?:[-\s]+Elite)?/gi,
  /Master[-\s]+Elite/gi,
  // "GAF certified", "GAF factory-certified", "GAF and Owens Corning certified"
  /\bGAF\b(?:[-\s]+[\w&]+){0,3}?[-\s]+certified\b/gi,
  // "certified GAF installer", "certified by GAF", "certifications from GAF and Owens Corning"
  /\bcertifi(?:ed|cations?)\b[^.!?\n]{0,40}?\b(?:GAF|Owens[-\s]+Corning)\b/gi,
  // "Owens Corning Preferred", "Owens Corning Roofing Preferred Contractor", "OC Platinum"
  new RegExp(`${OC}(?:[-\\s]+Roofing)?[-\\s]+(?:Platinum|Preferred|certified)`, 'gi'),
  // "Preferred Contractor for Owens Corning"
  new RegExp(`\\b(?:Platinum|Preferred)[-\\s]+Contractors?\\b[^.!?\\n]{0,30}?${OC}`, 'gi'),
  /Platinum[-\s]+Preferred/gi,
  /SELECT[-\s]+ShingleMaster/gi,
  /CertainTeed[-\s]+SELECT/gi,
];

// Who "us" is. Names always count. First-person words count only as a claim
// ("we are", "our crews"), so "Should my roofer be GAF certified?" and code
// identifiers do not.
const SELF = new RegExp(
  [
    'Best\\s+Roofing\\s+Now',
    '\\bBRN\\b',
    'James\\s+Turner',
    'AUTHOR\\.(?:name|company)',
    "\\bwe(?:['\\u2019]re|['\\u2019]ve|\\s+(?:are|hold|carry|have|maintain|earned|became|remain))\\b",
    "\\bI(?:['\\u2019]m|\\s+(?:am|hold|carry|have|earned))\\b",
    '\\b(?:our|my)\\s+(?:company|team|crews?|roofers|installers|technicians|firm|business|certifications?|credentials?)\\b',
  ].join('|'),
  'gi',
);
// "our GAF Master Elite status", "As a GAF Master Elite contractor, we ..."
const POSSESSIVE_BEFORE = /\b(?:our|my)\s+(?:own\s+)?$/i;
const AS_A_BEFORE = /\bas\s+an?\s+(?:[\w-]+\s+){0,2}$/i;
const FIRST_PERSON = /\b(?:we|our|us)\b/i;
const NEGATION = /\b(?:not|never|no\s+longer|neither|nor)\b|n['’]t\b/i;

// Sentence boundaries: end punctuation, blank lines, statement ends, the start
// of a "key:" line (frontmatter and object fields are separate statements, so
// an author field does not pair with a title), and string quotes (apostrophes
// inside words are not quotes).
const SENTENCE_BREAK =
  /[.!?]["')\]]*(?:\s|$)|\n\s*\n|;[ \t]*\n|\n(?=\s*(?:-\s+)?["']?[\w-]+["']?\s*:(?:\s|$))|(?<!\w)["'`]|["'`](?!\w)/g;
// Inside a sentence, a badge is also bounded by tags, braces, table pipes, and
// line breaks that do not continue running prose.
const BADGE_BREAK = /<[^>\n]*>|[{}|]|\n(?!\s*\w)|(?<![\w,][ \t]*)\n/g;
const BADGE_LEAD = /^(?:(?:an?|the|and|proud|official|authorized|certified|factory)[-\s]+)+/i;
// Words that turn a leading credential into an explanation, not a badge.
const EXPLAINER =
  /\b(?:is|are|was|were|means?|refers?|requires?|can|could|may|must|should|will|would|do|does|has|have|offers?|vs|versus|or|contractors|roofers|installers|companies|programs?|tiers?|levels?|requirements?|warrant(?:y|ies))\b|[:?]/i;
const BADGE_MAX_WORDS = 8;

// Files allowed to pair the terms with us, and why. Paths are repo-relative.
const ALLOWED = new Set(
  [
    'lib/credential-claims.test.ts', // this file
  ].map((p) => p.split('/').join(path.sep)),
);

function walk(dir: string, out: string[] = []): string[] {
  if (!fs.existsSync(dir)) return out;
  for (const name of fs.readdirSync(dir)) {
    const full = path.join(dir, name);
    if (fs.statSync(full).isDirectory()) walk(full, out);
    else if (SCAN_EXT.test(name)) out.push(full);
  }
  return out;
}

function split(text: string, breaks: RegExp, offset = 0): { start: number; text: string }[] {
  const parts: { start: number; text: string }[] = [];
  let from = 0;
  for (const m of text.matchAll(breaks)) {
    const index = m.index ?? 0;
    parts.push({ start: offset + from, text: text.slice(from, index) });
    from = index + m[0].length;
  }
  parts.push({ start: offset + from, text: text.slice(from) });
  return parts;
}

function credentialsIn(text: string): { start: number; end: number }[] {
  return CREDENTIALS.flatMap((re) =>
    [...text.matchAll(re)].map((m) => ({ start: m.index ?? 0, end: (m.index ?? 0) + m[0].length })),
  );
}

// True when the sentence pairs the credential at [start, end) with us.
function pairsWithUs(sentence: string, start: number): boolean {
  const before = sentence.slice(0, start);
  if (POSSESSIVE_BEFORE.test(before)) return true;
  if (AS_A_BEFORE.test(before) && FIRST_PERSON.test(sentence)) return true;
  const selves = [...sentence.matchAll(SELF)];
  if (selves.length === 0) return false;
  const lastBefore = selves.filter((m) => (m.index ?? 0) + m[0].length <= start).pop();
  if (!lastBefore) return true;
  const between = before
    .slice((lastBefore.index ?? 0) + lastBefore[0].length)
    .replace(/\bnot\s+(?:only|just)\b/gi, '');
  return !NEGATION.test(between);
}

// True when the unit is a credential standing alone as a label.
function isBadge(unit: string): boolean {
  if (/^\s*#{1,6}\s/.test(unit)) return false; // markdown heading: a section title
  const label = unit
    .replace(/^[^A-Za-z]+/, '')
    .replace(/^[\w-]+\s*:\s+/, '')
    .replace(BADGE_LEAD, '');
  const matches = credentialsIn(label);
  if (!matches.some((m) => m.start === 0)) return false;
  let rest = label;
  for (const re of CREDENTIALS) rest = rest.replace(re, ' ');
  if (EXPLAINER.test(rest)) return false;
  return (rest.match(/[A-Za-z]+/g) ?? []).length <= BADGE_MAX_WORDS;
}

function findSelfClaims(text: string): { line: number; sentence: string }[] {
  const found = new Map<string, { line: number; sentence: string }>();
  const add = (index: number, sentence: string) => {
    const line = text.slice(0, index).split('\n').length;
    const clean = sentence.replace(/\s+/g, ' ').trim();
    found.set(`${line}:${clean}`, { line, sentence: clean });
  };
  for (const sentence of split(text, SENTENCE_BREAK)) {
    for (const m of credentialsIn(sentence.text)) {
      if (pairsWithUs(sentence.text, m.start)) add(sentence.start + m.start, sentence.text);
    }
    for (const unit of split(sentence.text, BADGE_BREAK, sentence.start)) {
      if (isBadge(unit.text)) add(unit.start + unit.text.search(/\S/), unit.text);
    }
  }
  return [...found.values()].sort((a, b) => a.line - b.line);
}

describe('manufacturer credential claims', () => {
  it('flags self-claims of credentials we do not hold', () => {
    const claims = [
      'Best Roofing Now is a GAF Master Elite contractor.',
      'James Turner is GAF certified.',
      'We are an Owens Corning Platinum Preferred contractor.',
      'Our crews are Owens Corning Preferred.',
      'Best Roofing Now holds the CertainTeed SELECT ShingleMaster credential.',
      "certifications: ['GAF Master Elite', 'CertainTeed ShingleMaster'],",
      'As a GAF Master Elite\ncontractor, Best Roofing Now\nbacks every roof.',
      'As a GAF Master Elite contractor, we back every roof.',
      'Best Roofing Now is an Owens Corning Roofing Preferred Contractor.',
      'We are a Preferred Contractor for Owens Corning.',
      'Best Roofing Now is an OC Platinum contractor.',
      'Best Roofing Now is a certified GAF installer.',
      'James Turner, owner of Best Roofing Now, holds certifications from GAF and Owens Corning.',
      'Not only is Best Roofing Now not just licensed, it is GAF Master Elite.',
      "We don't cut corners, and we are GAF certified.",
    ];
    for (const claim of claims) {
      expect(findSelfClaims(claim), claim).not.toEqual([]);
    }
  });

  it('flags badge-style credentials with no self word nearby', () => {
    const badges = [
      '<li>GAF Master Elite</li>',
      '<h1>{site.name}</h1>\n<p>GAF Master Elite contractor serving Charlotte</p>',
      '<p>\n  GAF Master Elite contractor serving Charlotte\n</p>',
      'Best Roofing Now. GAF Master Elite. Owens Corning Preferred.',
      "const badges = [\n  'Licensed and insured',\n  'GAF Master Elite',\n];",
      'badges:\n  - GAF Certified\n  - Owens Corning Platinum Preferred Contractor',
      '<Badge label="Owens Corning Preferred Contractor" />',
    ];
    for (const badge of badges) {
      expect(findSelfClaims(badge), badge).not.toEqual([]);
    }
  });

  it('allows educational mentions and the credential we do hold', () => {
    const fine = [
      'GAF Master Elite is the top tier of the GAF contractor program.',
      'A GAF certified installer is required for the NDL warranty. We explain the tiers below.',
      'Owens Corning Platinum Preferred contractors can offer the Platinum warranty.',
      'Best Roofing Now is a CertainTeed ShingleMaster contractor.',
      'SELECT ShingleMaster is the highest CertainTeed credential.',
      'Should my roofer be GAF certified?',
      "const note = 'GAF Master Elite is a tier'\nexport const our = 1;",
      '---\ntitle: What GAF Master Elite means\nauthor: James Turner\n---',
      "---\ntitle: 'What GAF Master Elite means'\nauthor: 'james-turner'\n---",
      '## GAF Master Elite\n\nThe top tier of the GAF contractor program.',
      'We are not GAF certified.',
      'Best Roofing Now is not a GAF Master Elite contractor and does not hold Owens Corning Preferred status.',
      "We aren't an Owens Corning Roofing Preferred Contractor.",
    ];
    for (const text of fine) {
      expect(findSelfClaims(text), text).toEqual([]);
    }
  });

  it('makes no false credential claim in app, components, lib, content, or data', () => {
    const violations: string[] = [];
    for (const dir of SCAN_DIRS) {
      for (const file of walk(path.join(ROOT, dir))) {
        const rel = path.relative(ROOT, file);
        if (ALLOWED.has(rel)) continue;
        for (const { line, sentence } of findSelfClaims(fs.readFileSync(file, 'utf8'))) {
          violations.push(`${rel}:${line}: ${sentence.slice(0, 200)}`);
        }
      }
    }
    expect(violations).toEqual([]);
  });
});
