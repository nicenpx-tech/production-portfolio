# Series 3.11 — Form Components: Checklist

## Pre-Work & Audit
- [x] Read `AGENTS.md`, `HANDOFF.md`, Series 3.6.1–3.6.6 and Series 3.10 docs
- [x] Checked `git status` and `git diff` (clean `develop` baseline `1e2bc5d` with Series 3.10 merged)
- [x] Created new branch `feature/series-3.11-form-components`
- [x] Audited `form.tsx`, `FormRootError.tsx`, `Input.tsx`, `Label.tsx`, `Textarea.tsx`, `Select.tsx`, `Checkbox.tsx`, `Switch.tsx`, `RadioGroup.tsx`, and barrels
- [x] Recorded reproducible gaps and scope in `TASK.md` before editing code

## Implementation
- [x] `FormControl` preserves and merges caller `aria-describedby` tokens with `formDescriptionId` and conditional `formMessageId` (deduplicated)
- [x] `FormMessage` trims `error?.message` so empty/whitespace-only messages fall back to `children` or return `null` (no empty `role="alert"`)
- [x] `FormRootError` subscribes via `useFormState()` and trims `errors.root?.message`
- [x] `RadioGroupItem` composes both `group.onBlur` and item `onBlur`
- [x] Added consistent `dark:focus-visible:ring-offset-gray-900` / `dark:peer-focus-visible:ring-offset-gray-900` across `Checkbox`, `Switch`, `RadioGroupItem`, `Select`, and `Textarea`
- [x] Preserved `FormField` `TTransformedValues` generic and field-scoped `useFormState({ name })`
- [x] Created zero duplicate wrappers (`FormInput`, `FormSelect`, `FormCheckbox`) and added zero dependencies
- [x] Left `apps/web/vitest.config.mts`, web features, and legacy `packages/ui/src/forms/*` untouched

## Testing & Verification (Uncached)
- [x] Added `packages/ui/src/__tests__/Form.test.tsx` (8 tests covering ARIA wiring + `aria-describedby` preservation, `FormMessage` & `FormRootError` edge cases, transformed value types, field-scoped re-render isolation, all 6 control primitives + keyboard/blur composition, and `useFormField` guard)
- [x] Ran `bun run test -- --force` — PASS (`@repo/ui`: 5 files / 44 tests, `@portfolio/web`: 9 files / 96 tests = **14 files / 140 tests**)
- [x] Ran `bun --cwd apps/web --bun vitest run` — PASS (9 files / 96 tests; Zod inline intact)
- [x] Ran `bun run lint -- --force` — PASS (`@repo/icons`: 4 files, `@portfolio/web`: 45 files)
- [x] Ran `bun run typecheck -- --force` — PASS (`@repo/icons`, `@portfolio/web`)
- [x] Ran `bunx tsc --noEmit -p packages/ui/tsconfig.json` — 0 new errors (8 pre-existing TS2308 remain in `src/index.ts:8`)
- [x] Ran `bun run build -- --force` — PASS (`next build`)

## Deliverables
- [x] `README.md`
- [x] `TASK.md`
- [x] `CHECKLIST.md`
- [x] `PROMPT.md`
- [x] `REVIEW.md`
- [x] `FINAL-REPORT.md`
