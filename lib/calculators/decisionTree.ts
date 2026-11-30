// Generic decision-tree engine for JSON quiz tools (Manual quiz-engine pattern).
// The repair vs restore vs replace tree lives in data/repair-restore-replace.json;
// editing that file changes the tool with no code changes. The unit test
// validates the JSON: every next id exists, every path terminates in an outcome.

export interface TreeAnswer {
  label: string;
  next: string;
}

export interface TreeNode {
  question: string;
  help?: string;
  answers: TreeAnswer[];
}

export interface TreeOutcome {
  title: string;
  verdict: 'repair' | 'restore' | 'replace' | 'assess';
  summary: string;
  budgetNote: string;
}

export interface DecisionTree {
  start: string;
  nodes: Record<string, TreeNode>;
  outcomes: Record<string, TreeOutcome>;
}

export function isOutcomeRef(tree: DecisionTree, id: string): boolean {
  return Object.prototype.hasOwnProperty.call(tree.outcomes, id);
}

export function getNode(tree: DecisionTree, id: string): TreeNode | undefined {
  return tree.nodes[id];
}

export function getOutcome(tree: DecisionTree, id: string): TreeOutcome | undefined {
  return tree.outcomes[id];
}

// Validation: returns a list of problems, empty when the tree is sound.
export function validateTree(tree: DecisionTree): string[] {
  const problems: string[] = [];
  if (!tree.nodes[tree.start]) problems.push(`start node "${tree.start}" does not exist`);

  for (const [id, node] of Object.entries(tree.nodes)) {
    if (!node.question) problems.push(`node "${id}" has no question`);
    if (!node.answers || node.answers.length < 2) problems.push(`node "${id}" needs 2+ answers`);
    for (const answer of node.answers || []) {
      const target = answer.next;
      if (!tree.nodes[target] && !tree.outcomes[target]) {
        problems.push(`node "${id}" answer "${answer.label}" points to missing "${target}"`);
      }
    }
  }

  // Every path from start must reach an outcome without cycles.
  const visiting = new Set<string>();
  const safe = new Set<string>();
  function walk(id: string): boolean {
    if (tree.outcomes[id]) return true;
    if (safe.has(id)) return true;
    if (visiting.has(id)) {
      problems.push(`cycle detected at node "${id}"`);
      return false;
    }
    const node = tree.nodes[id];
    if (!node) return false;
    visiting.add(id);
    let ok = true;
    for (const answer of node.answers || []) {
      if (!walk(answer.next)) ok = false;
    }
    visiting.delete(id);
    if (ok) safe.add(id);
    return ok;
  }
  walk(tree.start);

  for (const [id, outcome] of Object.entries(tree.outcomes)) {
    if (!outcome.title || !outcome.summary) problems.push(`outcome "${id}" is missing copy`);
    if (!['repair', 'restore', 'replace', 'assess'].includes(outcome.verdict)) {
      problems.push(`outcome "${id}" has invalid verdict "${outcome.verdict}"`);
    }
  }

  return problems;
}
