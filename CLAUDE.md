# Northstar Economy

A local-first personal finance app for Costa Rica (CRC and USD, quincenas, aguinaldo, BAC / BCR / BN alerts,
Tasa Cero), with a "liquid glass" look. It replaces a hand-built Excel workbook.
- **Stack:** React 19 + TypeScript + Vite + Tailwind v4, Dexie (IndexedDB), motion, recharts.
- **Runs as:** a Windows app (Tauri 2, `src-tauri/`) and as an iPhone PWA. Both share data through an
  encrypted vault on OneDrive.

**Read only what the job needs.** Start from the table below, open that folder's `CONTEXT.md`, and stop once you
have enough. Never read `node_modules/`, `dist/`, `test-results/`, `src-tauri/target/` or `vite.log`.

## Which file to open for which job

| You want to… | Open |
|---|---|
| Find your way around `src/` | `src/CONTEXT.md` |
| Fix a wrong number (balance, total, budget, debt) | `src/domain/CONTEXT.md` |
| Change what a page shows or how it's laid out | `src/routes/CONTEXT.md` |
| Top bar, Add a movement, search, bell, theme, navigation | `src/app/CONTEXT.md` |
| Colours, glass, radii, motion, switches | `src/design/CONTEXT.md`, then **`docs/DESIGN_RULES.md`** |
| A Coach alert, the Checkup, challenges | `src/coach/CONTEXT.md` |
| Tables, saving, the Windows database | `src/db/CONTEXT.md` |
| Sync, backup, OneDrive, encryption, updates | `src/sync/CONTEXT.md` |
| Import a workbook, CSV/OFX or card PDF | `src/import/CONTEXT.md` |
| English / Spanish text, a new page name | `src/i18n/CONTEXT.md` |
| The Windows window, tray, Gmail alerts, installer | `src-tauri/CONTEXT.md` |
| End-to-end tests and fixtures | `e2e/CONTEXT.md` |
| A feature's intent, spec or history | `docs/CONTEXT.md` |

## Rules for every job

1. **The repo is public.** Only fictional data in code, tests, fixtures and screenshots. Never commit personal
   workbooks (`private/` and `*.xlsx` are ignored), signing keys, or the owner's names, emails or card digits.
2. **Money is whole céntimos** (`src/lib/money.ts`). Any total across accounts, debts, cards or funds converts each
   amount with `l.toCRC(amount, currency)` first.
3. **One source of truth.** Every balance comes from the opening balance plus movements (`useLedger()` in
   `src/app/data.ts`). Never store a second copy of a figure.
4. **Privacy mode:** `formatMoney` hides amounts; any amount written by hand must go through `priv()`.
5. **Never read layout during render** (`getBoundingClientRect` in a component body). Measure in an effect or only
   while open.
6. **Every new page** needs a `page.<path>` key in both `src/i18n/en.ts` and `es.ts` (a test compares them with
   `src/app/nav.ts`).
7. **Before any style or glass change**, read `docs/DESIGN_RULES.md` and don't undo its rules.

## Commands

```bash
npm run dev            # http://localhost:5173
npx tsc -b             # types
npx vitest run         # unit tests (src/**/*.test.ts)
npx vite build         # production build
npx playwright test --reporter=line --trace off   # e2e (needs a build)
```

## Release

1. Bump the version in `package.json`, `package-lock.json` (two places), `src-tauri/Cargo.toml` and
   `src-tauri/Cargo.lock`.
2. Run the four checks above.
3. Commit on the working branch, merge `origin/main` with `-s ours`, push, and open a PR to `main`.
4. CI (`.github/workflows/release.yml`) builds and signs the Windows installer.
5. Commits carry no model names.
