# src/sync/: vault, OneDrive, backup, updates

The PC and the phone share data through an encrypted vault file in the user's OneDrive. Everything is encrypted on
the device, before upload.

| File | What it is |
|---|---|
| `vault.ts` | The vault format (`aufwind-vault`): records, tombstones, merge |
| `crypto.ts` | Encryption (PBKDF2, 600 000 iterations + AES-GCM) |
| `engine.ts` | The sync loop: pull, merge, push, conflict rules |
| `backends.ts` | Where the vault lives: Tauri (desktop), a folder (File System Access), OneDrive, memory (tests) |
| `onedrive.ts` | Microsoft sign-in and Graph file calls (`Files.ReadWrite`) |
| `backup.ts` | Snapshots and restore (`snapshotOf`) |
| `updater.ts` | Desktop auto-update (Tauri updater) |
| `index.ts` | Wiring + `APP_VERSION` |

## Read for each job

| Job | Read |
|---|---|
| Data doesn't reach the other device | `engine.ts`, then `vault.ts` (merge) |
| OneDrive sign-in or file errors | `onedrive.ts`, `backends.ts` |
| Passphrase / encryption | `crypto.ts`, `routes/EncryptionPanel.tsx` |
| Backup and restore | `backup.ts`, `domain/backupReminder.ts` |
| Update banner / install | `updater.ts`, `app/UpdateBanner.tsx`, `.github/workflows/release.yml` |
| A new table must sync | `vault.ts`, `engine.ts`, `db/db.ts` |

## Skip

- `testdb.ts` (test helper).
- The `*.test.ts` files unless changing that module.

## Rules for this folder

- Never weaken the crypto (iterations, algorithm) and never send plain data anywhere.
- Never commit signing keys (`colon-updater.key`, `updater-key-password.txt`).
- Deletions travel as tombstones (`db/db.ts`). Never hard-delete without one, or the other device brings it back.
- The phone's "who is this device" (household) is local only, never synced.
