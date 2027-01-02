# src/i18n/: English and Spanish

| File | What it is |
|---|---|
| `en.ts` | Every key with its English text: the source of truth for the `Key` type |
| `es.ts` | Spanish, typed `Record<Key, string>`, so a missing key fails `tsc` |
| `index.ts` | `useT()` (in components), `t()` (outside), the language setting (localStorage `aufwind.ui.lang`) |
| `i18n.test.ts` | Checks that both files match, and that every tab in `app/nav.ts` has a `page.<path>` key |

## Read for each job

| Job | Read |
|---|---|
| Change a word | Search `en.ts` and `es.ts` for the key or the text. Don't read them in full (about 700 lines each). |
| Add text to a component | Add the key to `en.ts` and `es.ts`, then use `useT()` |
| Add a page or tab | Add `page.<path>` in both files |

## What's translated

The shell, Home, Add a movement and Settings → Appearance. Page bodies are still English (strings inline in
`src/routes/`).

## Rules

- Never add a key to only one file.
- Keep words neutral for household features: yours / theirs / shared.
