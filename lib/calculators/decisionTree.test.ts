import fs from 'fs';
import path from 'path';
import { describe, expect, it } from 'vitest';
import { validateTree, type DecisionTree } from './decisionTree';

const treePath = path.join(process.cwd(), 'data', 'repair-restore-replace.json');
const tree = JSON.parse(fs.readFileSync(treePath, 'utf8')) as DecisionTree;

describe('repair-restore-replace decision tree', () => {
  it('is structurally valid: all references exist, all paths terminate, no cycles', () => {
    expect(validateTree(tree)).toEqual([]);
  });

  it('covers all four verdicts', () => {
    const verdicts = new Set(Object.values(tree.outcomes).map((o) => o.verdict));
    expect(verdicts).toEqual(new Set(['repair', 'restore', 'replace', 'assess']));
  });

  it('keeps outcome copy substantial enough to be useful', () => {
    for (const outcome of Object.values(tree.outcomes)) {
      expect(outcome.summary.length).toBeGreaterThan(120);
      expect(outcome.budgetNote.length).toBeGreaterThan(40);
    }
  });

  it('contains no em or en dashes', () => {
    const raw = fs.readFileSync(treePath, 'utf8');
    expect(raw).not.toMatch(new RegExp('[\\u2013\\u2014]'));
  });
});
