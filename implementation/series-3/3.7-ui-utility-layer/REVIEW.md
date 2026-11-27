# Series 3.7 — UI Utility Layer: Review

## Architecture & Scope

- **Did we avoid duplicating existing utilities?**
  YES. `packages/ui/src/utils/index.ts` already provided `cn` and shared helpers. Rather than creating a second utility module in `packages/ui/src/lib/` or `apps/web/src/lib/`, we hardened the existing layer in place and extracted `cn.ts` behind the existing barrel export.
- **Did we avoid adding dependencies?**
  YES. Reused existing `clsx`, `tailwind-merge`, and `class-variance-authority` in `packages/ui/package.json`.
- **Did we avoid refactoring unrelated call sites?**
  YES. All 39 existing `import { cn } from '../utils'` / `'../../utils'` call sites and `Avatar.tsx`'s `getInitials` import work unchanged.
- **Are design tokens and Tailwind rules preserved?**
  YES. No visual values were hard-coded; `cn` composes Tailwind classes cleanly with `tailwind-merge`.

## Defects Fixed

| Utility | Defect Found | Fix Applied |
| --- | --- | --- |
| `cn` | `ClassValue` not re-exported; return type implicit | Extracted to `cn.ts`, added `: string`, re-exported `type ClassValue` |
| `VariantProps` | Custom `Parameters<T>[0]` failed assignability with real `cva(...)` functions | Re-exported `VariantProps` directly from `class-variance-authority` |
| `getInitials` | `"John   Doe"` produced `"J"` due to `.split(' ')`; `maxLength <= 0` mishandled | Split on `/\s+/`, filter empty tokens, guard `maxLength <= 0` |
| `truncate` | Negative `maxLength` sliced from the end of the string | Guard `maxLength <= 0` returning `""` |
| `formatRelativeTime` | Future dates (`diffInSeconds < 0`) always hit `< 60` seconds branch | Compare `Math.abs(diffInSeconds)` and use `Math.trunc` |
| `debounce` | `NodeJS.Timeout` leaked Node.js global types into UI package | Replaced with `ReturnType<typeof setTimeout>` |
| `isKeyboardShortcut` | Sensitive to modifier order and whitespace (`"shift + ctrl + k"`) | Normalized modifier order (`ctrl`, `meta`, `alt`, `shift`) and trimmed tokens |
| `createFocusTrap` | Crashed on empty containers; captured stale list; included disabled controls; used `as HTMLElement` | Query dynamically with `:not([disabled])`, guard empty list, use `querySelectorAll<HTMLElement>` |
| `isInViewport` / `copyToClipboard` | No SSR guards; fallback could throw | Added `typeof window`/`document` guards and safe `try/catch` |

## Verification Summary (Uncached)

- `bun --cwd packages/ui vitest run src/utils`: PASS (2 files, 19 tests)
- `bun --cwd apps/web vitest run`: PASS (8 files, 89 tests — 83 existing + 6 new)
- `bun run lint -- --force`: PASS (`@portfolio/web`: 44 files, 0 issues)
- `bun run typecheck -- --force`: PASS (`@portfolio/web`)
- `bunx tsc --noEmit -p packages/ui/tsconfig.json`: 0 errors in `packages/ui/src/utils/`; 8 pre-existing TS2308 errors in `packages/ui/src/index.ts` (unrelated to this series)
- `bun run build -- --force`: PASS (`next build`, all routes compiled)

## Known Limitations (Pre-Existing, Out of Scope)

1. `packages/ui/biome.json` extends `@repo/biome-config`, which does not exist in `packages/` yet, so Biome cannot be invoked directly against `packages/ui` without resolving that package first.
2. `packages/ui/package.json` defines no workspace `scripts` (`typecheck`, `lint`, `test`), so root `turbo` tasks currently execute only `@portfolio/web`.
3. `packages/ui/src/index.ts` has 8 pre-existing TS2308 re-export collisions between `./components` and legacy `./forms`.
4. `packages/ui` does not install `jsdom`, so DOM-based tests for `@repo/ui/utils` run via `apps/web`'s Vitest `jsdom` suite (`apps/web/src/shared/ui-utils.test.ts`).
