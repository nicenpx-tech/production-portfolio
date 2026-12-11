# Series 3.11 — Form Components (`@repo/ui`): Final Report

## Overview

Series 3.11 audited and hardened the shared form composition layer and control primitives in `packages/ui/src/components/forms/` on a new branch (`feature/series-3.11-form-components` branched from `develop` `1e2bc5d`, which includes Series 3.10). Only reproducible gaps were fixed; no duplicate form wrappers, validation layers, or dependencies were added.

## What Changed

### 1. Form Composition Primitives
- `packages/ui/src/components/forms/form.tsx`:
  - `FormControl`: merges caller-supplied `aria-describedby` tokens with `formDescriptionId` and conditional `formMessageId` (deduplicated) instead of overwriting caller attributes.
  - `FormMessage`: trims `error?.message` so empty/whitespace-only errors never render an empty `role="alert"` and properly fall back to custom `children` or `null`.
- `packages/ui/src/components/forms/FormRootError.tsx`:
  - Subscribes via `useFormState()` instead of `useFormContext().formState` and trims `errors.root?.message` so empty/whitespace-only root errors never render an empty `role="alert"`.

### 2. Form Control Primitives
- `packages/ui/src/components/forms/RadioGroup.tsx`:
  - `RadioGroupItem`: composes `group.onBlur` with any caller-provided `onBlur` handler instead of overwriting it via `{...props}`; adds `dark:peer-focus-visible:ring-offset-gray-900`.
- `packages/ui/src/components/forms/{Checkbox,Switch,Select,Textarea}.tsx`:
  - Added `dark:peer-focus-visible:ring-offset-gray-900` / `dark:focus-visible:ring-offset-gray-900` for dark-mode focus ring consistency with `Button` and `Input`.

### 3. Tests (`packages/ui/src/__tests__/Form.test.tsx` — new, 8 tests)
- Label / description / error ARIA wiring and preservation of caller-supplied `aria-describedby`
- `FormMessage` custom `children`, field error precedence, and whitespace-only error suppression
- `FormRootError` non-empty root error rendering and whitespace-only suppression
- `FormField` transformed value types (`TFieldValues` != `TTransformedValues`)
- Field-scoped isolation (updating/invalidating one field does not bleed into or re-render a sibling field's label)
- Standard (`Input`, `Textarea`, `Select`) and controlled (`Checkbox`, `Switch`, `RadioGroup` + `RadioGroupItem`) integration with keyboard (`Space`) and composed `onBlur`
- `useFormField` misuse error guard outside `<FormField>` / `<FormItem>`

### 4. Documentation (`implementation/series-3/3.11-form-components/`)
- `README.md`, `TASK.md`, `CHECKLIST.md`, `PROMPT.md`, `REVIEW.md`, `FINAL-REPORT.md`

## Actual Verification Results (Fresh, Uncached)

| Check | Command | Result | Details |
| --- | --- | --- | --- |
| Workspace tests | `bun run test -- --force` | PASS (0 cached) | `@repo/ui`: 5 files / 44 tests (`Form.test.tsx` 8, `Input.test.tsx` 8, `Button.test.tsx` 9, `cn.test.ts` 6, `index.test.ts` 13); `@portfolio/web`: 9 files / 96 tests — **14 files / 140 tests total** |
| Bun runtime web tests | `bun --cwd apps/web --bun vitest run` | PASS | 9 files / 96 tests (`apps/web/vitest.config.mts` Zod inline intact) |
| Workspace lint | `bun run lint -- --force` | PASS (0 cached) | `@repo/icons`: 4 files, `@portfolio/web`: 45 files |
| Workspace typecheck | `bun run typecheck -- --force` | PASS (0 cached) | `@repo/icons`, `@portfolio/web` |
| Direct `@repo/ui` typecheck | `bunx tsc --noEmit -p packages/ui/tsconfig.json` | 0 new errors | 8 pre-existing TS2308 errors remain in `packages/ui/src/index.ts:8` |
| Workspace build | `bun run build -- --force` | PASS (0 cached) | `next build` compiled all routes cleanly |

## Trade-Offs

- **Preserved `id: formItemId` in `FormControl`**: `FormLabel` binds `htmlFor={formItemId}`, so keeping `id: formItemId` on the cloned child guarantees label-to-control association even if a caller passes a conflicting `id`, while `aria-describedby` is merged non-destructively.
- **Kept `FormControl` on `React.cloneElement` without adding `@radix-ui/react-slot`**: Avoids adding a new dependency while keeping all existing controls and tests working identically.

## Remaining Limitations (Pre-Existing, Out of Scope)

1. `packages/ui/src/index.ts:8` still has 8 pre-existing TS2308 re-export collisions between `./components` and legacy `./forms`.
2. `packages/ui/biome.json` still references `@repo/biome-config` (not yet created), and `packages/ui/package.json` has no `lint`/`typecheck` scripts yet.
3. `@repo/design-tokens` semantic/component/theme CSS custom properties are still placeholders.
4. Storybook infrastructure belongs to Series 3.15.

## Recommended Commit Message

```
feat(ui): harden shared form composition primitives and add Form tests

- Preserve and merge caller aria-describedby tokens in FormControl without duplication
- Trim error messages in FormMessage and FormRootError to prevent empty role="alert" elements
- Subscribe FormRootError via useFormState() and compose group/item onBlur in RadioGroupItem
- Align dark-mode focus-visible ring offset across Checkbox, Switch, RadioGroupItem, Select, and Textarea
- Add packages/ui/src/__tests__/Form.test.tsx covering ARIA wiring, transformed types, field isolation, and all controls
- Add Series 3.11 AI-first documentation under implementation/series-3/3.11-form-components/
```
