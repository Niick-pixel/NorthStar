import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';

// v0.66 One radius scale (tokens.css): every border-radius is a token (--r-pill, --r-window, --r-card, --r-field,
// --r-inset, --r-small, or the kit card's --r), a full pill or circle, 0 / inherit, or a micro radius ≤ 6px on a
// tiny mark (a bar end, a dot, a keycap). The kit's own files and the vendored library are exempt.
function cssFiles(dir: string): string[] {
  return readdirSync(dir).flatMap((f) => {
    const p = join(dir, f);
    if (statSync(p).isDirectory()) return p === join('src', 'components') ? [] : cssFiles(p);
    return p.endsWith('.css') && !/lg[\\/](glass|glass-cards)\.css$/.test(p) ? [p] : [];
  });
}
const OK_PART = /^(var\(--r(-pill|-window|-card|-field|-inset|-small)?\)|999px|99px|9999px|50%|100%|0|0px|inherit|[0-6](\.\d+)?px|calc\(var\(--r-[a-z]+\)\s*-\s*\d+px\))$/;

describe('one radius scale', () => {
  it('every border-radius uses the scale', () => {
    const bad: string[] = [];
    for (const p of cssFiles('src')) {
      const css = readFileSync(p, 'utf8').replace(/\/\*[\s\S]*?\*\//g, '');
      for (const m of css.matchAll(/border-radius\s*:\s*([^;}]+)/g)) {
        const v = m[1]!.replace('!important', '').trim();
        const parts = v.match(/calc\([^)]*\)|var\([^)]*\)|\S+/g) ?? [];
        if (!parts.every((x) => OK_PART.test(x))) bad.push(`${p}: ${v}`);
      }
    }
    expect(bad).toEqual([]);
  });

  it('the scale is concentric: an inset = card − 8px, a card = window − 8px', () => {
    const t = readFileSync('src/design/tokens.css', 'utf8');
    const px = (name: string) => Number(new RegExp(`--r-${name}:\\s*calc\\((\\d+)px`).exec(t)![1]);
    expect(px('card') - px('inset')).toBe(8);
    expect(px('window') - px('card')).toBe(8);
  });
});
