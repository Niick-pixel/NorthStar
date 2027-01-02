# src/coach/: the Coach (no AI)

Deterministic alerts: the same data always gives the same answer, and every alert shows its math. It runs in a Web
Worker (`coach.worker.ts`) so pages stay fast. The spec is `docs/COACH.md`.

## How a run works

1. `input.ts` builds the input (ledger snapshot + prefs); `context.ts` derives baselines (`stats.ts`: median/MAD).
2. `engine.ts` runs every rule in `rules/index.ts`; each rule returns `Insight`s (`types.ts`).
3. `score.ts` ranks them (impact × urgency × confidence × weight × severity); `dispatch.ts` decides the inbox, the
   top alerts and push notifications.
4. `plain.ts` writes "what it means / why it matters"; `areas.ts` groups alerts by area.
5. Pages use `app/coach.tsx`; the deck is `routes/Coach.tsx`.

## Read for each job

| Job | Read |
|---|---|
| Change or fix one alert | `rules/<id>.ts` (e.g. `r13-subscriptions.ts`) + `rules/rule.ts` (the helpers) |
| Add an alert | `rules/rule.ts`, one similar rule, `rules/index.ts` (register it), `types.ts` |
| Alert ranking or what shows first | `score.ts`, `dispatch.ts` |
| Snooze, "Done for today" | `doneToday.ts` |
| Checkup pillars | `checkup.ts` |
| Challenges | `challenges.ts` |
| Forecast, spending pace | `forecast.ts` |
| Weekly check-in, month-end report card | `reports.ts` |
| Windfall split suggestion | `windfall.ts` |
| Auto-category guesses | `autocat.ts` |
| Coach settings | `prefs.ts`, `input.ts` (`CoachPrefValues`) |

## Rule files

- `a01–a03` are actions (nudges). `r01–r58` are alerts.
- The number is a stable id, used by snoozes and saved prefs, so never renumber one.
- Gaps in the numbering are retired rules.

## Skip

- `fixtures.ts`, `replay.ts` and `replay.local.test.ts` (replays on local private data, skipped in CI).
- The other rule files.
- `coach.worker.ts`, unless you're changing messages between the page and the worker (it also receives
  `{ type: 'privacy' }`).

## Rules for this folder

- No randomness, no network, no AI. Every number must come from the ledger and be shown in the alert's math.
- Amounts in alert text go through `formatMoney` / `priv()` (privacy mode).
- A new rule needs a test in `rules.test.ts` or `rules2.test.ts` with fictional data.
