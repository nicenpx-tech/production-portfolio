# Series 3.7 — UI Utility Layer: Prompt Record

> Recorded from the user request that initiated Series 3.7 in this repository.

## Goal

Audit and prepare the shared UI utility layer (`packages/ui`) for production use following the repository roadmap and rules. Do not assume utilities are missing: inspect the existing codebase first, especially `packages/ui` and shared helpers such as `cn` and class name utilities.

## Required Pre-Work

1. Read `AGENTS.md` and `apps/web/AGENTS.md` where relevant.
2. Read existing roadmap, `HANDOFF.md`, and Series 3.6.6 reports.
3. Inspect `packages/ui` structure, existing utilities, and all call sites.
4. Inspect dependencies, exports, tests, lint, and TypeScript configuration.
5. Determine Series 3.7 scope from repository evidence; if requirements are underspecified, record assumptions and constraints in documentation before implementing.

## Scope & Guardrails

- Implement only UI utilities that are necessary and backed by real use cases in shared UI.
- Keep design tokens as the source of truth for visual values and use Tailwind per project rules.
- Follow existing package aliases (`@repo/ui`, `@repo/ui/utils`) and export patterns.
- Do not add dependencies when existing packages already solve the problem.
- Do not refactor unrelated call sites.
- Do not duplicate existing utilities.
- If existing utilities already work, fix only verified gaps and explain the rationale.

## Quality, Verification & Deliverables

- Add or update tests covering added/fixed behavior, edge cases, and package exports.
- Run project checks: typecheck, lint, tests, and build. Do not cite cached or historical outputs as current results without noting it.
- Deliver AI-first documentation in `implementation/series-3/3.7-ui-utility-layer/`:
  - `README.md`
  - `TASK.md`
  - `CHECKLIST.md`
  - `PROMPT.md`
  - `REVIEW.md`
  - `FINAL-REPORT.md`
- Do not create a git commit unless explicitly requested; provide a recommended commit message in the final report.
- Stop before editing code if repository docs define Series 3.7 differently from UI Utility Layer (verified: no conflict exists).
