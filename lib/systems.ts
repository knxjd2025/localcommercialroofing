// Roof system registry and the cross-section layers data contract.
//
// SYSTEM DATA CONTRACT (downstream agents edit data + MDX, not this file,
// unless adding a brand-new system slug to SYSTEM_SLUGS):
//   data/systems/<slug>.json    Structured data: layers for the cross-section
//                               SVG, datasheet specs, sheet code.
//   content/systems/<slug>.mdx  Long-form body (frontmatter contract in
//                               lib/content.ts).
//
// data/systems/<slug>.json shape:
// {
//   "slug": "tpo",
//   "name": "TPO (Thermoplastic Polyolefin)",
//   "shortName": "TPO",
//   "sheetCode": "LCO-TPO-01",           unique, shows in the drawing title block
//   "assembly": "one-line description of the drawn assembly",
//   "layers": [                           TOP layer first (weathering surface
//     {                                   down to structure), 3 to 8 layers
//       "n": 1,                           stack position, 1 = top, sequential
//       "label": "TPO membrane",          layer schedule name
//       "material": "60 mil TPO, heat welded seams",   schedule spec column
//       "thickness": "60 mil",            nominal thickness display string
//       "role": "membrane",               one of LAYER_ROLES, drives the
//                                         drawing fill + hatch treatment
//       "weight": 0.8,                    relative drawn thickness, 0.3 to 3
//       "fill": "#3A4449"                 optional hex override (e.g. black EPDM)
//     }, ...
//   ],
//   "specs": {
//     "serviceLifeYears": [15, 25],
//     "installedCostPerSqFt": [6.5, 12],  replacement, planning range
//     "seams": "Hot air welded",
//     "attachment": "Mechanically attached or fully adhered",
//     "surface": "White, reflective",
//     "bestFor": "...",
//     "watchFor": "..."
//   }
// }

import fs from 'fs';
import path from 'path';

export const LAYER_ROLES = [
  'membrane',
  'coating',
  'surfacing',
  'ply',
  'coverboard',
  'insulation',
  'vapor-retarder',
  'deck',
] as const;

export type LayerRole = (typeof LAYER_ROLES)[number];

export interface SystemLayer {
  n: number;
  label: string;
  material: string;
  thickness: string;
  role: LayerRole;
  weight: number;
  fill?: string;
}

export interface SystemSpecs {
  serviceLifeYears: [number, number];
  installedCostPerSqFt: [number, number];
  seams: string;
  attachment: string;
  surface: string;
  bestFor: string;
  watchFor: string;
}

export interface RoofSystem {
  slug: string;
  name: string;
  shortName: string;
  sheetCode: string;
  assembly: string;
  layers: SystemLayer[];
  specs: SystemSpecs;
}

// Canonical order for nav, footer, home drawing index, and sitemap.
export const SYSTEM_SLUGS = [
  'tpo',
  'epdm',
  'pvc',
  'modified-bitumen',
  'built-up',
  'metal',
  'coatings',
] as const;

export type SystemSlug = (typeof SYSTEM_SLUGS)[number];

const DATA_DIR = path.join(process.cwd(), 'data', 'systems');

let systemCache: Map<string, RoofSystem> | null = null;

function loadAll(): Map<string, RoofSystem> {
  if (systemCache) return systemCache;
  systemCache = new Map();
  for (const slug of SYSTEM_SLUGS) {
    const file = path.join(DATA_DIR, `${slug}.json`);
    const raw = JSON.parse(fs.readFileSync(file, 'utf8')) as RoofSystem;
    systemCache.set(slug, raw);
  }
  return systemCache;
}

export function getAllSystems(): RoofSystem[] {
  const map = loadAll();
  return SYSTEM_SLUGS.map((slug) => map.get(slug)!);
}

export function getSystem(slug: string): RoofSystem | undefined {
  return loadAll().get(slug);
}

export function systemPath(slug: string): string {
  return `/systems/${slug}/`;
}
