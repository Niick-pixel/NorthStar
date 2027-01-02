# src/app/: the shell and app-wide state

The frame around every page (top bar, window strip, bottom-left tools, Today drawer), the big shared windows (Add
a movement, search, Theme studio, tour) and the hooks every page uses (ledger, prefs, theme).

## Read for each job

| Job | Read | Also |
|---|---|---|
| Top bar, icon row, section tabs, page frame | `Shell.tsx`, `ShellParts.tsx` | `design/layout.css`, `docs/DESIGN_RULES.md` |
| Sections, tabs, views, which tab is lit, Tools, optional Inventory | `nav.ts` (`SECTIONS`, `TOOLS`, `viewsFor`, `ALIASES` built from views), `ShellParts.tsx` (`HeadViews`, `useSections`) | `nav.test.ts`, `i18n/en.ts` `page.` and `view.` keys |
| Add a movement (kinds, split, items, any order) | `QuickAdd.tsx` | `app/shell.css` (`.qa-*`), `db/repo.ts` |
| Search / command palette (Ctrl K) | `CommandPalette.tsx` | `nav.ts` `ALL_PAGES` |
| Bell and notifications | `Notifications.tsx`, `reminders.ts`, `useRecurring.ts` | |
| $⇄₡ converter | `FxCalc.tsx`, `fx.ts` | `fx/rates.ts` |
| Privacy (hide amounts) | `Privacy.tsx` | `lib/money.ts` `priv()` |
| Theme, mode, accent, Looks | `theme.tsx`, `ThemeStudio.tsx` | `design/accent.ts`, `design/themes.css` |
| Window buttons (desktop) | `WindowFrame.tsx` | `src-tauri/` |
| The ledger every page reads | `data.ts` (`useLedger`), `ledgerCore.ts` (the `Ledger` type) | `domain/ledger.ts` |
| Synced preferences | `prefs.ts` | `domain/prefs.ts` |
| Local-only settings (localStorage) | `persist.ts` | |
| Lock screen / PIN | `LockGate.tsx`, `lock.ts` | `routes/LockPanel.tsx` |
| Payday routine | `PaydayRoutine.tsx` | `domain/payday.ts` |
| BAC e-mail alerts status | `bankalerts.tsx` | `src-tauri/src/mail.rs` |
| Coach hook for pages | `coach.tsx` | `coach/` |
| Background engine status (desktop) | `engine.ts` | `src-tauri/src/engine.rs` |
| Update banner, "Report a problem" | `UpdateBanner.tsx`, `report.ts` | `sync/updater.ts` |
| Guided tour | `Tour.tsx` | |

## Skip

- `Tour.tsx`, `report.ts`, `investment.ts` unless the job names them.
- `shell.css` is long: search it for the class you need.
- `QuickAdd.tsx` is large: search it for the part (e.g. `splitWith`, `items`, `pickCategory`).

## Rules for this folder

- The centered layout has **one** `SectionTabs`, owned by the shell and moved into each page header. Never render
  it inside a page.
- At most 6 glass pieces on screen, and one tinted button (+ Add). See `docs/DESIGN_RULES.md` rule 4.
- Never call `getBoundingClientRect` during render (FxCalc, the bell and InfoTip did, costing 484 ms per switch).
- Add a movement only fills the form from pasted alerts; saving is always the user's click.
