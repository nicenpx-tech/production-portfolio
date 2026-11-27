# Series 3.7 — UI Utility Layer

Shared UI utility layer owned by `@repo/ui` (`packages/ui/src/utils/`).

## Exports

Import from `@repo/ui/utils` (preferred for explicit utility imports) or `@repo/ui`:

```ts
import { cn, type ClassValue, type VariantProps, getInitials } from "@repo/ui/utils";
```

### Structure

```
packages/ui/src/utils/
├── cn.ts          # Class-name merging (clsx + tailwind-merge) and ClassValue type
├── cn.test.ts     # Unit tests for cn
├── index.ts       # Barrel export + hardened UI/DOM/formatting utilities
└── index.test.ts  # Unit tests for utilities and VariantProps compatibility
```

## Key Utilities

| Export | Purpose | Notes |
| --- | --- | --- |
| `cn(...inputs)` | Conditional class joining + Tailwind conflict resolution | Uses `clsx` + `tailwind-merge`; used across 39 files in `packages/ui` |
| `ClassValue` | Re-exported input type from `clsx` | Prevents consumers from needing a direct `clsx` dependency |
| `VariantProps` | Re-exported from `class-variance-authority` | Compatible with `cva(...)` under strict TypeScript |
| `getInitials(name, maxLength?)` | Display-name initials (used by `Avatar`) | Collapses irregular whitespace; guards empty input and `maxLength <= 0` |
| `truncate(text, maxLength?)` | Ellipsis truncation | Guards `maxLength <= 0` |
| `formatCurrency(value, currency?, locale?)` | `Intl.NumberFormat` currency formatting | Pure helper |
| `formatRelativeTime(date, locale?)` | `Intl.RelativeTimeFormat` relative time | Handles both past and future dates |
| `debounce(func, wait)` / `throttle(func, limit)` | Timing helpers | Uses `ReturnType<typeof setTimeout>` (no Node.js type coupling) |
| `isKeyboardShortcut(event, shortcuts)` | Shortcut matching | Normalizes modifier order (`ctrl`, `meta`, `alt`, `shift`) and whitespace |
| `createFocusTrap(container)` | Modal/dialog Tab focus trap | Queries enabled focusable elements dynamically; safe on empty containers |
| `isInViewport(element)` | Viewport bounds check | SSR-safe guard when `window`/`document` are unavailable |
| `copyToClipboard(text)` | Clipboard helper with legacy fallback | SSR-safe and catches fallback errors cleanly |
| `generateId(prefix?)` | Simple incremental ID helper | Prefer `React.useId()` inside React components for SSR hydration safety |

## Rules

- Do not create duplicate `cn` helpers in `apps/web` or feature folders; import from `@repo/ui/utils`.
- Keep design tokens as the single source of truth for visual values; `cn` only composes Tailwind classes.
- Do not add dependencies when `clsx`, `tailwind-merge`, and `class-variance-authority` already cover the need.

## Tests

- Unit tests (colocated in `packages/ui`): `bun --cwd packages/ui vitest run src/utils`
- Consumer export & DOM tests (`apps/web`): `bun --cwd apps/web vitest run`
