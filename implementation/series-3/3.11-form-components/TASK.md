# Series 3.11 — Form Components (`@repo/ui`)

## Objective

Audit and harden the shared form composition layer and control primitives in `packages/ui/src/components/forms/` for production use — preserving the existing React Hook Form + Zod architecture without introducing duplicate form wrappers or a second state/validation layer.

---

## 1. Pre-Work Audit & Findings

- **Git state**: Created `feature/series-3.11-form-components` from `develop` (`1e2bc5d`, which already contains Series 3.10 merged cleanly). Working tree was clean prior to starting.
- **Roadmap check**: No conflicting specification for Series 3.11 exists in `implementation/`, `docs/`, `HANDOFF.md`, `AGENTS.md`, or `README.md`.
- **Audited files in `packages/ui/src/components/forms/`**:
  - `form.tsx` (`Form`, `FormField`, `FormItem`, `FormLabel`, `FormControl`, `FormDescription`, `FormMessage`, `useFormField`)
  - `FormRootError.tsx`
  - `Input.tsx`, `Label.tsx`, `Textarea.tsx`, `Select.tsx`, `Checkbox.tsx`, `Switch.tsx`, `RadioGroup.tsx` (`RadioGroup`, `RadioGroupItem`)
  - `index.ts`

### Reproducible Gaps Identified Before Implementation

1. **`FormControl` clobbers caller `aria-describedby`**: `React.cloneElement` unconditionally replaced `aria-describedby` with `formDescriptionId` (+ `formMessageId`), discarding any caller-provided `aria-describedby` tokens on the child control.
2. **`FormMessage` whitespace-only error message**: `String(error?.message ?? '')` treated `"   "` as truthy, rendering an empty `<p role="alert">` instead of falling back to `children` or returning `null`.
3. **`FormRootError` subscription & whitespace-only message**: Read `useFormContext().formState` instead of `useFormState()` and treated whitespace-only root messages as truthy, risking empty `role="alert"` elements.
4. **`RadioGroupItem` `onBlur` override**: Passing `onBlur` on `RadioGroupItem` overwrote `group.onBlur` via `{...props}` instead of composing both handlers.
5. **Dark-mode focus ring offset consistency**: `Checkbox`, `Switch`, `RadioGroupItem`, `Textarea`, and `Select` lacked `dark:focus-visible:ring-offset-gray-900` (already added to `Button` and `Input`).
6. **Missing colocated unit/behavioral tests for `@repo/ui` form composition**: `packages/ui/src/__tests__/` had tests for `Button` and `Input`, but no dedicated `Form.test.tsx` testing `FormControl` `aria-describedby` merging, `FormMessage` empty/custom children, `FormRootError`, `FormField` transformed values, field-scoped re-render isolation, and `RadioGroup`/`Checkbox`/`Switch`/`Textarea`/`Select` composition.

---

## 2. Scope

### 2.1 In Scope

- `packages/ui/src/components/forms/form.tsx`:
  - Preserve and merge caller-provided `aria-describedby` tokens in `FormControl` (deduplicated) alongside `formDescriptionId` and conditional `formMessageId`.
  - Trim `error?.message` in `FormMessage` so empty/whitespace-only messages fall back to `children` or render `null` (never an empty `role="alert"`).
  - Keep `useFormState({ name: fieldContext.name })` scoped per field and keep `FormField` `TTransformedValues` generic intact.
- `packages/ui/src/components/forms/FormRootError.tsx`:
  - Subscribe via `useFormState()` and trim root error message so empty/whitespace-only messages fall back to `children` or render `null`.
- `packages/ui/src/components/forms/RadioGroup.tsx`:
  - Compose `group.onBlur` and item `onBlur` so neither handler is lost.
  - Add `dark:peer-focus-visible:ring-offset-gray-900`.
- `packages/ui/src/components/forms/{Checkbox,Switch,Select,Textarea}.tsx`:
  - Minimal consistency polish (`dark:peer-focus-visible:ring-offset-gray-900` / `dark:focus-visible:ring-offset-gray-900`) with zero API or behavior changes.
- Add `packages/ui/src/__tests__/Form.test.tsx` covering composition, transformed value types, label/description/error ARIA wiring, caller `aria-describedby` preservation, `FormMessage` & `FormRootError` edge cases, control contracts (`Input`, `Textarea`, `Select`, `Checkbox`, `Switch`, `RadioGroup`), keyboard interaction, and field-scoped isolation.
- Create AI-first documentation in `implementation/series-3/3.11-form-components/`.

### 2.2 Out of Scope

- Creating wrapper abstractions (`FormInput`, `FormSelect`, `FormCheckbox`) or a second form/validation layer.
- Refactoring `apps/web` features (`contact`, `profile`, `form-fields`, `form-foundation`) or legacy `packages/ui/src/forms/*`.
- Modifying `apps/web/vitest.config.mts` (Zod inline stays intact) or adding dependencies.
- Expanding into Storybook infrastructure (Series 3.15) or fixing pre-existing TS2308 collisions in `packages/ui/src/index.ts`.

---

## 3. Acceptance Criteria

1. `FormControl` merges caller `aria-describedby` with `formDescriptionId` and conditional `formMessageId` without duplicates.
2. `FormMessage` and `FormRootError` never render empty `role="alert"` elements for whitespace-only messages and handle custom `children` per contract.
3. `FormField` preserves `TTransformedValues` typing and field-scoped `useFormState({ name })` isolation.
4. `RadioGroupItem` invokes both `group.onBlur` and caller `onBlur`.
5. All controls (`Input`, `Textarea`, `Select`, `Checkbox`, `Switch`, `RadioGroup`) preserve native semantics, keyboard operability, and RHF integration.
6. Uncached `bun run test -- --force`, `bun run lint -- --force`, `bun run typecheck -- --force`, and `bun run build -- --force` all pass.
