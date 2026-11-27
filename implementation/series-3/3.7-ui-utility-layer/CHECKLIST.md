# Series 3.7 — UI Utility Layer: Checklist

## Pre-Work & Audit
- [x] Read `AGENTS.md` and `apps/web/AGENTS.md`
- [x] Checked `HANDOFF.md`, `implementation/series-3/`, and Series 3.6.6 reports
- [x] Verified no conflicting roadmap definition for Series 3.7 exists in the repository
- [x] Audited `packages/ui/src/utils/index.ts`, `packages/ui/src/lib/`, `packages/ui/package.json`, and all call sites
- [x] Recorded evidence, assumptions, and constraints in `TASK.md` before implementation

## Implementation
- [x] Extracted `cn` and re-exported `ClassValue` in `packages/ui/src/utils/cn.ts`
- [x] Kept `packages/ui/src/utils/index.ts` as the barrel entry point (zero call-site churn)
- [x] Replaced broken `VariantProps` alias with `export type { VariantProps } from "class-variance-authority"`
- [x] Fixed `getInitials` edge cases (multiple whitespace, empty input, `maxLength <= 0`)
- [x] Fixed `truncate` negative/zero `maxLength` edge case
- [x] Fixed `formatRelativeTime` future-date threshold bug
- [x] Replaced `NodeJS.Timeout` with `ReturnType<typeof setTimeout>` in `debounce`
- [x] Normalized modifier order and spacing in `isKeyboardShortcut`
- [x] Hardened `createFocusTrap` (exclude disabled elements, dynamic query, guard empty list, remove `as HTMLElement` cast)
- [x] Added SSR safety guards to `isInViewport` and `copyToClipboard`
- [x] Added zero new dependencies and introduced no duplicate utilities
- [x] Left unrelated call sites untouched

## Testing & Verification
- [x] Added colocated unit tests: `packages/ui/src/utils/cn.test.ts` (6 tests)
- [x] Added colocated unit tests: `packages/ui/src/utils/index.test.ts` (13 tests)
- [x] Added consumer export & DOM integration tests: `apps/web/src/shared/ui-utils.test.ts` (6 tests)
- [x] Ran `bun --cwd packages/ui vitest run src/utils` — 2 files, 19 tests passed
- [x] Ran `bun --cwd apps/web vitest run` — 8 files, 89 tests passed
- [x] Ran `bun run lint -- --force` — passed (44 files in `@portfolio/web`)
- [x] Ran `bun run typecheck -- --force` — passed (`@portfolio/web`)
- [x] Ran `bunx tsc --noEmit -p packages/ui/tsconfig.json` — 0 errors in `packages/ui/src/utils/` (8 pre-existing TS2308 errors remain in `packages/ui/src/index.ts`)
- [x] Ran `bun run build -- --force` — passed (`next build`)

## Deliverables
- [x] `README.md`
- [x] `TASK.md`
- [x] `CHECKLIST.md`
- [x] `PROMPT.md`
- [x] `REVIEW.md`
- [x] `FINAL-REPORT.md`
