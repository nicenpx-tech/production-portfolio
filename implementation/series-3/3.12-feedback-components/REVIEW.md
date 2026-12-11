# Series 3.12 — Feedback Components: Review

## Architecture & Scope

- **Did we build on the existing `packages/ui/src/feedback/` components without adding a toast system?**
  YES. Hardened `Alert`, `Toast`, and `Spinner` in place with zero new dependencies, no toast provider/queue/portal, and no breaking API changes.
- **Are semantics, live regions, and dismiss buttons accessible?**
  YES.
  - `Alert` defaults to `role="alert"` (overridable via `role`), uses `<div className="text-sm">` for `children`, and uses `type="button"` + `focus-visible` ring on dismiss.
  - `Toast` uses `role="alert"` + `aria-live="assertive"` for `error` (when not loading) and `role="status"` + `aria-live="polite"` otherwise, with `aria-atomic="true"`, `aria-busy="true"` while loading, and `type="button"` + `focus-visible` ring on dismiss.
  - `Spinner` exposes `role="status"` + `aria-live="polite"` on the container, hides the spinning ring with `aria-hidden="true"`, and announces `label` or `aria-label` once without duplicate sr-only text.
- **Is `Toast`'s timer lifecycle safe?**
  YES. Verified with Vitest fake timers: auto-dismisses only for positive finite `duration` when `!isLoading` and `onDismiss` is provided, resets cleanly when `duration` changes, ignores `0`, negative, and `Infinity`, pauses while `isLoading`, and cleans up on unmount.

## Verification Summary (Fresh, Uncached)

- `bun run test -- --force`: PASS (2/2 tasks, 0 cached — `@repo/ui` 6 files / 54 tests, `@portfolio/web` 9 files / 96 tests; **15 files / 150 tests total**)
- `bun --cwd apps/web --bun vitest run`: PASS (9 files / 96 tests; Zod inline in `apps/web/vitest.config.mts` intact)
- `bun run lint -- --force`: PASS (`@repo/icons` 4 files, `@portfolio/web` 45 files, 0 cached)
- `bun run typecheck -- --force`: PASS (`@repo/icons`, `@portfolio/web`, 0 cached)
- `bunx tsc --noEmit -p packages/ui/tsconfig.json`: 0 errors outside the 8 pre-existing TS2308 re-export collisions in `packages/ui/src/index.ts:8`
- `bun run build -- --force`: PASS (`next build`, 0 cached)

## Known Limitations (Pre-Existing, Out of Scope)

1. `Toast` remains a controlled presentational notification surface (dismissal owned by the caller via `onDismiss`); a global toast manager/portal is intentionally out of scope.
2. `packages/ui/src/index.ts:8` still has 8 pre-existing TS2308 re-export collisions between `./components` and legacy `./forms`.
3. `packages/ui/biome.json` still references `@repo/biome-config` (not yet created), and `packages/ui/package.json` defines `test` / `test:watch` only.
4. Storybook infrastructure belongs to Series 3.15.
