# Series 3.9 — Button: Checklist

## Pre-Work & Audit
- [x] Inspected `git status`, `git diff`, and `develop` baseline (`2082f61`)
- [x] Created new branch `feature/series-3.9-button`
- [x] Preserved Series 3.8 work and `apps/web/vitest.config.mts` Zod inline config untouched
- [x] Checked roadmap & docs (no conflicting Series 3.9 definition)
- [x] Audited `Button.tsx`, exports, `Button.test.tsx`, `Button.stories.tsx`, `@repo/design-tokens`, `@repo/icons`, and all call sites
- [x] Documented scope, gaps, and assumptions in `TASK.md` before editing code

## Implementation
- [x] Exported `buttonVariants` alongside `Button` and `ButtonProps`
- [x] Defaulted `type="button"` while preserving explicit `type="submit"` / `type="reset"`
- [x] Removed unused, unimplemented `asChild` prop (eliminated DOM prop leakage; documented `buttonVariants` composition pattern)
- [x] Added accessible loading attributes (`aria-busy={loading || undefined}`, `data-loading={loading ? "" : undefined}`)
- [x] Kept `Loader2` from `@repo/icons` (`aria-hidden="true"`, `shrink-0`) and wrapped `leftIcon`/`rightIcon` in `aria-hidden="true"` spans
- [x] Added dark-mode focus-visible ring offset, `destructive` focus ring, `p-0` on `size="icon"`, and explicit `fullWidth: false` default
- [x] Added zero new dependencies and kept zero direct `lucide-react` imports
- [x] Updated `Button.stories.tsx` to use `@repo/icons` and cover `FullWidth`, `IconOnly`, and all `argTypes`

## Testing & Verification (Uncached)
- [x] Expanded `packages/ui/src/__tests__/Button.test.tsx` (9 behavioral & accessibility tests)
- [x] Ran `bun run test -- --force` — PASS (`@repo/ui`: 3 files / 28 tests, `@portfolio/web`: 9 files / 96 tests = 12 files / 124 tests)
- [x] Ran `bun --cwd apps/web --bun vitest run` — PASS (9 files / 96 tests; Zod inline intact)
- [x] Ran `bun run lint -- --force` — PASS (`@repo/icons`: 4 files, `@portfolio/web`: 45 files)
- [x] Ran `bun run typecheck -- --force` — PASS (`@repo/icons`, `@portfolio/web`)
- [x] Ran `bunx tsc --noEmit -p packages/ui/tsconfig.json` — 0 new errors (8 pre-existing TS2308 remain in `src/index.ts:8`)
- [x] Ran `bun run build -- --force` — PASS (`next build`, all routes compiled)

## Deliverables
- [x] `README.md`
- [x] `TASK.md`
- [x] `CHECKLIST.md`
- [x] `PROMPT.md`
- [x] `REVIEW.md`
- [x] `FINAL-REPORT.md`
