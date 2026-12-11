import type { LucideIcon } from "lucide-react";
import * as React from "react";
import type { IconComponent, IconProps } from "./types";

/**
 * Wraps a Lucide icon component with consistent ref forwarding and WCAG
 * accessibility defaults:
 * - Decorative icons (no aria-label / aria-labelledby) default to
 *   aria-hidden="true" and focusable="false".
 * - Labeled icons default to role="img" and remain exposed to assistive tech.
 * - Explicit caller attributes always take precedence.
 */
export function createIcon(
  displayName: string,
  LucideComponent: LucideIcon,
): IconComponent {
  const Icon = React.forwardRef<SVGSVGElement, IconProps>(
    (
      {
        size,
        className,
        role,
        focusable,
        "aria-hidden": ariaHidden,
        "aria-label": ariaLabel,
        "aria-labelledby": ariaLabelledBy,
        ...props
      },
      ref,
    ) => {
      const hasAccessibleLabel = Boolean(ariaLabel || ariaLabelledBy);

      return (
        <LucideComponent
          ref={ref}
          size={size}
          className={className}
          role={role ?? (hasAccessibleLabel ? "img" : undefined)}
          focusable={focusable ?? false}
          aria-hidden={ariaHidden ?? (hasAccessibleLabel ? undefined : true)}
          aria-label={ariaLabel}
          aria-labelledby={ariaLabelledBy}
          {...props}
        />
      );
    },
  );

  Icon.displayName = displayName;
  return Icon;
}
