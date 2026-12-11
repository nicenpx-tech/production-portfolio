# Series 3.8 — Icons Package (`@repo/icons`)

Shared, tree-shakeable icon package for the Production Portfolio monorepo.

## Package Structure

```
packages/icons/
├── package.json         # @repo/icons workspace package ("sideEffects": false)
├── tsconfig.json        # Extends @repo/tsconfig/library.json with React JSX
├── README.md            # Package usage guide
└── src/
    ├── types.ts         # IconProps, IconComponent
    ├── create-icon.tsx  # Ref-forwarding wrapper with WCAG accessibility defaults
    ├── icons.ts         # Curated, /* #__PURE__ */ tree-shakeable named icon exports
    └── index.ts         # Public barrel export
```

## Public API

### Icons (13 curated named exports)

`AlertCircle`, `Calendar`, `Check`, `CheckCircle`, `ChevronDown`, `Eye`, `EyeOff`, `Inbox`, `Info`, `Loader2`, `UploadCloud`, `X`, `XCircle`

### Types

- `IconProps`: extends `Omit<React.SVGProps<SVGSVGElement>, "ref">` with `size?: number | string`, `strokeWidth?: number | string`, and `absoluteStrokeWidth?: boolean`.
- `IconComponent`: `React.ForwardRefExoticComponent<IconProps & React.RefAttributes<SVGSVGElement>>`.

## Usage

```tsx
import { ChevronDown, Loader2, type IconProps } from "@repo/icons";

// Decorative icon (defaults to aria-hidden="true", focusable="false")
<Loader2 className="h-4 w-4 animate-spin" />

// Semantic icon (defaults to role="img", exposed to screen readers)
<ChevronDown size={16} aria-label="Expand options" />
```

## Rules

- Apps and shared packages must import icons from `@repo/icons`, not from `lucide-react` directly.
- Never use `export * from "lucide-react"`; add icons explicitly in `packages/icons/src/icons.ts` with `/* #__PURE__ */ createIcon(...)` and re-export from `src/index.ts`.
- Keep `packages/icons` decoupled from app business logic and hard-coded colors.
