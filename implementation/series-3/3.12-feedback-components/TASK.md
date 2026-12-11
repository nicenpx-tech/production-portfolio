# Series 3.12 — Feedback Components (`@repo/ui`)

## Objective

Audit and harden the existing shared feedback components (`Alert`, `Toast`, `Spinner`) in `packages/ui/src/feedback/` for production use — preserving public APIs and `@repo/ui/feedback` exports while fixing reproducible accessibility, button-semantics, and timer-lifecycle defects.

---

## 1. Pre-Work Audit & Findings

- **Git state**: Created `feature/series-3.12-feedback-components` from `develop` (`9981dc5`, which already contains Series 3.11 merged cleanly). Working tree was clean prior to starting.
- **Roadmap check**: No conflicting specification for Series 3.12 exists in `implementation/`, `docs/`, `HANDOFF.md`, `AGENTS.md`, or `README.md`.
- **Audited files**:
  - `packages/ui/src/feedback/Alert.tsx`
  - `packages/ui/src/feedback/Toast.tsx`
  - `packages/ui/src/feedback/Spinner.tsx`
  - `packages/ui/src/feedback/index.ts`
  - Active call site: `apps/web/src/shared/icons.test.tsx` (`<Alert variant="success" title="Saved" dismissible>` expects `role="alert"` and 2 SVGs).

### Reproducible Defects Identified Before Implementation

1. **`Alert.tsx`**:
   - Dismiss `<button>` lacked `type="button"` (causes accidental form submission inside `<form>`) and lacked `focus-visible` ring styles.
   - Wrapped `children` in `<p className="text-sm">`, which produces invalid DOM nesting if callers pass block-level content.
   - `alertVariants` was not exported.
2. **`Toast.tsx`**:
   - Rendered a bare `<div>` with no live-region semantics (`role`, `aria-live`, `aria-atomic`, or `aria-busy` when `isLoading`).
   - Timer `useEffect` checked `if (duration && onDismiss)`, which treated negative numbers (`-500`) and `Infinity` as truthy (triggering immediate `0ms` dismissal) and continued auto-dismissing while `isLoading` was `true`.
   - Dismiss `<button>` lacked `type="button"` and `focus-visible` ring styles.
   - Imported `X` twice (`X` and `X as CloseIcon`), `default` variant lacked explicit text/border contrast, and `toastVariants` was not exported.
3. **`Spinner.tsx`**:
   - Placed `role="status"` and `aria-label={label || 'Loading'}` on the inner circle while ALSO rendering visible `<span>{label}</span>`, causing screen readers to announce the label twice.
   - `spinnerVariants` was not exported.
4. **Tests & Stories**:
   - No unit/behavioral tests or Storybook stories existed for `Alert`, `Toast`, or `Spinner`.

---

## 2. Scope

### 2.1 In Scope

- Harden `packages/ui/src/feedback/Alert.tsx`:
  - Export `alertVariants`; keep default `role="alert"` (overridable via `role` prop).
  - Render `children` inside `<div className="text-sm">` instead of `<p>`.
  - Add `type="button"` and `focus-visible` ring classes to the dismiss button.
- Harden `packages/ui/src/feedback/Toast.tsx`:
  - Export `toastVariants`.
  - Add live-region semantics: `role="alert"` + `aria-live="assertive"` for `variant="error"`, `role="status"` + `aria-live="polite"` for all other variants (caller-overridable), `aria-atomic="true"`, and `aria-busy="true"` while `isLoading`.
  - Guard timer lifecycle: schedule only when `!isLoading && onDismiss && typeof duration === "number" && Number.isFinite(duration) && duration > 0`, and always clean up on unmount or prop change.
  - Add `type="button"` and `focus-visible` ring classes to the dismiss button; deduplicate `X` import; improve `default`/`warning` contrast.
- Harden `packages/ui/src/feedback/Spinner.tsx`:
  - Export `spinnerVariants`.
  - Move `role="status"` + `aria-live="polite"` to the outer container, mark the spinning ring `aria-hidden="true"`, render visible `label` once without duplicating `aria-label`, and fall back to `<span className="sr-only">Loading</span>` only when neither `label` nor `aria-label` is provided.
- Add `packages/ui/src/__tests__/Feedback.test.tsx` and Storybook stories (`Alert.stories.tsx`, `Toast.stories.tsx`, `Spinner.stories.tsx`).
- Create AI-first documentation in `implementation/series-3/3.12-feedback-components/`.

### 2.2 Out of Scope

- Adding a toast provider, toast queue, portal, global notification store, or overlay system.
- Adding new dependencies or direct `lucide-react` imports.
- Modifying `apps/web/vitest.config.mts`, Series 3.11 files, or Storybook infrastructure (Series 3.15).
- Fixing pre-existing TS2308 export collisions in `packages/ui/src/index.ts`.

---

## 3. Acceptance Criteria

1. `Alert`, `Toast`, and `Spinner` (plus `alertVariants`, `toastVariants`, `spinnerVariants`) export cleanly via `@repo/ui/feedback` and `@repo/ui`.
2. Dismiss buttons use `type="button"`, have accessible names, and never submit enclosing forms.
3. `Toast` exposes appropriate live-region semantics, pauses auto-dismiss while `isLoading`, ignores non-positive/non-finite durations, and cleans up timers on unmount/prop change.
4. `Spinner` announces loading once without duplicating visible `label` text.
5. Uncached `bun run test -- --force`, `bun run lint -- --force`, `bun run typecheck -- --force`, and `bun run build -- --force` all pass.
