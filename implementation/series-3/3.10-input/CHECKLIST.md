# Series 3.10 — Input: Checklist

## Pre-Work & Audit
- [x] Read `AGENTS.md`, `HANDOFF.md`, and Series 3.9 docs
- [x] Checked `git status` and `git diff` (clean `develop` baseline `46fbf2c`)
- [x] Checked roadmap & docs (no conflicting Series 3.10 definition)
- [x] Audited `Input.tsx`, `form.tsx`, `Label.tsx`, `Textarea.tsx`, legacy `packages/ui/src/forms/TextField.tsx`, `TextField.stories.tsx`, and all call sites
- [x] Documented scope, role boundaries, and gaps in `TASK.md` before implementation

## Implementation
- [x] Kept `export type InputProps = React.InputHTMLAttributes<HTMLInputElement>` (native numeric `size` preserved)
- [x] Defaulted `type = "text"` on `Input`
- [x] Added `read-only:*`, `file:*`, `dark:focus-visible:ring-offset-gray-900`, `aria-invalid:focus-visible:ring-red-500`, and `dark:aria-invalid:border-red-400` Tailwind classes
- [x] Preserved `forwardRef`, `cn`, `displayName`, and `FormControl` / React Hook Form composition
- [x] Left legacy `packages/ui/src/forms/*` and `apps/web/vitest.config.mts` untouched
- [x] Added zero new dependencies

## Tests & Stories
- [x] Added `packages/ui/src/__tests__/Input.test.tsx` (8 tests covering native props/types/numeric `size`, `ref`/`onChange`, controlled & uncontrolled, `disabled`/`readOnly`, `aria-invalid`/`aria-describedby`, keyboard focus/`focus-visible`, and `FormControl` + RHF composition)
- [x] Added `packages/ui/src/stories/Input.stories.tsx` (`Default`, `WithValue`, `Types`, `Invalid`, `Disabled`, `ReadOnly`)

## Verification (Uncached)
- [x] Ran `bun run test -- --force` — PASS (`@repo/ui`: 4 files / 36 tests, `@portfolio/web`: 9 files / 96 tests = **13 files / 132 tests**)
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
