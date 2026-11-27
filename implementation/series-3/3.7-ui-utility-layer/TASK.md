# Series 3.7 — UI Utility Layer

## Objective

Audit and harden the shared UI utility layer in `packages/ui` (`@repo/ui/utils` and `@repo/ui`) so it is production-ready, type-safe, SSR-safe, and verified by tests — without adding dependencies, duplicating existing helpers, or refactoring unrelated call sites.

---

## 1. Evidence & Assumptions

Before implementation, the repository was audited:

- **Roadmap check**: No document in `implementation/`, `docs/`, `HANDOFF.md`, `AGENTS.md`, or `README.md` defines Series 3.7 differently from UI Utility Layer. `HANDOFF.md` ends at Series 3.6.4, `AGENTS.md` ends at §110 (Series 3.6.6), and `implementation/series-3/` contains `3.4-design-tokens` and `3.6-production-form-system` (`3.6.1`–`3.6.6`).
- **Existing utility layer**: `packages/ui/src/utils/index.ts` already exists and is exported via:
  - `@repo/ui/utils` (`packages/ui/package.json` `"./utils": "./src/utils/index.ts"`)
  - `@repo/ui` (`packages/ui/src/index.ts` `export * from './utils'`)
- **Call sites**:
  - `cn` is imported from `../utils` or `../../utils` across 39 component files in `packages/ui/src/`.
  - `getInitials` is imported in `packages/ui/src/data-display/Avatar.tsx`.
  - No duplicate `cn` or class-name helper exists in `apps/web` or `packages/ui/src/lib/`.
- **Existing dependencies**: `clsx` (`^2.1.1`), `tailwind-merge` (`^3.6.0`), and `class-variance-authority` (`^0.7.1`) are already installed in `packages/ui/package.json`.

### Assumptions & Constraints

1. **Preserve public exports**: Existing exports from `@repo/ui/utils` are preserved for backward compatibility; only verified defects, type gaps, and SSR/runtime edge cases are fixed.
2. **No new dependencies**: Existing `clsx`, `tailwind-merge`, and `class-variance-authority` satisfy all UI utility needs.
3. **No speculative utilities**: Do not invent new helpers without a real use case in shared UI (AGENTS.md §1.2, §1.3).
4. **Design tokens & Tailwind**: `cn` merges Tailwind classes cleanly without hard-coding visual values or overriding design-token architecture.
5. **Pre-existing repository limitations** (out of scope for Series 3.7):
   - `packages/ui/src/index.ts` has 8 pre-existing TS2308 re-export collisions between `./components` and legacy `./forms` (`Checkbox`, `Select`, `Switch`, `Textarea`).
   - `packages/ui/biome.json` extends `@repo/biome-config`, which does not yet exist in `packages/`.
   - `packages/ui/package.json` does not define workspace `scripts` (`typecheck`, `lint`, `test`) and does not include `jsdom`.

---

## 2. Scope

### 2.1 In Scope

- Extract `cn` and re-export `ClassValue` into `packages/ui/src/utils/cn.ts` and re-export from `packages/ui/src/utils/index.ts` (zero call-site churn).
- Fix `VariantProps` in `packages/ui/src/utils/index.ts` to re-export CVA's `VariantProps` from `class-variance-authority` instead of the broken `Parameters<T>[0]` alias.
- Fix real edge-case and safety gaps in existing utilities:
  - `getInitials`: handle multiple/irregular whitespace, empty/whitespace-only input, and `maxLength <= 0`.
  - `truncate`: guard `maxLength <= 0` so negative lengths do not slice from the end.
  - `formatRelativeTime`: compare `Math.abs(diffInSeconds)` and use `Math.trunc` so future dates format in the right unit.
  - `debounce`: replace `NodeJS.Timeout` with `ReturnType<typeof setTimeout>` to stay runtime-agnostic.
  - `isKeyboardShortcut`: normalize modifier order and whitespace for deterministic matching.
  - `createFocusTrap`: exclude disabled elements, guard empty focusable lists against crashes, query dynamically, and remove unsafe `as HTMLElement` casts.
  - `isInViewport` and `copyToClipboard`: add SSR safety guards and safe fallback handling.
- Add colocated unit tests in `packages/ui/src/utils/cn.test.ts` and `packages/ui/src/utils/index.test.ts`.
- Add consumer export & DOM integration tests in `apps/web/src/shared/ui-utils.test.ts` importing from `@repo/ui/utils`.
- Create AI-first documentation in `implementation/series-3/3.7-ui-utility-layer/`.

### 2.2 Out of Scope

- Refactoring unrelated call sites in `packages/ui` or `apps/web`.
- Removing legacy `packages/ui/src/forms/*` or resolving `packages/ui/src/index.ts` TS2308 collisions.
- Creating `@repo/biome-config` or adding `jsdom` to `packages/ui`.
- Adding new dependencies.

---

## 3. Acceptance Criteria

1. `cn` and `ClassValue` are exported from `@repo/ui/utils` (and `@repo/ui`) with deterministic Tailwind conflict resolution.
2. `VariantProps` from `@repo/ui/utils` is type-compatible with `class-variance-authority`'s `cva`.
3. Existing utility edge cases (`getInitials`, `truncate`, `formatRelativeTime`, `debounce`, `isKeyboardShortcut`, `createFocusTrap`, `isInViewport`, `copyToClipboard`) are fixed without breaking existing signatures.
4. No duplicate utility implementations and no new dependencies are introduced.
5. Colocated unit tests in `packages/ui/src/utils/` and consumer export tests in `apps/web` pass.
6. Workspace `typecheck`, `lint`, `test`, and `build` pass (with exact commands and scope reported honestly).
7. All 6 AI-first delivery documents in `implementation/series-3/3.7-ui-utility-layer/` match the implemented code.
