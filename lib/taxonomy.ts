// Content taxonomy. Blog and guide MDX frontmatter must use one of these
// category slugs; the QA test in lib/content.test.ts enforces it.

export const CATEGORIES = {
  systems: 'Roof Systems',
  costs: 'Costs and Budgeting',
  'maintenance-repair': 'Maintenance and Repair',
  'insurance-claims': 'Insurance and Claims',
  procurement: 'Hiring and Proposals',
  'asset-management': 'Roof Asset Management',
} as const;

export type CategorySlug = keyof typeof CATEGORIES;

export function isCategory(value: string): value is CategorySlug {
  return Object.prototype.hasOwnProperty.call(CATEGORIES, value);
}
