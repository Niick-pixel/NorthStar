# src/import/: getting data in

Readers for files the user brings. The pages are in `src/routes/` (`Import.tsx`, `data/ImportStatement.tsx`,
`data/PdfImport.tsx`).

| File | What it is |
|---|---|
| `workbook.ts` | Reads the original Excel workbook into accounts, categories and movements, with issues by level |
| `grid.ts` | A workbook reduced to plain values, so the parser never depends on a library or cell styles |
| `statement.ts` | Bank CSV / OFX statements: columns, date formats, de-duplication |
| `pdftext.ts` | Loads `pdfjs-dist` lazily, with its worker from our own origin (never a CDN); handles passwords |

## Read for each job

| Job | Read |
|---|---|
| A bank's CSV doesn't import | `statement.ts` |
| A card statement PDF doesn't read | `pdftext.ts` (loading), then `src/domain/pdfstatement.ts` (parsing) |
| Workbook import issue | `workbook.ts`, `workbook.test.ts` (a synthetic workbook of the same shape) |
| Pasted bank alert / SINPE text | Not here: `src/domain/pastealert.ts`, `src/domain/sinpe.ts` |

## Skip

- `grid.ts` internals unless the workbook reader breaks on a cell type.

## Rules for this folder

- Import never saves silently: it shows what it found and the user confirms.
- Test files are synthetic. Never add a real statement, PDF or workbook to the repo.
