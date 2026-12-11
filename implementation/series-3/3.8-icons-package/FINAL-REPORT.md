# Series 3.8 — Icons Package (`@repo/icons`): Final Report

## Overview

Series 3.8 introduces `@repo/icons` (`packages/icons/`) as the shared, tree-shakeable icon package for the monorepo and migrates all direct `lucide-react` imports in `packages/ui` to `@repo/icons`. Existing `lucide-react@1.28.0` was reused without adding a second icon library, and the user's uncommitted dependency intent in `packages/ui/package.json` was preserved.

## Public API Created (`@repo/icons`)

- **Package**: `packages/icons/` (`"name": "@repo/icons"`, `"type": "module"`, `"sideEffects": false`, `"exports": { ".": "./src/index.ts" }`)
- **Types** (`packages/icons/src/types.ts`):
  - `IconProps`: `Omit<React.SVGProps<SVGSVGElement>, "ref">` + `size`, `strokeWidth`, `absoluteStrokeWidth`
  - `IconComponent`: `React.ForwardRefExoticComponent<IconProps & React.RefAttributes<SVGSVGElement>>`
- **Factory** (`packages/icons/src/create-icon.tsx`):
  - `createIcon(displayName, LucideComponent)` — forwards `ref`, `size`, `className`, and SVG props; defaults decorative icons to `aria-hidden="true"` and `focusable="false"`; defaults labeled icons (`aria-label` / `aria-labelledby`) to `role="img"` without `aria-hidden`.
- **Curated Named Exports** (`packages/icons/src/icons.ts`, `src/index.ts`):
  - `AlertCircle`, `Calendar`, `Check`, `CheckCircle`, `ChevronDown`, `Eye`, `EyeOff`, `Inbox`, `Info`, `Loader2`, `UploadCloud`, `X`, `XCircle` (each annotated `/* #__PURE__ */` for tree-shaking).

### Usage

```tsx
import { ChevronDown, Loader2, type IconProps } from "@repo/icons";

<Loader2 className="h-4 w-4 animate-spin" />
<ChevronDown size={16} aria-label="Expand section" />
```

## What Changed

### New Package (`packages/icons/`)
- `packages/icons/package.json`
- `packages/icons/tsconfig.json`
- `packages/icons/README.md`
- `packages/icons/src/types.ts`
- `packages/icons/src/create-icon.tsx`
- `packages/icons/src/icons.ts`
- `packages/icons/src/index.ts`

### Migrated Consumers (`packages/ui/src/` — 13 files)
- `packages/ui/src/components/Button.tsx` (`Loader2`)
- `packages/ui/src/components/forms/Select.tsx` (`ChevronDown`)
- `packages/ui/src/forms/PasswordField.tsx` (`Eye`, `EyeOff`)
- `packages/ui/src/forms/DatePicker.tsx` (`Calendar`)
- `packages/ui/src/forms/FileUpload.tsx` (`UploadCloud`)
- `packages/ui/src/forms/Checkbox.tsx` (`Check`)
- `packages/ui/src/forms/Select.tsx` (`ChevronDown`)
- `packages/ui/src/forms/Textarea.tsx` (`Loader2`)
- `packages/ui/src/overlays/Dialog.tsx` (`X`)
- `packages/ui/src/feedback/Alert.tsx` (`Info`, `CheckCircle`, `AlertCircle`, `XCircle`, `X`)
- `packages/ui/src/feedback/Toast.tsx` (`Check`, `X`, `Info`, `AlertCircle`, `Loader2`, `X as CloseIcon`)
- `packages/ui/src/data-display/Tag.tsx` (`X`)
- `packages/ui/src/data-display/EmptyState.tsx` (`Inbox`)

### Workspace Dependencies & Lockfile
- `packages/ui/package.json`: preserved user's `"@repo/icons": "workspace:*"` addition and `"lucide-react"` removal; removed only the duplicate `"tailwind-merge": "^3.6.0"` key.
- `apps/web/package.json`: added `"@repo/icons": "workspace:*"` so web consumers and tests resolve `@repo/icons` explicitly without phantom dependencies.
- `bun.lock`: updated via `bun install`.

