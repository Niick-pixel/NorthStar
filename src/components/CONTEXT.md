# src/components/: vendored library (skip)

`liquid-glass/` is **Liquid Glass UI** (MIT), copied verbatim: 39 files, about 20 000 lines (dialogs, toasts,
inputs, a wave renderer, springs).

## Read for each job

| Job | Read |
|---|---|
| How the app uses it | `src/design/liquid.tsx`, the only bridge (`glassArrive`, `GlassSlideToConfirm`, `setGlassTempo`, `SPRINGS`) |
| The props of one component | `liquid-glass/index.ts` (the exports), then that one file |

## Skip

- Everything else in this folder. Don't read it to "understand the glass": the app's real glass is the kit in
  `src/design/lg/` (see `src/design/CONTEXT.md`).

## Rules

- Don't edit these files. To change behaviour, wrap it in `src/design/liquid.tsx`.
- To upgrade, replace the whole folder with the new release.
