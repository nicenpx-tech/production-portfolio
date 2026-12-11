# Series 3.9 — Button: Prompt Record

> Recorded from the user request that initiated Series 3.9 in this repository.

## Goal

Create a new feature branch and harden the shared `Button` component in `packages/ui` for production use by building on the existing implementation rather than duplicating or rewriting it from scratch.

## Scope & Guardrails

- Preserve Series 3.8 work and the Vitest Zod inline configuration in `apps/web/vitest.config.mts`.
- Inspect `git status`, `git diff`, `Button.tsx`, exports, tests, stories, call sites, `@repo/design-tokens`, and `@repo/icons` before editing.
- Audit and harden variants, sizes, `fullWidth`, `leftIcon`/`rightIcon`, `loading`, `disabled`, `ref` forwarding, native button props, `type` semantics, keyboard/focus behavior, and accessible loading state without duplicate screen-reader announcements.
- Evaluate `asChild`: either implement it safely with repo-supported patterns or remove it safely if unused, documenting the trade-off.
- Use `@repo/icons` (no direct `lucide-react` imports) and Tailwind/design-token conventions without arbitrary visual values.
- Do not add dependencies or speculative abstractions.
- Update `Button.stories.tsx` to match the real API without expanding into Series 3.15 Storybook infrastructure.
- Expand behavioral & accessibility tests and run uncached `test`, `lint`, `typecheck`, and `build`.
- Deliver AI-first documentation in `implementation/series-3/3.9-button/` (`README.md`, `TASK.md`, `CHECKLIST.md`, `PROMPT.md`, `REVIEW.md`, `FINAL-REPORT.md`).
- Do not commit unless explicitly instructed.
