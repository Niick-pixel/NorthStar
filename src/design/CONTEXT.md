# src/design/: the look

Glass, themes, wallpapers, layout grids, the liquid switches and the shared UI components.

**Before changing anything here, read `docs/DESIGN_RULES.md`** (glass rules, the three levels, speed limits,
colour with meaning). Don't undo its rules.

## What's here

| File / folder | What it is |
|---|---|
| `lg/` | The glass kit v2: `glass.js`, `glass.css`, `glass-cards.css` (MIT, **copied byte for byte, never edit**), `useGlass.ts` (the only way to make glass), `adapter.css` (our tuning, loaded last) |
| `glass.css` | Wallpapers, calm surfaces, selection pills |
| `layout.css` | Shell layout: top bar, icon row, section tabs, page grids, window strip |
| `studio.css` | Components: segmented, chips, section tabs, rows, more-on-scroll |
| `tokens.css`, `themes.css` | Colours, sizes and the palettes (light / dark per theme) |
| `animations.css`, `motion.ts` | Page slide-in; spring presets |
| `phone.css` | Phone layout and the bottom bar |
| `liquidSwitch.ts`, `LiquidRow.tsx` | The travelling selection pill of every switch (mark options `data-lq`) |
| `liquid.tsx` | Bridge to `components/liquid-glass` (`glassArrive`, slide-to-confirm) |
| `cardTint.ts` | Lines each card's soft wallpaper copy up with the wallpaper (no live blur) |
| `accent.ts` | `readableAccent`: keeps your accent at 4.5:1 on every theme |
| `components/` | `index.tsx` (cards, buttons, Segmented…), `ChipGroup.tsx`, `InfoTip.tsx`, `charts.tsx`, `insightCharts.tsx` |
| `wallpapers/` | Wallpaper images + their pre-blurred `-card` copies |

## Read for each job

| Job | Read |
|---|---|
| Colours or a theme | `tokens.css`, `themes.css` |
| Corner radii, control height, card heads, meaning tints | `tokens.css` scale, `radius.test.ts`, `components/ChoiceCards.tsx`; rules in `docs/DESIGN_RULES.md` (v0.66) |
| A card, button or segmented control | `components/index.tsx`, `studio.css` |
| Glass on a new floating piece | `lg/useGlass.ts`, `docs/DESIGN_RULES.md` rules 1–8 |
| Pill stuck / switch motion | `liquidSwitch.ts`, `LiquidRow.tsx` |
| Top bar sizes, page grid | `layout.css` |
| Press / hover feel (nothing bounces since v0.65) | `lg/adapter.css`, `nobounce.test.ts` |
| A new wallpaper | `glass.css`, `wallpapers/`, the "-card image" recipe in `docs/DESIGN_RULES.md` |
| Charts | `components/charts.tsx` (recharts) |

## Skip

- `lg/glass.js`, `lg/glass.css` and `lg/glass-cards.css`: vendored, long, never edited. Read `lg/glass.d.ts` for
  the API.
- `wallpapers/` (binary images).
- `adapter.css` and `layout.css` are long: search them for the selector you need.

## Rules for this folder

- No `backdrop-filter` outside the kit. No new glass pieces beyond rule 1. No card inside a card.
- Test every glass change: `glassDoctor()` ok, contrast ≥ 4.5:1, the filter count unchanged after 50 opens, in
  light and dark, with Reduce transparency and Plain.
- Nothing moves for long under or inside glass. Transform and opacity only.
