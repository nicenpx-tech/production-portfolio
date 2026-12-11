# Series 3.10 — Input (`@repo/ui`)

Production-ready bare `Input` primitive in `packages/ui/src/components/forms/Input.tsx`.

## Public API

Import from `@repo/ui/components` (or `@repo/ui`):

```tsx
import { Input, type InputProps } from "@repo/ui/components";
```

- **`InputProps`**: `React.InputHTMLAttributes<HTMLInputElement>` (preserves native numeric `size?: number`, `type`, `name`, `value`, `defaultValue`, `disabled`, `readOnly`, `aria-invalid`, `aria-describedby`, and all native `<input>` attributes).
- **Default `type`**: `"text"` (overridable by any native input type such as `email`, `password`, `number`, `tel`, `url`, `search`, `date`, `file`).
- **Ref forwarding**: `React.forwardRef<HTMLInputElement, InputProps>`.

## Composition with React Hook Form

`Input` is intentionally a bare primitive and does **not** render its own label, helper text, or error message. Compose it inside `FormField` / `FormItem` / `FormLabel` / `FormControl` / `FormDescription` / `FormMessage`:

```tsx
<FormField
  control={form.control}
  name="email"
  render={({ field }) => (
    <FormItem>
      <FormLabel>Email</FormLabel>
      <FormControl>
        <Input type="email" placeholder="you@example.com" {...field} />
      </FormControl>
      <FormDescription>We will never share your email.</FormDescription>
      <FormMessage />
    </FormItem>
  )}
/>
```

## Role Boundary

- **`packages/ui/src/components/forms/Input.tsx`**: Bare, `FormControl`-composable primitive for the active form system.
- **`packages/ui/src/forms/{TextField,PasswordField,DatePicker,CurrencyInput}.tsx`**: Legacy self-contained form components kept separate and untouched.
