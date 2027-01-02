# src/db/: tables and every write

The app's data lives in IndexedDB through Dexie. On Windows, a Rust SQLite store (`src-tauri/src/store.rs`) is the
owner and the browser tables mirror it.

| File | What it is |
|---|---|
| `db.ts` | The Dexie database (`AufwindDB`): tables, versions and migrations, deletion tombstones for sync |
| `repo.ts` | **Every write**: `saveTransactions`, `deleteTransactions`, `saveAccount`, `saveDebt`, `saveGoal`, `saveSnapshot`, `saveBudget`, … |
| `native.ts` | The bridge to the Rust store on Windows (`NativePut`) |

## Read for each job

| Job | Read |
|---|---|
| Add a field to a record | `src/domain/schemas.ts` (the shape), then `db.ts` only if it needs an index |
| Add a table | `db.ts` (a new version), `repo.ts`, `src/sync/` (so it syncs), `src/sync/backup.ts` |
| Save or delete something | `repo.ts` (search for the record type) |
| A write doesn't reach the desktop store | `native.ts`, `src-tauri/src/store.rs` |

## Skip

- `native.ts` and `native.test.ts` unless it's the Windows store.
- Migrations in `db.ts` older than the current version.

## Rules for this folder

- Pages never write to Dexie directly: always through `repo.ts`, which keeps sync and undo right.
- A new Dexie version never drops data. Write the migration and test it.
- The `attachments` table (receipt photos) is **not** synced or backed up. Say so in any feature that uses it.
- Data files keep the `.aufwind` name (the app's old name), so nothing has to move.
