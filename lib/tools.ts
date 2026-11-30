// Registry for the tools. Adding a tool here puts it in the tools index,
// footer, home page, sitemap, and llms.txt automatically; the page itself
// lives at app/tools/<slug>/page.tsx (pattern documented in README).

export interface ToolDef {
  slug: string;
  name: string;
  short: string;
  status: 'live' | 'preview';
}

export const TOOLS: ToolDef[] = [
  {
    slug: 'flat-roof-cost-estimator',
    name: 'Flat Roof Cost Estimator',
    short: 'Budget range for a commercial roof replacement or recover by system, size, tear-off, and insulation.',
    status: 'live',
  },
  {
    slug: 'roof-lifecycle-budget-calculator',
    name: 'Roof Lifecycle Budget Calculator',
    short: 'Turn system, age, and condition into a maintain, restore, or replace budget timeline with annual reserves.',
    status: 'live',
  },
  {
    slug: 'repair-restore-replace',
    name: 'Repair vs Restore vs Replace',
    short: 'A short decision tree that tells you which conversation to have with your contractor, and why.',
    status: 'live',
  },
];

export function getToolBySlug(slug: string): ToolDef | undefined {
  return TOOLS.find((t) => t.slug === slug);
}

export function toolPath(slug: string): string {
  return `/tools/${slug}/`;
}
