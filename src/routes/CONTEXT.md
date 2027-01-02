# src/routes/: one file per page

Each page reads `useLedger()` and calls pure functions from `domain/`. Pages don't compute balances themselves.
The routes are listed in `src/main.tsx`; sections and tabs are in `src/app/nav.ts`.

## Which file is which page (names differ!)

| Section → tab | URL | File |
|---|---|---|
| Home | `/` | `Dashboard.tsx` (+ `HomeMore.tsx`, `CardsWidget.tsx`, `TasaCeroStrip.tsx`) |
| Coach → Coach / Checkup / Challenges / Journal | `/coach…` | `Coach.tsx`, `coach/Checkup.tsx`, `coach/Challenges.tsx`, `coach/Journal.tsx` |
| Activity → Transactions | `/transactions` | `Transactions.tsx` |
| Activity → Tasa Cero | `/tasa-cero` | `TasaCero.tsx` |
| Activity → To review (+ Rules, Import, Since last time) | `/review-queue` | `data/ReviewQueue.tsx`, `data/Rules.tsx`, `data/ImportStatement.tsx`, `data/PdfImport.tsx`, `data/SinceLastRun.tsx` |
| Activity → Find & edit | `/find` | `data/Finder.tsx` |
| Activity → Calendar | `/calendar` | `Bills.tsx` (+ `BillsToConfirm.tsx`) |
| Plan → Budget (+ Categories) | `/tracker`, `/categories` | `Tracker.tsx`, `Categories.tsx` |
| Plan → Targets / Weak spots / Big buys / Goals | | `plan/Targets.tsx`, `WeakSpots.tsx`, `BigBuys.tsx`, `Goals.tsx` |
| Plan → Aguinaldo / Yearly / Household / What if | `/plan/…` | `plan/Windfall.tsx`, `plan/YearlyCosts.tsx`, `plan/Household.tsx`, `plan/WhatIf.tsx` |
| Reports → every tab | `/reports/…` | `ReportsSummary.tsx`, `reports/*.tsx` (shared bits in `reports/kit.tsx`) |
| Debts & cards → Debts / Payoff / Funds / Check-in | | `Debts.tsx` (+ `Lending.tsx`, `People.tsx`, `PayDebt.tsx`, `DebtMoney.tsx`), `plan/DebtPlan.tsx`, `Pots.tsx` (+ `FundActivity.tsx`, `FundMovesFix.tsx`), `CheckIn.tsx` (+ `data/Reconcile.tsx`) |
| Wealth → Wealth / Crossover / Dollars / Calculators | | `WealthHub.tsx` (+ `Wealth.tsx`, `NetWorth.tsx`, `Accounts.tsx`), `plan/Crossover.tsx`, `Dollars.tsx`, `Calculators.tsx` |
| Wealth → Pension / Warranties | `/wealth/…` | `wealth/Pension.tsx`, `wealth/Warranties.tsx` |
| Inventory → Products / Sales / Investment | `/inventory…` | `Inventory.tsx` (+ `InventoryReport.tsx`) |
| Settings (+ its panels) | `/settings` | `Settings.tsx`, `EncryptionPanel.tsx`, `LockPanel.tsx`, `Limits.tsx`, `AutoSavings.tsx` |
| Import workbook, first setup | `/import` | `Import.tsx`, `Setup.tsx` |
| Household extension cards | | `household/ExtraCards.tsx` |
| Repairs and checks | `/repair` | `Repair.tsx`, `RepairBanner.tsx`, `DuplicateReview.tsx`, `ExplainBalance.tsx` |
| Dev-only component gallery | `/design` | `DesignPage.tsx` |

## Read for each job

| Job | Read |
|---|---|
| A number on a page is wrong | The page, to find which `domain/` function it calls, then that function |
| A page's layout or cards | The page + `design/layout.css` (grids) + `docs/DESIGN_RULES.md` |
| Add a new page | `src/main.tsx` (route with `lz()`), `app/nav.ts`, `i18n/en.ts` + `es.ts` (`page.<path>`) |
| Page header, tabs slot, actions | `ui/Sheet.tsx` (`PageHeader`), `app/ShellParts.tsx` (`SectionTabs`, `TabsSlot`) |

## Skip

- `DesignPage.tsx`, `Setup.tsx`, `Repair.tsx` unless named.
- `Settings.tsx` (939 lines): search it for the panel you need.
- Page `.css` files (`plan-extra.css`, `whatif.css`, `subs.css`, `yearReview.css`, …) only for that page's look.

## Rules for this folder

- Pages fit the window (no page scroll); long lists scroll inside their card.
- Content is card glass (`.lg-card`), never `glass()`. No card inside a card. See `docs/DESIGN_RULES.md`.
- Keep long lists of cards out of pages (they cost scrolling); use rows inside one card.
- `/transactions?ids=a,b` opens exact rows; `?who=` filters by person.
