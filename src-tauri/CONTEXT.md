# src-tauri/: the Windows app (Rust, Tauri 2)

The same React app in a native window, plus a background engine that keeps working when the window is closed (tray,
notifications, BAC e-mail alerts) and the app's own SQLite store.

| File | What it is |
|---|---|
| `src/lib.rs` | The shell: window, tray, close-to-tray, plugins (window-state, updater), commands |
| `src/engine.rs` | The background engine |
| `src/store.rs` | The SQLite store the engine owns (the web side mirrors it via `src/db/native.ts`) |
| `src/mail.rs`, `src/oauth.rs` | Reading BAC alerts from Gmail; "Sign in with Google" |
| `src/main.rs` | Entry point only |
| `tauri.conf.json` | Window (`decorations: false`), bundle, updater endpoint and public key |
| `capabilities/default.json` | What the window may do (permissions) |
| `Cargo.toml` | Rust dependencies + **the version** (bumped on every release) |

## Read for each job

| Job | Read |
|---|---|
| Window buttons, frame, snapping | `src/lib.rs` + `src/app/WindowFrame.tsx`; `capabilities/default.json` for permissions |
| Tray, close to tray, start with Windows | `src/lib.rs` |
| Notifications while closed | `src/engine.rs` |
| Gmail / BAC alerts | `src/mail.rs`, `src/oauth.rs`, `src/domain/bankalerts.ts` |
| Installer, signing, auto-update | `tauri.conf.json`, `.github/workflows/release.yml`, `src/sync/updater.ts` |

## Skip

- `target/` (build output), `gen/` (generated schemas), `icons/`, `Cargo.lock` (except its version line on
  release).
- `build.rs`.

## Rules for this folder

- The window-state plugin must never restore `DECORATIONS` (it brought back a second title bar in v0.56).
- Never commit the updater signing key or its password.
- Builds happen in CI (Windows). This Linux container can't build the installer.
