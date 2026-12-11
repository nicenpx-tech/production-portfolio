# Series 3.9 — Button (`@repo/ui`)

## Objective

Audit and harden the existing shared `Button` component in `packages/ui/src/components/Button.tsx` so its public API, semantics, accessibility, loading behavior, stories, and tests meet production standards — without duplicating components, adding dependencies, or breaking existing consumers.

---

## 1. Pre-Work Audit & Findings

- **Branch & working tree**: Created `feature/series-3.9-button` from `develop` (`2082f61`, which already includes Series 3.8 and the Vitest Zod inline fix `b82ad91`). Working tree was clean prior to starting.
- **Roadmap check**: No conflicting definition for Series 3.9 exists in `implementation/`, `docs/`, `HANDOFF.md`, `AGENTS.md`, or `README.md`.
- **Existing implementation**: `packages/ui/src/components/Button.tsx` already exists, uses `cva`, `cn`, and `Loader2` from `@repo/icons`, and is exported via `@repo/ui/components` and `@repo/ui`.
- **Call sites audited**:
  - `apps/web/src/features/contact/components/ContactForm.tsx` (`ref`, `disabled`, `type="submit"`, `type="button"`, `variant`, `size`, `onClick`)
  - `apps/web/src/features/profile/components/ProfileForm.tsx` (`type="submit"`, `disabled`)
  - `apps/web/src/features/form-fields/components/FormFieldsExample.tsx` (`type="submit"`, `disabled`)
  - `apps/web/src/features/form-foundation/components/FormFoundationExample.tsx` (`type="submit"`)
  - `apps/web/src/shared/icons.test.tsx` (`loading` state + spinner `aria-hidden="true"` + `animate-spin`)
  - Zero call sites use `asChild`.

### Gaps Identified Before Implementation

1. **Missing default `type="button"`**: `<button>` defaulted to HTML's `"submit"` inside forms, risking accidental submissions when callers omit `type`.
2. **Dead/leaking `asChild` prop**: `asChild?: boolean` was declared on `ButtonProps` but never implemented, causing it to leak onto the DOM `<button>` element if passed. No call sites use `asChild` and `@radix-ui/react-slot` is not installed.
3. **Exported `buttonVariants`**: `buttonVariants` was private, preventing consumers (such as Next.js `<Link>`) from composing button styles without a Slot dependency.
4. **Accessible loading state**: `loading` disabled the button and rendered `Loader2`, but did not expose `aria-busy="true"` or protect arbitrary `leftIcon`/`rightIcon` nodes with `aria-hidden="true"`.
5. **Styling polish**: Missing `shrink-0` on spinner/icon wrappers, `p-0` on `size="icon"`, `fullWidth: false` default variant, and dark-mode focus ring offset (`dark:focus-visible:ring-offset-gray-900`).
6. **Stories & tests**: `Button.stories.tsx` used raw `<span>` arrows instead of `@repo/icons` and lacked `FullWidth` / `IconOnly` stories; `Button.test.tsx` had 6 basic tests without `userEvent`, keyboard/focus checks, `ref` forwarding, `type` defaults, `aria-busy`, or icon visibility during loading.

---

## 2. Scope

### 2.1 In Scope

- Harden `packages/ui/src/components/Button.tsx`:
  - Export `buttonVariants` alongside `Button` and `ButtonProps`.
  - Default `type = "button"` (overridable by explicit `type="submit"` / `type="reset"`).
  - Remove the unimplemented `asChild` prop (documented trade-off: use `buttonVariants(...)` on `<Link>`/`<a>` instead of adding `@radix-ui/react-slot`).
  - Expose `aria-busy={loading || undefined}` and `data-loading={loading ? "" : undefined}` while loading; keep `disabled={disabled || loading}`.
  - Wrap `leftIcon` / `rightIcon` in `<span aria-hidden="true" className="inline-flex shrink-0">` and keep `Loader2` from `@repo/icons` (`aria-hidden="true"` by default) so screen readers do not receive duplicate announcements.
  - Keep Tailwind classes aligned with the rest of `packages/ui` (no arbitrary hex values; semantic CSS tokens are still placeholders in `@repo/design-tokens`).
- Update `packages/ui/src/stories/Button.stories.tsx` to match the real API (`@repo/icons`, `FullWidth`, `IconOnly` with `aria-label`, `argTypes` for `fullWidth`, `loading`, `disabled`).
- Expand `packages/ui/src/__tests__/Button.test.tsx` to cover variants, sizes, `fullWidth`, native props, default/explicit `type`, `ref` forwarding, `onClick`, disabled/loading click prevention, `aria-busy`, icon visibility during loading, and keyboard (`Enter`/`Space`) + focus behavior.
- Create AI-first documentation in `implementation/series-3/3.9-button/`.

### 2.2 Out of Scope

- Adding `@radix-ui/react-slot` or other new dependencies.
- Modifying `apps/web/vitest.config.mts`, Series 3.8 code, or Storybook infrastructure (Series 3.15).
- Refactoring unrelated form consumers or fixing pre-existing TS2308 collisions in `packages/ui/src/index.ts`.

---

## 3. Acceptance Criteria

1. `Button` defaults to `type="button"` and respects explicit `type="submit"` / `type="reset"`.
2. `buttonVariants` is exported from `@repo/ui/components` and `@repo/ui`.
3. `asChild` is removed cleanly with zero broken call sites and no DOM prop leakage.
4. `loading` sets `disabled` and `aria-busy="true"`, renders `Loader2` from `@repo/icons` (`aria-hidden="true"`), hides `leftIcon`/`rightIcon`, and blocks duplicate clicks and keyboard activation.
5. `Button.stories.tsx` reflects the real API and uses `@repo/icons`.
6. Uncached `bun run test -- --force`, `bun run lint -- --force`, `bun run typecheck -- --force`, and `bun run build -- --force` all pass.
