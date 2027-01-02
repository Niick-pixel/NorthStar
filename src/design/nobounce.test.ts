import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { SPRING } from './motion';

// v0.65 "Nothing bounces": no control swells or squashes under the pointer, no easing overshoots, and every spring
// is critically damped. The kit's own files are never edited; adapter.css overrides their press squash.
const KIT = new Set(['glass.css', 'glass-cards.css']);
function cssFiles(dir: string): string[] {
  return readdirSync(dir).flatMap((f) => {
    const p = join(dir, f);
    if (statSync(p).isDirectory()) return f === 'components' && dir.endsWith('src') ? [] : cssFiles(p);
    return p.endsWith('.css') && !(KIT.has(f) && dir.endsWith('lg')) ? [p] : [];
  });
}
const files = cssFiles('src').map((p) => ({ p, css: readFileSync(p, 'utf8').replace(/\/\*[\s\S]*?\*\//g, '') }));

describe('nothing bounces', () => {
  it('no rule scales anything on :hover or :active', () => {
    const bad: string[] = [];
    for (const { p, css } of files) {
      for (const m of css.matchAll(/([^{}]*:(?:hover|active)[^{}]*)\{([^}]*)\}/g)) {
        const scale = /transform\s*:\s*[^;]*scale\(\s*(?!1\s*\)|1\s*,\s*1\s*\))[\d.]/.exec(m[2]!);
        if (scale) bad.push(`${p}: ${m[1]!.trim().slice(0, 80)}`);
      }
    }
    expect(bad).toEqual([]);
  });

  it('no easing overshoots (cubic-bezier y outside 0…1)', () => {
    const bad: string[] = [];
    for (const { p, css } of files) {
      for (const m of css.matchAll(/cubic-bezier\(\s*([\d.]+)\s*,\s*([\d.-]+)\s*,\s*([\d.]+)\s*,\s*([\d.-]+)\s*\)/g)) {
        const y1 = Number(m[2]), y2 = Number(m[4]);
        if (y1 > 1 || y2 > 1 || y1 < 0 || y2 < 0) bad.push(`${p}: ${m[0]}`);
      }
    }
    expect(bad).toEqual([]);
  });

  it('every spring preset is critically damped', () => {
    for (const [name, s] of Object.entries(SPRING)) expect(s.damping, name).toBeGreaterThanOrEqual(2 * Math.sqrt(s.stiffness) - 0.5);
  });

  it('the kit press squash is overridden in adapter.css', () => {
    const adapter = readFileSync('src/design/lg/adapter.css', 'utf8');
    expect(adapter).toMatch(/:is\(button\.lg, a\.lg[^{]*:is\(:hover, :active, :has\(:active\)\)\s*\{\s*transform: none !important/);
  });
});
