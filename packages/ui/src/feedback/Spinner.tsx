import { cva, type VariantProps } from "class-variance-authority";
import * as React from "react";
import { cn } from "../utils";

export const spinnerVariants = cva(
  "animate-spin rounded-full border-2 border-transparent",
  {
    variants: {
      size: {
        sm: "h-4 w-4 border-t-current",
        md: "h-6 w-6 border-t-current",
        lg: "h-8 w-8 border-t-current",
        xl: "h-12 w-12 border-t-current",
      },
      color: {
        default:
          "border-gray-200 text-gray-600 dark:border-gray-700 dark:text-gray-400",
        primary:
          "border-indigo-200 text-indigo-600 dark:border-indigo-900 dark:text-indigo-400",
        white: "border-gray-300 text-white",
      },
    },
    defaultVariants: {
      size: "md",
      color: "default",
    },
  },
);

export interface SpinnerProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "color">,
    VariantProps<typeof spinnerVariants> {
  /** Optional visible loading label; announced once without duplicating aria-label. */
  label?: string;
}

/**
 * Spinner - Accessible loading indicator.
 *
 * Exposes `role="status"` on the outer container with a decorative spinning
 * ring (`aria-hidden="true"`). When `label` is provided it is rendered once
 * as visible text; when omitted (and no `aria-label` is supplied) an sr-only
 * "Loading" fallback ensures screen readers still announce the status.
 */
export const Spinner = React.forwardRef<HTMLDivElement, SpinnerProps>(
  (
    {
      size,
      color,
      label,
      role = "status",
      "aria-live": ariaLive = "polite",
      "aria-label": ariaLabel,
      "aria-labelledby": ariaLabelledBy,
      className,
      ...props
    },
    ref,
  ) => {
    const trimmedLabel = typeof label === "string" ? label.trim() : "";
    const hasAccessibleName = Boolean(
      trimmedLabel || ariaLabel || ariaLabelledBy,
    );

    return (
      <div
        ref={ref}
        role={role}
        aria-live={ariaLive}
        aria-label={ariaLabel}
        aria-labelledby={ariaLabelledBy}
        className={cn("inline-flex items-center gap-2", className)}
        {...props}
      >
        <div
          aria-hidden="true"
          className={cn(spinnerVariants({ size, color }))}
        />
        {trimmedLabel ? (
          <span className="text-sm text-gray-600 dark:text-gray-400">
            {trimmedLabel}
          </span>
        ) : (
          !hasAccessibleName && <span className="sr-only">Loading</span>
        )}
      </div>
    );
  },
);

Spinner.displayName = "Spinner";
