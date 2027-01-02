# docs/: specs, rules and history

## Read for each job

| Job | Read |
|---|---|
| Any style, glass, layout or speed change | `DESIGN_RULES.md`: **the current design rulebook** (was the root CLAUDE.md until v0.64) |
| What each section must handle (the checklist) | `FEATURES.md` |
| How the Coach works and its alert spec | `COACH.md` |
| How Weak spots finds overspending | `WEAK_SPOTS.md` |
| Tests: what runs where, fixtures | `TESTING.md` |
| The iPhone PWA and sync with the PC | `PHONE.md` |
| The Windows app: installer, updates, data folder | `DESKTOP_PLAN.md` |
| Original build plan, decisions, workbook findings | `PLAN.md` |

## Skip: historical, may contradict today's app

- `DESIGN.md`: the v0.9 design system (warm glass on paper). **Superseded** by `DESIGN_RULES.md`.
- `UPGRADES.md`: the 10 upgrades planned at v0.8. Mostly built; kept for history.
- `REWORK_PLAN.md`: the counting rework plan written at v0.22. Check the code, not this file, for what's built.
- `brand/`: the app icon.

## Rules

- `DESIGN_RULES.md` overrides every other doc on looks and speed.
- When a feature changes, update its doc or note in the doc that it's historical. Don't leave two docs that
  disagree.
