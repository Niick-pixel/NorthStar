import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { ALL_PAGES, SECTIONS, TOOLS, canonicalPath, sectionFor, viewsFor } from './nav';

// v0.67 The new map: at most 5 tabs a section, one home for each page, and every old address still opens.
const routes = new Set([...readFileSync('src/main.tsx', 'utf8').matchAll(/path: '([^']+)'/g)].map((m) => m[1]!));

describe('the 26-screen map', () => {
  it('no section has more than 5 tabs, and there are 26 screens in all', () => {
    for (const s of SECTIONS) expect(s.pages.length, s.id).toBeLessThanOrEqual(5);
    expect(SECTIONS.reduce((n, s) => n + s.pages.length, 0) + 1).toBe(26); // + the Tools window
  });

  it('every tab and view has a route', () => {
    const all = [...SECTIONS.flatMap((s) => s.pages.flatMap((p) => [p, ...(p.views ?? [])])), ...TOOLS.views!];
    expect(all.map((p) => p.to).filter((to) => !routes.has(to))).toEqual([]);
  });

  it('a tab with views starts with its own page, and each page lives in exactly one place', () => {
    const seen = new Map<string, number>();
    for (const s of SECTIONS) for (const p of s.pages) {
      if (p.views) expect(p.views[0]!.to).toBe(p.to);
      for (const to of new Set([p.to, ...(p.views ?? []).map((x) => x.to)])) seen.set(to, (seen.get(to) ?? 0) + 1);
    }
    expect([...seen].filter(([, n]) => n > 1)).toEqual([]);
  });

  it('old pages keep their address and highlight the tab they moved into', () => {
    expect(sectionFor('/big-buys')?.id).toBe('budget');
    expect(canonicalPath('/big-buys')).toBe('/goals');
    expect(canonicalPath('/tasa-cero')).toBe('/reports/statements');
    expect(sectionFor('/tasa-cero')?.id).toBe('debts');
    expect(sectionFor('/reports/net-worth')?.id).toBe('wealth');
    expect(viewsFor('/funds').map((v) => v.to)).toEqual(['/goals', '/funds', '/big-buys', '/plan/yearly']);
    expect(viewsFor('/wealth/warranties')).toBe(TOOLS.views);
    expect(viewsFor('/reports')).toEqual([]);
  });

  it('search still finds every old page by its old name', () => {
    const labels = ALL_PAGES.map((p) => p.label);
    for (const old of ['Big buys', 'Funds', 'Yearly costs', 'Tasa Cero', 'Find & edit', 'Rules', 'Crossover', 'Warranties', 'Calculators', 'Subscriptions', 'Journal', 'Income'])
      expect(labels, old).toContain(old);
  });
});
