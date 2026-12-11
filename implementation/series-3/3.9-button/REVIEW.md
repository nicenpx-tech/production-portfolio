# Series 3.9 — Button: Review

## Architecture & API

- **Did we build on the existing `Button` rather than duplicating it?**
  YES. Hardened `packages/ui/src/components/Button.tsx` in place and preserved every active prop used across `apps/web`.
- **How was `asChild` resolved?**
  Removed from `ButtonProps`. Audit showed 0 call sites across `apps/` and `packages/`, no implementation in `Button.tsx` (meaning passing it leaked an invalid `asChild` DOM attribute onto `<button>`), and no `@radix-ui/react-slot` dependency. Exporting `buttonVariants` gives consumers a zero-dependency way to style `<Link>` or `<a>` elements like buttons.
- **Are semantics and form behavior safe?**
  YES. Defaulting `type="button"` prevents accidental form submission when `Button` is placed inside `<form>`, while explicit `type="submit"` and `type="reset"` continue working unchanged (verified in `Button.test.tsx` and all 4 web form suites).
- **Is loading accessible without duplicate announcements?**
  YES. `loading` sets `disabled`, `aria-busy="true"`, and `data-loading=""`. `Loader2` from `@repo/icons` defaults to `aria-hidden="true"` and `focusable="false"`, and `leftIcon`/`rightIcon` are hidden while loading and wrapped in `aria-hidden="true"` when visible. The button label itself remains the single accessible name.
- **Were icons and styling compliant with repo rules?**
  YES. Uses `Loader2` from `@repo/icons` (and `@repo/icons` in `Button.stories.tsx` and `Button.test.tsx`), Tailwind utility classes with dark-mode support, and zero arbitrary hex values.

## Verification Summary (Fresh, Uncached)

- `bun run test -- --force`: PASS (2/2 tasks, 0 cached — `@repo/ui` 3 files / 28 tests, `@portfolio/web` 9 files / 96 tests; **12 files / 124 tests total**)
- `bun --cwd apps/web --bun vitest run`: PASS (9 files / 96 tests; Zod inline in `apps/web/vitest.config.mts` verified intact)
- `bun run lint -- --force`: PASS (`@repo/icons` 4 files, `@portfolio/web` 45 files, 0 cached)
- `bun run typecheck -- --force`: PASS (`@repo/icons`, `@portfolio/web`, 0 cached)
- `bunx tsc --noEmit -p packages/ui/tsconfig.json`: 0 errors outside the 8 pre-existing TS2308 re-export collisions in `packages/ui/src/index.ts:8`
- `bun run build -- --force`: PASS (`next build`, 0 cached)

## Known Limitations (Pre-Existing, Out of Scope)

1. `@repo/design-tokens` currently exports primitive JS token objects only; semantic/component/theme CSS custom properties are still placeholders, so `Button` uses Tailwind palette tokens consistent with the rest of `packages/ui/src/components/*`.
2. `packages/ui/src/index.ts:8` still has 8 pre-existing TS2308 re-export collisions between `./components` and legacy `./forms`.
3. `packages/ui/biome.json` still references the nonexistent `@repo/biome-config` package, and `packages/ui/package.json` does not define `lint` or `typecheck` scripts yet.
4. Storybook runtime/build verification belongs to Series 3.15 and was not expanded here.
