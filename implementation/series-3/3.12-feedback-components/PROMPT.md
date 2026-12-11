# Series 3.12 — Feedback Components: Prompt Record

> Recorded from the user request that initiated Series 3.12 in this repository.

## Goal

Create a new feature branch and harden the existing feedback components (`Alert`, `Toast`, `Spinner`) in `packages/ui/src/feedback/` for production use while preserving public APIs and building on existing implementations without adding a toast provider, queue, portal, or global store.

## Scope & Guardrails

- Preserve Series 3.11 work and `apps/web/vitest.config.mts` Zod inline configuration.
- Audit `Alert.tsx`, `Toast.tsx`, `Spinner.tsx`, exports, call sites, stories, and tests before editing.
- Fix reproducible defects in semantics/accessibility (`role`, `aria-live`, urgency, no duplicate screen-reader announcements, `type="button"` on dismiss buttons), `Toast` timer lifecycle (`duration <= 0`, non-finite durations, `isLoading`, cleanup on unmount/prop change), and `Spinner` visible label announcement.
- Use `@repo/icons` (no direct `lucide-react` imports), Tailwind, and existing design-token conventions without new dependencies.
- Add comprehensive behavioral, accessibility, and fake-timer tests plus stories matching public APIs without expanding into Series 3.15 Storybook infrastructure.
- Run uncached `test`, `lint`, `typecheck`, and `build` and report exact counts and outcomes honestly.
- Deliver AI-first documentation in `implementation/series-3/3.12-feedback-components/` (`README.md`, `TASK.md`, `CHECKLIST.md`, `PROMPT.md`, `REVIEW.md`, `FINAL-REPORT.md`).
- Do not commit unless explicitly instructed.
