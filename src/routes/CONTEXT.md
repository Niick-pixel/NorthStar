# src/routes/: one file per page

Each page reads `useLedger()` and calls pure functions from `domain/`. Pages don't compute balances themselves.
The routes are listed in `src/main.tsx`; sections, tabs and each tab's **views** are in `src/app/nav.ts` (v0.67: 26 screens, ≤ 5 tabs a section; a view keeps its own URL and the header shows its switch, `HeadViews`).

## Which file is which page (names differ!)

| Section → tab | URL | File |
|---|---|---|
| Home | `/` | `Dashboard.tsx` (+ `HomeMore.tsx`, `CardsWidget.tsx`, `TasaCeroStrip.tsx`) |
| Coach → Alerts · Checkup · Habits (Challenges, Journal) | `/coach…` | `Coach.tsx`, `coach/Checkup.tsx`, `coach/Challenges.tsx`, `coach/Journal.tsx` |
| Movements → Movements (All · Find & edit) | `/transactions`, `/find` | `Transactions.tsx`, `data/Finder.tsx` |
| Movements → To review (· Rules · Import statement · Since last time) | `/review-queue`… | `data/ReviewQueue.tsx`, `data/Rules.tsx`, `data/ImportStatement.tsx`, `data/PdfImport.tsx`, `data/SinceLastRun.tsx` |
| Movements → Bills (Calendar · Subscriptions) | `/calendar`, `/reports/subscriptions` | `Bills.tsx` (+ `BillsToConfirm.tsx`), `reports/Subscriptions.tsx` |
| Plan → Budget (· Targets · Where you overspend · Household; + Categories) | `/tracker`… | `Tracker.tsx`, `Categories.tsx`, `plan/Targets.tsx`, `WeakSpots.tsx`, `plan/Household.tsx` |
| Plan → Savings (Goals · Funds · Big buys · Yearly costs) | `/goals`, `/funds`, `/big-buys`, `/plan/yearly` | `Goals.tsx`, `Pots.tsx` (+ `FundActivity.tsx`, `FundMovesFix.tsx`), `BigBuys.tsx`, `plan/YearlyCosts.tsx` |
| Plan → Scenarios (What if · Aguinaldo) | `/plan/what-if`, `/plan/windfall` | `plan/WhatIf.tsx`, `plan/Windfall.tsx` |
| Reports → Summary · Spending (· Prices) · Cash flow (· Income) · Review (Month · Year) · My reports | `/reports/…` | `ReportsSummary.tsx`, `reports/*.tsx` (shared bits in `reports/kit.tsx`) |
| Debts & cards → Debts (· People) · Cards (Statements · Tasa Cero) · Payoff · Check-in (Balances · Statement) | | `Debts.tsx` (+ `Lending.tsx`, `People.tsx`, `PayDebt.tsx`, `DebtMoney.tsx`), `reports/Statements.tsx`, `TasaCero.tsx`, `plan/DebtPlan.tsx`, `CheckIn.tsx`, `data/Reconcile.tsx` |
| Wealth → Net worth (· History · Crossover; + Accounts) · Retirement · Dollars | | `WealthHub.tsx` (+ `Wealth.tsx`, `NetWorth.tsx`, `Accounts.tsx`), `reports/NetWorthReport.tsx`, `plan/Crossover.tsx`, `wealth/Pension.tsx`, `Dollars.tsx` |
| Inventory (optional: Settings → Layout, or once you have products) | `/inventory…` | `Inventory.tsx` (+ `InventoryReport.tsx`) |
| Tools (bottom left): Calculators · Warranties · Import workbook | `/calculators`, `/wealth/warranties`, `/import` | `Calculators.tsx`, `wealth/Warranties.tsx`, `Import.tsx` |
| Settings (+ its panels) | `/settings` | `Settings.tsx`, `EncryptionPanel.tsx`, `LockPanel.tsx`, `Limits.tsx`, `AutoSavings.tsx` |
| First setup | | `Setup.tsx` |
| Household extension cards | | `household/ExtraCards.tsx` |
| Repairs and checks | `/repair` | `Repair.tsx`, `RepairBanner.tsx`, `DuplicateReview.tsx`, `ExplainBalance.tsx` |
| Dev-only component gallery | `/design` | `DesignPage.tsx` |

## Read for each job

| Job | Read |
|---|---|
| A number on a page is wrong | The page, to find which `domain/` function it calls, then that function |
| A page's layout or cards | The page + `design/layout.css` (grids) + `docs/DESIGN_RULES.md` |
| Add a new page | `src/main.tsx` (route with `lz()`), `app/nav.ts` (a tab, or a view of one), `i18n/en.ts` + `es.ts` (`page.<path>` for a tab, `view.<path>` for a view); `app/nav.test.ts` checks the map |
| Page header, tabs slot, views, actions | `ui/Sheet.tsx` (`PageHeader`), `app/ShellParts.tsx` (`SectionTabs`, `TabsSlot`, `HeadViews`, `useSections`) |

## Skip

- `DesignPage.tsx`, `Setup.tsx`, `Repair.tsx` unless named.
- `Settings.tsx` (939 lines): search it for the panel you need.
- Page `.css` files (`plan-extra.css`, `whatif.css`, `subs.css`, `yearReview.css`, …) only for that page's look.

## Rules for this folder

- Pages fit the window (no page scroll); long lists scroll inside their card.
- Content is card glass (`.lg-card`), never `glass()`. No card inside a card. See `docs/DESIGN_RULES.md`.
- Keep long lists of cards out of pages (they cost scrolling); use rows inside one card.
- `/transactions?ids=a,b` opens exact rows; `?who=` filters by person.
