# e2e/: end-to-end tests (Playwright)

Tests that drive the production build in Chromium. They run in CI on every push (`.github/workflows/ci.yml`).
More in `docs/TESTING.md`.

| File | What it is |
|---|---|
| `app.spec.ts` | Desktop: first run, Add a movement, pages, ten years of history (progressive Movements list) |
| `phone.spec.ts` | Phone layout and bottom bar |
| `offline.spec.ts` | The offline queue (phone-first Add) |
| `helpers.ts` | Seeding the database and opening pages |
| `fixtures/seed.js` | A small fictional dataset |
| `fixtures/history.js` | Ten years of generated fictional history (also used for speed measurements) |

## Read for each job

| Job | Read |
|---|---|
| A test fails | The failing test + `helpers.ts` |
| Add a test | `helpers.ts`, one similar test in `app.spec.ts` |
| Test with lots of data | `fixtures/history.js` (only how it's generated, not the output) |

## Skip

- The fixtures' generated data.
- `test-results/` (output of the last run).

## Rules

- Build first (`npx vite build`), then run `npx playwright test --reporter=line --trace off`.
- Fixtures are fictional only.
- The ledger loads late: wait for content, not a fixed time, where possible.
- Never skip or loosen a test to make it pass. Fix the cause.
