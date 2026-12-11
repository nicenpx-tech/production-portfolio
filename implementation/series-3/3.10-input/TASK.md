# Series 3.10 — Input (`@repo/ui`)

## Objective

Audit and harden the shared `Input` primitive in `packages/ui/src/components/forms/Input.tsx` for production use, preserving native `<input>` semantics and `FormControl` / React Hook Form composition while adding comprehensive behavioral tests and Storybook stories.

---

## 1. Pre-Work Audit & Findings

- **Git state**: Started on `develop` (`46fbf2c`, post-Series 3.9 merge) with a clean working tree.
- **Roadmap check**: No conflicting specification for Series 3.10 exists in `implementation/`, `docs/`, `HANDOFF.md`, `AGENTS.md`, or `README.md`.
- **Existing implementation**: `packages/ui/src/components/forms/Input.tsx` is the bare, composable `<input>` primitive exported via `@repo/ui/components` and `@repo/ui`.
- **Role separation**:
  - `packages/ui/src/components/forms/Input.tsx`: bare `<input>` primitive composed with `FormItem` / `FormLabel` / `FormControl` / `FormDescription` / `FormMessage` (`form.tsx`). Does NOT render its own label, helper text, or error message.
  - `packages/ui/src/forms/{TextField,PasswordField,DatePicker,CurrencyInput}.tsx`: legacy self-contained form components outside the `FormControl` form system (left untouched).
- **Active call sites**:
  - `apps/web/src/features/contact/components/ContactForm.tsx`
  - `apps/web/src/features/profile/components/ProfileForm.tsx`
  - `apps/web/src/features/form-fields/components/FormFieldsExample.tsx`
  - `apps/web/src/features/form-foundation/components/FormFoundationExample.tsx`
  All spread React Hook Form `field` props directly onto `<Input ... {...field} />` inside `<FormControl>`.

### Gaps Identified Before Implementation

1. **Implicit `type` attribute**: `type` defaulted to `undefined` instead of explicit `"text"`.
2. **Missing `readOnly` visual styling**: `read-only:*` states had no styling to distinguish read-only fields from editable fields.
3. **Dark-mode focus ring offset & invalid focus ring**: Missing `dark:focus-visible:ring-offset-gray-900`, `dark:aria-invalid:border-red-400`, and `aria-invalid:focus-visible:ring-red-500`.
4. **File input styling**: Missing `file:*` classes for `<Input type="file" />`.
5. **No dedicated `Input` tests or stories**: `packages/ui/src/__tests__/` had no `Input.test.tsx`, and `packages/ui/src/stories/` only had `Button.stories.tsx` and legacy `TextField.stories.tsx`.

---

## 2. Scope

### 2.1 In Scope

- Harden `packages/ui/src/components/forms/Input.tsx`:
  - Keep `export type InputProps = React.InputHTMLAttributes<HTMLInputElement>` (preserving native numeric `size?: number` and all native props without custom size variants).
  - Default `type = "text"`.
  - Add `read-only:*`, `file:*`, `dark:focus-visible:ring-offset-gray-900`, `aria-invalid:focus-visible:ring-red-500`, and `dark:aria-invalid:border-red-400` Tailwind classes.
  - Keep `forwardRef`, `cn`, `displayName`, and `FormControl` composition intact.
- Add `packages/ui/src/__tests__/Input.test.tsx` testing native props, `type`, numeric `size`, `ref`, `onChange`, controlled & uncontrolled usage, `disabled`, `readOnly`, `aria-invalid` / `aria-describedby`, `Form` + `FormControl` + React Hook Form field spreading, and keyboard focus / `focus-visible` classes.
- Add `packages/ui/src/stories/Input.stories.tsx` covering `Default`, `WithValue`, `Types`, `Invalid`, `Disabled`, and `ReadOnly` states matching the public API.
- Create AI-first documentation in `implementation/series-3/3.10-input/`.

### 2.2 Out of Scope

- Refactoring legacy `packages/ui/src/forms/*` (`TextField`, `PasswordField`, `DatePicker`, `CurrencyInput`).
- Adding custom `size` variants that shadow native `<input size={number}>`.
- Adding label/error wrapper abstractions to `Input`.
- Modifying `apps/web/vitest.config.mts`, adding dependencies, or touching Storybook infrastructure (Series 3.15).
- Fixing pre-existing TS2308 export collisions in `packages/ui/src/index.ts`.

---

## 3. Acceptance Criteria

1. `Input` preserves `React.InputHTMLAttributes<HTMLInputElement>` (including native numeric `size`) and `forwardRef`.
2. `Input` works seamlessly in controlled, uncontrolled, `disabled`, `readOnly`, invalid, and `FormControl`/RHF composition flows.
3. Dedicated `Input.test.tsx` and `Input.stories.tsx` match the public API.
4. Uncached `bun run test -- --force`, `bun run lint -- --force`, `bun run typecheck -- --force`, and `bun run build -- --force` all pass.
