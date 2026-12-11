# @repo/icons

Shared, tree-shakeable icon package for the Production Portfolio monorepo.

## Usage

```tsx
import { ChevronDown, Loader2, type IconProps } from "@repo/icons";

// Decorative icon (automatically gets aria-hidden="true" and focusable="false")
<Loader2 className="h-4 w-4 animate-spin" />

// Semantic icon (automatically gets role="img" and remains exposed to screen readers)
<ChevronDown size={16} aria-label="Expand section" />
```

## Public API

- **Curated named icon exports**: `AlertCircle`, `Calendar`, `Check`, `CheckCircle`, `ChevronDown`, `Eye`, `EyeOff`, `Inbox`, `Info`, `Loader2`, `UploadCloud`, `X`, `XCircle`
- **Types**: `IconProps`, `IconComponent`

## Conventions

- Import icons from `@repo/icons` instead of importing `lucide-react` directly in apps or shared UI packages.
- Add new icons explicitly in `src/icons.ts` using `/* #__PURE__ */ createIcon(...)` and re-export from `src/index.ts`. Do not use `export * from "lucide-react"`.
- Style icons with Tailwind classes (`className`) or `size` props rather than hard-coded color hex values.
