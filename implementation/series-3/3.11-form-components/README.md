# Series 3.11 — Form Components (`@repo/ui`)

Production-ready shared form composition primitives and bare controls in `packages/ui/src/components/forms/`.

## Public API

Import from `@repo/ui/components` (or `@repo/ui`):

```tsx
import {
  Form,
  FormField,
  FormItem,
  FormLabel,
  FormControl,
  FormDescription,
  FormMessage,
  FormRootError,
  Input,
  Label,
  Textarea,
  Select,
  Checkbox,
  Switch,
  RadioGroup,
  RadioGroupItem,
  useFormField,
} from "@repo/ui/components";
```

## Key Guarantees

- **Label / Description / Error ARIA Wiring**: `FormItem` generates stable `React.useId()` IDs; `FormLabel` sets `htmlFor={formItemId}`; `FormControl` injects `id`, `aria-invalid`, and merges any caller-provided `aria-describedby` tokens (deduplicated) with `formDescriptionId` and conditional `formMessageId`.
- **Clean Error Announcements**: `FormMessage` and `FormRootError` trim error messages so empty or whitespace-only errors never render an empty `role="alert"`; field/root errors take precedence over custom `children`, and `children` render as fallback when no non-empty error exists.
- **Scoped Subscriptions**: `useFormField` uses `useFormState({ name: fieldContext.name })` and `FormRootError` uses `useFormState()`, keeping field updates isolated from sibling fields.
- **Transformed Value Safety**: `FormField` forwards `TTransformedValues` so schemas with `z.input !== z.output` remain strictly typed end to end.
- **Standard vs Controlled Controls**:
  - `Input`, `Textarea`, `Select` accept `{...field}` directly.
  - `Checkbox`, `Switch` map `checked` + `onCheckedChange`.
  - `RadioGroup` + `RadioGroupItem` map `value` + `onValueChange` and compose both group and item `onBlur` handlers.
- **No Wrapper Duplication**: No `FormInput`, `FormSelect`, or `FormCheckbox` abstractions; Zod remains the single validation source and React Hook Form owns all form state.
