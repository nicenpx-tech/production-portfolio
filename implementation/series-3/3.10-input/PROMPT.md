# Series 3.10 — Input: Prompt Record

> Recorded from the user request that initiated Series 3.10 in this repository.

## Goal

Audit and harden the shared `Input` primitive in `packages/ui` for production use while building on the existing implementation and keeping all active forms working unchanged.

## Scope & Guardrails

- Read `AGENTS.md`, `HANDOFF.md`, Series 3.9 docs, `Input.tsx`, `form.tsx`, `Label.tsx`, `Textarea.tsx`, and legacy `packages/ui/src/forms/` before editing.
- Keep `Input` strictly as a bare, `FormControl`-composable `<input>` primitive; keep it distinct from legacy `TextField` and specialized inputs (`PasswordField`, `DatePicker`, `CurrencyInput`).
- Preserve native `<input>` semantics, `forwardRef`, native `size` typing (do not shadow with a custom size variant), and React Hook Form field prop spreading.
- Cover `disabled`, `readOnly`, `type`, `value`/`defaultValue`, `name`, `onChange`, `aria-invalid`, `aria-describedby`, and `focus-visible` behavior.
- Use Tailwind and existing design-token conventions without arbitrary values, CSS-in-JS, or new dependencies.
- Do not modify `vitest.config.mts` unless Series 3.10 introduces a new regression.
- Add/update behavioral tests and stories matching the public API without expanding into Series 3.15 Storybook infrastructure.
- Run uncached `test`, `lint`, `typecheck`, and `build` and report real counts/results honestly.
- Deliver AI-first documentation in `implementation/series-3/3.10-input/` (`README.md`, `TASK.md`, `CHECKLIST.md`, `PROMPT.md`, `REVIEW.md`, `FINAL-REPORT.md`).
- Do not commit unless explicitly instructed.
