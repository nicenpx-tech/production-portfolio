# Series 3.8 — Icons Package (`@repo/icons`)

## Objective

Create the shared `@repo/icons` workspace package (`packages/icons/`) as the single, tree-shakeable icon entry point for the monorepo, and migrate all direct `lucide-react` imports in `packages/ui` to `@repo/icons` without altering component behavior or accessibility.

---

## 1. Pre-Work Audit & Findings

- **Branch & working tree**: Started on `develop` (post-Series 3.7 merge `8886e5a`) with an uncommitted edit in `packages/ui/package.json`:
  - Added `"@repo/icons": "workspace:*"`
  - Removed `"lucide-react": "^1.28.0"`
  - Contained a duplicate `"tailwind-merge": "^3.6.0"` key (fixed in place while preserving the user's dependency changes).
- **Roadmap check**: No conflicting definition for Series 3.8 exists in `implementation/`, `docs/`, `HANDOFF.md`, `AGENTS.md`, or `README.md`.
- **Existing icon usage**:
  - `packages/icons/` did not exist.
  - `apps/web` has zero direct `lucide-react` imports.
  - `packages/ui/src/` had 13 files importing 13 unique icons directly from `lucide-react`:
    `AlertCircle`, `Calendar`, `Check`, `CheckCircle`, `ChevronDown`, `Eye`, `EyeOff`, `Inbox`, `Info`, `Loader2`, `UploadCloud`, `X`, `XCircle`.
  - `lucide-react@1.28.0` is already locked in `bun.lock` with React 19 peer compatibility.

---

## 2. Scope

### 2.1 In Scope

- Create `packages/icons` (`@repo/icons`) with:
  - `package.json` (`"type": "module"`, `"sideEffects": false`, workspace exports, `lucide-react: ^1.28.0`, `typecheck` & `lint` scripts)
  - `tsconfig.json` extending `@repo/tsconfig/library.json` with React JSX
  - `README.md` documenting usage, props, accessibility defaults, and how to add icons
  - `src/types.ts` (`IconProps`, `IconComponent`)
  - `src/create-icon.tsx` (thin ref-forwarding wrapper standardizing `size`, `className`, SVG prop forwarding, and WCAG `aria-hidden` / `role="img"` defaults)
  - `src/icons.ts` (curated, `/* #__PURE__ */` tree-shakeable named exports for the 13 icons used in the repo)
  - `src/index.ts` (barrel export)
- Clean up the duplicate `"tailwind-merge"` key in `packages/ui/package.json` while keeping `"@repo/icons": "workspace:*"` and removing `"lucide-react"`.
- Update `bun.lock` via `bun install`.
- Migrate all 13 `packages/ui/src/**` files from `lucide-react` to `@repo/icons`.
- Add unit/integration tests verifying `@repo/icons` workspace alias resolution, named exports, prop/ref forwarding, accessibility defaults (`aria-hidden` vs `aria-label`), and `packages/ui` component rendering (`Button` loading state, `Select`, `Alert`, `Tag`, `EmptyState`).
- Create AI-first documentation in `implementation/series-3/3.8-icons-package/`.

### 2.2 Out of Scope

- Adding a second icon library.
- Re-exporting the entire `lucide-react` catalog (`export *`).
- Fixing the 8 pre-existing TS2308 re-export collisions in `packages/ui/src/index.ts`.
- Fixing pre-existing `@repo/biome-config` missing package in `packages/ui/biome.json`.
- Refactoring legacy `packages/ui/src/forms/*` components beyond swapping their icon import source.

---

## 3. Acceptance Criteria

1. `@repo/icons` resolves through Bun workspaces and TypeScript bundler module resolution.
2. All 13 curated icons and `IconProps` / `IconComponent` types are exported as tree-shakeable named exports.
3. Icons forward `ref`, `size`, `className`, and SVG attributes, default to `aria-hidden="true"` when decorative, and expose `role="img"` without `aria-hidden` when `aria-label` or `aria-labelledby` is provided.
4. Zero files in `packages/ui/src/` import from `lucide-react` directly.
5. Existing `packages/ui` components preserve their rendering, sizing, loading, and accessibility behavior.
6. User's uncommitted intent in `packages/ui/package.json` is preserved; `bun.lock` is updated via Bun.
7. Uncached `typecheck`, `lint`, `test`, and `build` checks pass and are reported honestly.