### Tests Added
- `apps/web/src/shared/icons.test.tsx` (7 tests): verifies workspace alias import, all 13 curated named exports & `displayName`, `size`/`className`/`strokeWidth`/`ref` forwarding, decorative vs labeled accessibility behavior, and migrated `@repo/ui` components (`Button` loading spinner, `Select`, `Alert`, `Tag`, `EmptyState`).

### Documentation Added
- `implementation/series-3/3.8-icons-package/{README,TASK,CHECKLIST,PROMPT,REVIEW,FINAL-REPORT}.md`

## Actual Verification Results (Fresh, Uncached)

### Workspace-Level (Turborepo `--force`, 0 cached)

| Check | Command | Scope Executed | Result |
| --- | --- | --- | --- |
| Lint | `bun run lint -- --force` | `@repo/icons` (4 files), `@portfolio/web` (45 files) | PASS |
| Typecheck | `bun run typecheck -- --force` | `@repo/icons`, `@portfolio/web` | PASS |
| Build | `bun run build -- --force` | `@portfolio/web` (`next build`) | PASS |

### Direct Package Checks

| Check | Command | Result | Notes |
| --- | --- | --- | --- |
| Remaining `lucide-react` imports | `grep -rn "lucide-react" packages/ui/src apps/web/src` | PASS | 0 matches |
| Web unit & integration tests | `bun --cwd apps/web vitest run` | PASS | 9 files, 96 tests (89 existing + 7 new) |
| UI utils unit tests | `bun --cwd packages/ui vitest run src/utils` | PASS | 2 files, 19 tests |
| Direct `@repo/ui` typecheck | `bunx tsc --noEmit -p packages/ui/tsconfig.json` | 0 new errors | 8 pre-existing TS2308 errors remain in `packages/ui/src/index.ts:8` |

## Trade-Offs

- **Curated exports vs wildcard re-export**: Requiring explicit registration in `packages/icons/src/icons.ts` adds a 2-line step when introducing a new icon, in exchange for guaranteed tree-shaking, an auditable icon inventory, and consistent accessibility defaults across the monorepo.
- **Thin `createIcon` wrapper vs direct re-export**: Wrapping each Lucide icon adds minimal runtime overhead while ensuring every decorative icon gets `aria-hidden="true"` / `focusable="false"` and every labeled icon gets `role="img"` automatically.
- **Tests hosted in `apps/web`**: Because `packages/icons` and `packages/ui` do not install `jsdom`, React Testing Library DOM tests for `@repo/icons` and migrated `@repo/ui` components live in `apps/web/src/shared/icons.test.tsx`, where they also prove real workspace alias resolution end to end.

## Remaining Limitations (Pre-Existing, Out of Scope)

1. `packages/ui/src/index.ts:8` still has 8 pre-existing TS2308 re-export collisions between `./components` and legacy `./forms`.
2. `packages/ui/biome.json` still references the nonexistent `@repo/biome-config` package.
3. `packages/ui/package.json` still defines no workspace `scripts` (`lint`, `typecheck`, `test`).
4. `packages/ui/src/icons/` remains an empty directory (left untouched to avoid unrelated structural removals).

## Recommended Commit Message

```
feat(icons): add @repo/icons workspace package and migrate packages/ui imports

- Create packages/icons (@repo/icons) with curated, tree-shakeable named exports and IconProps/IconComponent types
- Standardize ref, size, className, SVG prop forwarding, and WCAG aria-hidden/role defaults via createIcon
- Migrate all 13 direct lucide-react imports in packages/ui/src to @repo/icons
- Deduplicate tailwind-merge in packages/ui/package.json, add @repo/icons to apps/web/package.json, and update bun.lock
- Add @repo/icons API and @repo/ui consumer integration tests in apps/web/src/shared/icons.test.tsx
- Add Series 3.8 AI-first documentation under implementation/series-3/3.8-icons-package/
```
