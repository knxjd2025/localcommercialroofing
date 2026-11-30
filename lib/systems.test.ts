import { describe, expect, it } from 'vitest';
import { LAYER_ROLES, SYSTEM_SLUGS, getAllSystems, getSystem } from './systems';

describe('system data files', () => {
  it('loads all seven systems in canonical order', () => {
    const systems = getAllSystems();
    expect(systems).toHaveLength(SYSTEM_SLUGS.length);
    expect(systems.map((s) => s.slug)).toEqual([...SYSTEM_SLUGS]);
  });

  for (const slug of SYSTEM_SLUGS) {
    describe(slug, () => {
      const system = getSystem(slug)!;

      it('has identity fields and a unique sheet code', () => {
        expect(system.slug).toBe(slug);
        expect(system.name.length).toBeGreaterThan(2);
        expect(system.shortName.length).toBeGreaterThan(1);
        expect(system.sheetCode).toMatch(/^LCO-[A-Z]+-\d{2}$/);
        expect(system.assembly.length).toBeGreaterThan(10);
      });

      it('has 3 to 8 layers, sequentially numbered from 1, valid roles and weights', () => {
        expect(system.layers.length).toBeGreaterThanOrEqual(3);
        expect(system.layers.length).toBeLessThanOrEqual(8);
        system.layers.forEach((layer, i) => {
          expect(layer.n).toBe(i + 1);
          expect(LAYER_ROLES).toContain(layer.role);
          expect(layer.weight).toBeGreaterThanOrEqual(0.3);
          expect(layer.weight).toBeLessThanOrEqual(3);
          expect(layer.label.length).toBeGreaterThan(2);
          expect(layer.material.length).toBeGreaterThan(2);
          expect(layer.thickness.length).toBeGreaterThan(0);
          if (layer.fill) expect(layer.fill).toMatch(/^#[0-9A-Fa-f]{6}$/);
        });
      });

      it('bottom layer is the deck (except nothing floats above the membrane top)', () => {
        const last = system.layers[system.layers.length - 1];
        expect(last.role).toBe('deck');
      });

      it('has ordered spec ranges and complete datasheet strings', () => {
        const { specs } = system;
        expect(specs.serviceLifeYears[0]).toBeLessThan(specs.serviceLifeYears[1]);
        expect(specs.installedCostPerSqFt[0]).toBeLessThan(specs.installedCostPerSqFt[1]);
        expect(specs.installedCostPerSqFt[0]).toBeGreaterThan(0);
        for (const field of ['seams', 'attachment', 'surface', 'bestFor', 'watchFor'] as const) {
          expect(specs[field].length, field).toBeGreaterThan(5);
        }
      });
    });
  }

  it('sheet codes are unique across systems', () => {
    const codes = getAllSystems().map((s) => s.sheetCode);
    expect(new Set(codes).size).toBe(codes.length);
  });
});
