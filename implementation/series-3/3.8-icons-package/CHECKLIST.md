# Series 3.8 — Icons Package: Checklist

## Pre-Work & Audit
- [x] Read `AGENTS.md`, `apps/web/AGENTS.md`, `HANDOFF.md`, and Series 3.7 `FINAL-REPORT.md`
- [x] Inspected `git status` and `git diff` before editing any file
- [x] Preserved user's uncommitted edits in `packages/ui/package.json` (`@repo/icons: workspace:*`, removed `lucide-react`) and cleaned up only the duplicate `"tailwind-merge"` key
- [x] Audited all `lucide-react` imports across `apps/` and `packages/` (13 files in `packages/ui/src/`, 0 in `apps/web/src/`)
- [x] Verified no conflicting roadmap definition for Series 3.8 exists in the repo

## Implementation
- [x] Created `packages/icons` (`@repo/icons`) with `package.json`, `tsconfig.json`, `README.md`
- [x] Defined `IconProps` and `IconComponent` in `packages/icons/src/types.ts`
- [x] Implemented `createIcon` in `packages/icons/src/create-icon.tsx` with `ref`, `size`, `className`, SVG prop forwarding, and WCAG `aria-hidden` / `role="img"` defaults
- [x] Added curated, `/* #__PURE__ */` tree-shakeable named exports for all 13 used icons in `packages/icons/src/icons.ts` and re-exported in `src/index.ts`
- [x] Added `"@repo/icons": "workspace:*"` to `apps/web/package.json` for explicit consumer resolution
- [x] Updated `bun.lock` via `bun install`
- [x] Migrated all 13 `packages/ui/src/**` files from `lucide-react` to `@repo/icons`
- [x] Verified zero remaining direct `lucide-react` imports in `packages/ui/src/` and `apps/web/src/`
- [x] Left pre-existing TS2308 collisions in `packages/ui/src/index.ts` untouched

## Testing & Verification (Uncached)
- [x] Added `apps/web/src/shared/icons.test.tsx` (7 tests covering all 13 named exports, prop/ref forwarding, accessibility defaults, and `Button`, `Select`, `Alert`, `Tag`, `EmptyState`)
- [x] Ran `bun run lint -- --force` — PASS (`@repo/icons`: 4 files, `@portfolio/web`: 45 files, 0 cached)
- [x] Ran `bun run typecheck -- --force` — PASS (`@repo/icons`, `@portfolio/web`, 0 cached)
- [x] Ran `bunx tsc --noEmit -p packages/ui/tsconfig.json` — 0 new errors (only the 8 pre-existing TS2308 in `packages/ui/src/index.ts`)
- [x] Ran `bun --cwd apps/web vitest run` — PASS (9 files, 96 tests)
- [x] Ran `bun --cwd packages/ui vitest run src/utils` — PASS (2 files, 19 tests)
- [x] Ran `bun run build -- --force` — PASS (`next build`, 0 cached)

## Deliverables
- [x] `README.md`
- [x] `TASK.md`
- [x] `CHECKLIST.md`
- [x] `PROMPT.md`
- [x] `REVIEW.md`
- [x] `FINAL-REPORT.md`
