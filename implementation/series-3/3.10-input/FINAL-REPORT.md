# Series 3.10 — Input (`@repo/ui`): Final Report

## Overview

Series 3.10 audited and hardened the shared `Input` primitive in `packages/ui/src/components/forms/Input.tsx`, preserving its native `<input>` contract and `FormControl` / React Hook Form composition while adding comprehensive behavioral tests and Storybook stories.

## What Changed

### 1. Primitive (`packages/ui/src/components/forms/Input.tsx`)
- Kept `export type InputProps = React.InputHTMLAttributes<HTMLInputElement>` so native numeric `size`, `ref` forwarding, and React Hook Form `{...field}` spreading remain 100% native.
- Defaulted `type = "text"` (explicit DOM attribute while supporting all native input types).
- Added production state styling using Tailwind classes aligned with `Button` and the rest of `packages/ui`:
  - `read-only:bg-gray-50 read-only:text-gray-600 dark:read-only:bg-gray-800/60 dark:read-only:text-gray-300`
  - `file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-gray-900 dark:file:text-gray-100`
  - `dark:focus-visible:ring-offset-gray-900`
  - `aria-invalid:focus-visible:ring-red-500 dark:aria-invalid:border-red-400`

### 2. Tests (`packages/ui/src/__tests__/Input.test.tsx` — new, 8 tests)
- Native `<input>` rendering, default `type="text"`, `name`, `placeholder`, `autoComplete`, numeric `size={24}`, and `className` override
- Custom native input types (`email`, `password`, `number`)
- `ref` forwarding and `onChange` user typing
- Uncontrolled (`defaultValue`) and controlled (`value` + `onChange`) usage
- `disabled` (non-editable, `toBeDisabled()`) and `readOnly` (focusable, non-editable, `readonly` attribute)
- `aria-invalid` and `aria-describedby` accessibility attributes
- Keyboard focus (`user.tab()`) and `focus-visible` ring classes
- Full composition with `Form`, `FormField`, `FormItem`, `FormLabel`, `FormControl`, `FormDescription`, `FormMessage`, and React Hook Form `{...field}` spreading (including validation error wiring and recovery)

### 3. Storybook Stories (`packages/ui/src/stories/Input.stories.tsx` — new)
- Covers `Default`, `WithValue`, `Types` (`text`, `email`, `password`, `number`), `Invalid`, `Disabled`, and `ReadOnly` with `argTypes` matching the public API.

### 4. Documentation (`implementation/series-3/3.10-input/`)
- `README.md`, `TASK.md`, `CHECKLIST.md`, `PROMPT.md`, `REVIEW.md`, `FINAL-REPORT.md`

## Actual Verification Results (Fresh, Uncached)

| Check | Command | Result | Details |
| --- | --- | --- | --- |
| Workspace tests | `bun run test -- --force` | PASS (0 cached) | `@repo/ui`: 4 files / 36 tests (`Input.test.tsx` 8, `Button.test.tsx` 9, `cn.test.ts` 6, `index.test.ts` 13); `@portfolio/web`: 9 files / 96 tests — **13 files / 132 tests total** |
| Bun runtime web tests | `bun --cwd apps/web --bun vitest run` | PASS | 9 files / 96 tests (`apps/web/vitest.config.mts` Zod inline intact) |
| Workspace lint | `bun run lint -- --force` | PASS (0 cached) | `@repo/icons`: 4 files, `@portfolio/web`: 45 files |
| Workspace typecheck | `bun run typecheck -- --force` | PASS (0 cached) | `@repo/icons`, `@portfolio/web` |
| Direct `@repo/ui` typecheck | `bunx tsc --noEmit -p packages/ui/tsconfig.json` | 0 new errors | 8 pre-existing TS2308 errors remain in `packages/ui/src/index.ts:8` |
| Workspace build | `bun run build -- --force` | PASS (0 cached) | `next build` compiled all routes cleanly |

## Trade-Offs

- **No custom `size` prop on `Input`**: Avoids shadowing native `<input size={number}>` and keeps `InputProps` identical to `React.InputHTMLAttributes<HTMLInputElement>`. Height/padding overrides remain composable via `className` and `cn`.
- **Kept legacy `TextField` / specialized inputs untouched**: Preserves clear architectural separation between the bare `FormControl`-composable primitive (`components/forms/Input.tsx`) and legacy self-contained inputs (`forms/*`) without unrelated churn.

## Remaining Limitations (Pre-Existing, Out of Scope)

1. `@repo/design-tokens` semantic/component/theme CSS custom properties are still placeholders.
2. `packages/ui/src/index.ts:8` still has 8 pre-existing TS2308 re-export collisions between `./components` and legacy `./forms`.
3. `packages/ui/biome.json` still references `@repo/biome-config` (not yet created), and `packages/ui/package.json` has no `lint`/`typecheck` scripts yet.
4. Storybook build/runtime verification belongs to Series 3.15.

## Recommended Commit Message

```
feat(ui): harden Input primitive and add behavioral tests and stories

- Default Input type to "text" while preserving full native React.InputHTMLAttributes (including numeric size)
- Add read-only, file input, dark-mode focus ring offset, and aria-invalid focus ring Tailwind styles
- Add packages/ui/src/__tests__/Input.test.tsx covering native props, controlled/uncontrolled, disabled/readOnly, a11y, keyboard focus, and FormControl/RHF composition
- Add packages/ui/src/stories/Input.stories.tsx matching the public API
- Add Series 3.10 AI-first documentation under implementation/series-3/3.10-input/
```
