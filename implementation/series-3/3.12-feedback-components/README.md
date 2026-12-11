# Series 3.12 — Feedback Components (`@repo/ui`)

Production-ready shared feedback components in `packages/ui/src/feedback/`.

## Public API

Import from `@repo/ui/feedback` (or `@repo/ui`):

```tsx
import {
  Alert,
  alertVariants,
  Toast,
  toastVariants,
  Spinner,
  spinnerVariants,
  type AlertProps,
  type ToastProps,
  type SpinnerProps,
} from "@repo/ui/feedback";
```

## Components & Accessibility Contracts

- **`Alert`**:
  - Variants: `"info" | "success" | "warning" | "error"` (default `"info"`).
  - Defaults to `role="alert"` (overridable via `role`, e.g. `role="status"`).
  - Supports rich block or inline `children`, decorative `@repo/icons` icons (`aria-hidden="true"`), and an accessible dismiss button (`type="button"`, `aria-label="Dismiss"`, `focus-visible` ring).
- **`Toast`**:
  - Variants: `"default" | "success" | "error" | "warning" | "info"` (default `"default"`).
  - Uses `role="alert"` + `aria-live="assertive"` for `variant="error"` (when not loading) and `role="status"` + `aria-live="polite"` otherwise, with `aria-atomic="true"` and `aria-busy="true"` while `isLoading`.
  - Auto-dismisses via `onDismiss` only when `!isLoading` and `duration` is a positive finite number; always cleans up on unmount or prop change.
  - Dismiss button uses `type="button"` and `focus-visible` ring.
- **`Spinner`**:
  - Sizes: `"sm" | "md" | "lg" | "xl"`; Colors: `"default" | "primary" | "white"`.
  - Places `role="status"` + `aria-live="polite"` on the outer container and marks the spinning ring `aria-hidden="true"`.
  - Renders visible `label` once without duplicating `aria-label`; falls back to `<span className="sr-only">Loading</span>` only when neither `label` nor `aria-label`/`aria-labelledby` is supplied.
