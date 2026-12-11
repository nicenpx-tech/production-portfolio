# Series 3.9 — Button (`@repo/ui`)

Production-ready shared `Button` component in `packages/ui/src/components/Button.tsx`.

## Public API

Import from `@repo/ui/components` (or `@repo/ui`):

```tsx
import { Button, buttonVariants, type ButtonProps } from "@repo/ui/components";
```

### Props

| Prop | Type | Default | Behavior |
| --- | --- | --- | --- |
| `variant` | `"primary" \| "secondary" \| "ghost" \| "outline" \| "link" \| "destructive"` | `"primary"` | Visual style via CVA |
| `size` | `"sm" \| "md" \| "lg" \| "xl" \| "icon"` | `"md"` | Height, padding, and text scale |
| `fullWidth` | `boolean` | `false` | Applies `w-full` when `true` |
| `type` | `"button" \| "submit" \| "reset"` | `"button"` | Prevents accidental form submission |
| `loading` | `boolean` | `false` | Disables button, sets `aria-busy="true"` & `data-loading=""`, swaps side icons for `@repo/icons` `Loader2` (`aria-hidden="true"`) |
| `disabled` | `boolean` | `false` | Disables pointer and keyboard activation |
| `leftIcon` / `rightIcon` | `React.ReactNode` | — | Rendered in `aria-hidden="true"` wrappers when not loading |
| Native `<button>` props & `ref` | `React.ButtonHTMLAttributes<HTMLButtonElement>` | — | Forwarded directly to `<button>` |

### Styling Navigation Links as Buttons

`asChild` was intentionally removed (unused, unimplemented, and avoids adding `@radix-ui/react-slot`). Compose `buttonVariants(...)` directly on `<Link>` or `<a>`:

```tsx
<Link href="/projects" className={buttonVariants({ variant: "outline", size: "sm" })}>
  View projects
</Link>
```

## Accessibility Contract

- Always renders a native `<button>` element (keyboard `Enter`/`Space` and focus-visible ring included).
- Defaults to `type="button"`; forms explicitly pass `type="submit"`.
- `loading` sets `disabled` + `aria-busy="true"` while keeping the spinner `aria-hidden="true"` so screen readers do not announce duplicate status text.
- Icon-only buttons (`size="icon"`) must provide `aria-label`.
