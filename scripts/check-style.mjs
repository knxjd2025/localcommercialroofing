// Hard ecosystem rule: no em dashes and no en dashes anywhere in copy, code,
// content, data, or docs. This scans the repo and fails the build on any
// occurrence. Wired into prebuild so the rule survives every content run.

import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const SCAN_DIRS = ['app', 'components', 'lib', 'data', 'content', 'scripts', 'public'];
const SCAN_FILES = ['README.md', 'PROGRESS.md', 'DESIGN.md', '.env.example'];
const EXTENSIONS = new Set(['.ts', '.tsx', '.mdx', '.md', '.json', '.yml', '.yaml', '.css', '.mjs', '.txt', '.svg']);
const BANNED = new RegExp('[\\u2013\\u2014]');

const violations = [];

function scanFile(filePath) {
  const lines = fs.readFileSync(filePath, 'utf8').split('\n');
  lines.forEach((line, i) => {
    if (BANNED.test(line)) {
      violations.push(`${path.relative(ROOT, filePath)}:${i + 1}`);
    }
  });
}

function walk(dir) {
  if (!fs.existsSync(dir)) return;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (['node_modules', '.next', 'out', '.git'].includes(entry.name)) continue;
      walk(full);
    } else if (EXTENSIONS.has(path.extname(entry.name))) {
      scanFile(full);
    }
  }
}

for (const dir of SCAN_DIRS) walk(path.join(ROOT, dir));
for (const file of SCAN_FILES) {
  const full = path.join(ROOT, file);
  if (fs.existsSync(full)) scanFile(full);
}

if (violations.length) {
  console.error(`Em or en dash found in ${violations.length} place(s). Replace with commas, colons, periods, or parentheses:`);
  for (const v of violations) console.error(`  ${v}`);
  process.exit(1);
}
console.log('Style check passed: no em or en dashes.');
