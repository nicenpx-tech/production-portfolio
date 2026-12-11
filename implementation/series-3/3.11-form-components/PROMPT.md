# Series 3.11 — Form Components: Prompt Record

> Recorded from the user request that initiated Series 3.11 in this repository.

## Goal

Create a new feature branch and harden the shared form component layer in `packages/ui` for production use by building on existing form primitives and composition without creating a duplicate form system.

## Scope & Guardrails

- Preserve Series 3.10 work and `apps/web/vitest.config.mts` Zod inline configuration.
- Audit `form.tsx`, `FormRootError.tsx`, `Input.tsx`, `Label.tsx`, `Textarea.tsx`, `Select.tsx`, `Checkbox.tsx`, `Switch.tsx`, `RadioGroup.tsx`, barrels, tests, stories, and `apps/web` form features before editing.
- Fix only reproducible gaps: `aria-describedby` preservation in `FormControl`, empty/whitespace error message & custom `children` handling in `FormMessage`/`FormRootError`, field-scoped state subscription, `FormField` transformed value types, and native control semantics/accessibility.
- Do not create `FormInput`/`FormSelect`/`FormCheckbox` wrappers, second validation layers, or new dependencies.
- Do not refactor `contact`/`profile` features or legacy `packages/ui/src/forms/*` unless required by acceptance criteria.
- Add comprehensive behavioral & accessibility tests and run uncached `test`, `lint`, `typecheck`, and `build`.
- Deliver AI-first docs in `implementation/series-3/3.11-form-components/` (`README.md`, `TASK.md`, `CHECKLIST.md`, `PROMPT.md`, `REVIEW.md`, `FINAL-REPORT.md`).
- Do not commit unless explicitly instructed.
