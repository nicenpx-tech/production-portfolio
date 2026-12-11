# Series 3.11 — Form Components: Review

## Architecture & Scope

- **Did we avoid creating a second form system or wrapper abstractions?**
  YES. Built directly on `packages/ui/src/components/forms/*`; no `FormInput`, `FormSelect`, or `FormCheckbox` wrappers and no new dependencies were introduced.
- **Are ARIA associations and caller attributes preserved?**
  YES. `FormControl` now merges caller-provided `aria-describedby` tokens with `formDescriptionId` and conditional `formMessageId` (deduplicated) instead of overwriting them, while maintaining `id: formItemId` so `FormLabel`'s `htmlFor` always resolves accurately.
- **Are empty/whitespace error messages and custom children handled cleanly?**
  YES. Both `FormMessage` and `FormRootError` trim string error messages, prioritize real errors over custom `children`, fall back to `children` when the error message is empty/whitespace, and return `null` when neither is present — preventing empty `role="alert"` announcements.
- **Is field state subscription properly isolated?**
  YES. `useFormField` uses `useFormState({ name: fieldContext.name })` and `FormRootError` uses `useFormState()`. `Form.test.tsx` verifies that editing and invalidating one field does not bleed error state into or re-render a sibling field's label.
- **Are transformed form types (`z.input` vs `z.output`) preserved?**
  YES. `FormField` forwards `TTransformedValues`, verified in `Form.test.tsx` (`string` input -> `number` output) and in `apps/web` `ProfileForm.test.tsx`.

## Verification Summary (Fresh, Uncached)

- `bun run test -- --force`: PASS (2/2 tasks, 0 cached — `@repo/ui` 5 files / 44 tests, `@portfolio/web` 9 files / 96 tests; **14 files / 140 tests total**)
- `bun --cwd apps/web --bun vitest run`: PASS (9 files / 96 tests; Zod inline in `apps/web/vitest.config.mts` intact)
- `bun run lint -- --force`: PASS (`@repo/icons` 4 files, `@portfolio/web` 45 files, 0 cached)
- `bun run typecheck -- --force`: PASS (`@repo/icons`, `@portfolio/web`, 0 cached)
- `bunx tsc --noEmit -p packages/ui/tsconfig.json`: 0 errors outside the 8 pre-existing TS2308 re-export collisions in `packages/ui/src/index.ts:8`
- `bun run build -- --force`: PASS (`next build`, 0 cached)

## Known Limitations (Pre-Existing, Out of Scope)

1. `packages/ui/src/index.ts:8` still has 8 pre-existing TS2308 re-export collisions between `./components` and legacy `./forms`.
2. `packages/ui/biome.json` still references `@repo/biome-config` (not yet created), and `packages/ui/package.json` defines `test` / `test:watch` only.
3. `@repo/design-tokens` semantic/theme CSS variables remain placeholders, so form controls use consistent Tailwind palette utilities.
4. Storybook infrastructure belongs to Series 3.15.
