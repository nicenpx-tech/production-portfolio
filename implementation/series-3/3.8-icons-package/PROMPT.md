# Series 3.8 — Icons Package: Prompt Record

> Recorded from the user request that initiated Series 3.8 in this repository.

## Goal

Create or finalize the shared `@repo/icons` package in the monorepo and establish a consistent way for packages and apps to consume icons through it, following the repository roadmap, rules, and workspace conventions.

## Pre-Existing Working Tree State

`packages/ui/package.json` contained uncommitted user changes:
- Added `@repo/icons: workspace:*`
- Modified other dependencies (removed `lucide-react` and left a duplicate `tailwind-merge` key)

Requirement: inspect `git status` and `git diff` first, preserve user edits, fix only duplicate/invalid dependency entries related to Series 3.8, and record the rationale in the report.

## Scope & Guardrails

- Create `packages/icons` (`@repo/icons`) with clear, tree-shakeable named exports and required types (`IconProps`, `IconComponent`).
- Standardize props (`size`, `className`, `aria-label`, SVG prop forwarding) without over-abstraction.
- Reuse existing `lucide-react` (`^1.28.0`); do not introduce a new icon library without documented justification.
- Migrate `packages/ui` direct `lucide-react` imports to `@repo/icons` while preserving component behavior, accessibility, sizing, colors, and loading states.
- Update `bun.lock` via Bun.
- Do not fix pre-existing TS2308 export collisions in `packages/ui/src/index.ts`.
- Add tests for workspace alias imports, named exports, prop/accessibility forwarding, and existing component rendering.
- Run uncached `typecheck`, `lint`, `tests`, and `build` and report exact commands and outcomes honestly.
- Deliver AI-first docs in `implementation/series-3/3.8-icons-package/` (`README.md`, `TASK.md`, `CHECKLIST.md`, `PROMPT.md`, `REVIEW.md`, `FINAL-REPORT.md`).
- Do not commit unless explicitly requested.
