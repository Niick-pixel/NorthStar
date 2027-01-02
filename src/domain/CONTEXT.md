# src/domain/: the money math

Pure functions, with no React and no database, so every number can be tested. 56 modules, most with a
`<name>.test.ts` beside it. When a number looks wrong, the bug is almost always here, not in the page.

## The core (read these first for any counting bug)

| File | What it decides |
|---|---|
| `ledger.ts` | Legs of each movement (`legs`), what has happened (`happened`), **balances** (`accountBalances`: opening balance + movements on or after `openingDate`), monthly flows (`monthlyFlows`), debt status |
| `rules.ts` | The rule book: how each movement counts (`classify`: living, saving, debt, transfer…), refunds, `makeToCRC` (dollars → colones), card debt split |
| `schemas.ts` | The zod shapes of every record (Transaction, Account, Debt…) and their fields |
| `views.ts` | Split purchases: the part of a movement that belongs to each category or group |

## Read for each job

| Job | Read |
|---|---|
| A balance is wrong | `ledger.ts` → `explain.ts` (what moved an account in a month) |
| Balance check-in, gaps, causes | `checkin.ts`, `gapfinder.ts` |
| Budget, targets, rollover | `tracker.ts`, `planning.ts` |
| Spending by category, living costs | `spending.ts`, `spendAreas.ts`, `reportData.ts`, `reportQuery.ts` |
| Reports, year in review, monthly review | `reportData.ts`, `reportQuery.ts`, `savedReports.ts`, `yearreview.ts`, `review.ts`, `insights.ts` |
| Debts, lending, people | `debts.ts`, `lending.ts`, `people.ts` (settling is tested in `settle.test.ts`) |
| Credit cards, statements, Tasa Cero | `cards.ts`, `cardstack.ts`, `statements.ts`, `installments.ts` |
| Funds (pots), goals, big buys, yearly costs | `fundmoves.ts`, `goals.ts`, `bigbuys.ts`, `yearlycosts.ts` |
| Net worth, dollars, crossover | `networth.ts`, `dollars.ts` |
| Health score, weak spots | `health.ts`, `healthScore.ts`, `weakspots.ts` |
| Recurring bills, subscriptions, payday | `recurring.ts`, `subscriptions.ts`, `payday.ts` |
| Household (who a movement is for) | `household.ts` (`whoOf`, `entriesOf`, `cardFor`) |
| Bank alerts, pasted alerts, SINPE Móvil | `bankalerts.ts`, `pastealert.ts`, `sinpe.ts` |
| Card statement PDF parsing | `pdfstatement.ts` (the PDF loader is `import/pdftext.ts`) |
| User rules (auto category, set who) | `userRules.ts` |
| To review queue, data quality, repairs | `dataquality.ts`, `repair.ts`, `finder.ts` |
| Aguinaldo plan, what if, calculators | `windfallplan.ts`, `whatif.ts`, `calculators.ts` |
| Pension & FCL, warranties, price book, inventory | `pension.ts`, `warranties.ts`, `pricebook.ts`, `inventory.ts` |
| Backup reminder, synced prefs, starter categories | `backupReminder.ts`, `prefs.ts`, `defaults.ts` |

## Skip

- `speed.test.ts`, `phase6.test.ts` and `phase7.test.ts` (broad regression suites): run them, don't read them.
- The other modules: the table above says which one owns the job.
- Read a module's `.test.ts` for examples of use instead of guessing.

## Rules for this folder

- Amounts are integer céntimos in the record's own currency. Convert with `toCRC` before adding across
  currencies.
- Dollar purchases on colón cards are stored in CRC with `fx { currency, amount, rate, rateDate, source, side }`.
- No React, no Dexie, no `Date.now()` inside logic: pass `today` in.
- Every change gets a test. Tests use `src/test/factories.ts` and fictional data only.
