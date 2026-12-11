# Series 3.10 — Input: Review

## Architecture & Scope

- **Does `Input` preserve the native `<input>` contract?**
  YES. `InputProps` remains `React.InputHTMLAttributes<HTMLInputElement>`, keeping native numeric `size?: number`, `ref` forwarding, and direct React Hook Form `{...field}` prop spreading intact. No custom `size` variant was added.
- **Is `Input` cleanly separated from `FormControl` and legacy `TextField`?**
  YES. `Input` renders only `<input>` without owning labels, helper text, or error messages. Legacy `packages/ui/src/forms/{TextField,PasswordField,DatePicker,CurrencyInput}.tsx` were left untouched.
- **Are states (`disabled`, `readOnly`, `aria-invalid`, `focus-visible`, `file:`) handled consistently?**
  YES. Added `read-only:*` styling (distinguishable while remaining focusable), `file:*` reset/typography classes, dark-mode `focus-visible:ring-offset-gray-900`, and `aria-invalid:focus-visible:ring-red-500` / `dark:aria-invalid:border-red-400`.
- **Were all active form consumers preserved without regressions?**
  YES. All 4 web form suites (`ContactForm`, `ProfileForm`, `FormFieldsExample`, `FormFoundationExample`) and the new `Input.test.tsx` `FormControl` + RHF composition test pass.

## Verification Summary (Fresh, Uncached)

- `bun run test -- --force`: PASS (2/2 tasks, 0 cached — `@repo/ui` 4 files / 36 tests, `@portfolio/web` 9 files / 96 tests; **13 files / 132 tests total**)
- `bun --cwd apps/web --bun vitest run`: PASS (9 files / 96 tests; Zod inline in `apps/web/vitest.config.mts` intact)
- `bun run lint -- --force`: PASS (`@repo/icons` 4 files, `@portfolio/web` 45 files, 0 cached)
- `bun run typecheck -- --force`: PASS (`@repo/icons`, `@portfolio/web`, 0 cached)
- `bunx tsc --noEmit -p packages/ui/tsconfig.json`: 0 errors outside the 8 pre-existing TS2308 re-export collisions in `packages/ui/src/index.ts:8`
- `bun run build -- --force`: PASS (`next build`, 0 cached)

## Known Limitations (Pre-Existing, Out of Scope)

1. `@repo/design-tokens` semantic/component/theme CSS variables are still placeholders, so `Input` uses Tailwind palette tokens consistent with `Button`, `Textarea`, and `Select`.
2. `packages/ui/src/index.ts:8` still has 8 pre-existing TS2308 re-export collisions between `./components` and legacy `./forms`.
3. `packages/ui/biome.json` still references `@repo/biome-config` (not yet created), and `packages/ui/package.json` defines `test` / `test:watch` only (no `lint` / `typecheck` scripts yet).
4. Storybook build/runtime verification belongs to Series 3.15.
