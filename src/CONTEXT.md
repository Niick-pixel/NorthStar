# src/: the React app

Everything the user sees and every calculation. `main.tsx` holds the routes (each loaded lazily with `lz()`) and
mounts the shell. Folders with a `CONTEXT.md` have their own guide; the small ones are described here.

## Where to go

| Folder | What's in it | Guide |
|---|---|---|
| `app/` | The shell: top bar, Add a movement, search, bell, theme, navigation, ledger hook | `app/CONTEXT.md` |
| `routes/` | One file per page (85 files) | `routes/CONTEXT.md` |
| `domain/` | All the money math, pure functions, each with a `.test.ts` | `domain/CONTEXT.md` |
| `coach/` | The Coach: 34 deterministic alert and nudge rules, running in a worker | `coach/CONTEXT.md` |
| `design/` | Glass, themes, layout CSS, liquid switches, shared components | `design/CONTEXT.md` |
| `components/` | Liquid Glass UI, a vendored MIT library (20k lines) | `components/CONTEXT.md` |
| `db/` | Dexie tables and the repository (all writes) | `db/CONTEXT.md` |
| `sync/` | Vault, OneDrive, backup, encryption, updater | `sync/CONTEXT.md` |
| `import/` | Workbook, CSV/OFX statements, PDF text | `import/CONTEXT.md` |
| `i18n/` | English and Spanish strings | `i18n/CONTEXT.md` |

## The small folders (no guide of their own)

| Folder | Files | Read it when |
|---|---|---|
| `lib/` | `money.ts` (céntimos, `formatMoney`, `priv()`), `dates.ts` (ISO dates, quincenas) | Any amount or date formatting |
| `fx/` | `rates.ts` (BCCR / market / manual USD→CRC), `rateLabel.ts` (the rate's date and source) | Exchange-rate bugs |
| `export/` | `csv.ts`, `xlsx.ts`, `download.ts` | CSV or Excel export |
| `ui/` | `Sheet.tsx` (every dialog + `PageHeader`), `Progressive.tsx` (draw long lists in batches) | A dialog's frame, long lists |
| `test/` | `factories.ts`: `tx()`, `account()`, `crc()` for unit tests | Writing a unit test |

## How data flows

1. Writes go through `db/repo.ts` (`saveTransactions`, `deleteTransactions`, `saveAccount`, …) into Dexie.
2. `app/data.ts` → `useLedger()` reads the tables live and builds the ledger with `domain/ledger.ts`: balances,
   flows, `toCRC`.
3. Pages call `useLedger()` and pure `domain/*` functions. They never compute balances themselves.
4. `sync/` mirrors the tables into the encrypted vault; the Coach worker gets a snapshot.

## Skip

- `vite-env.d.ts`.
- `components/` unless you're changing the library itself, which you shouldn't.
- Don't read many folders "to understand": pick the job in the root `CLAUDE.md` table.
