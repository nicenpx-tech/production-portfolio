import type * as React from "react";

/**
 * Standard props accepted by every icon exported from @repo/icons.
 * Supports sizing, Tailwind className styling, accessible labels, and full
 * SVG attribute forwarding.
 */
export interface IconProps extends Omit<React.SVGProps<SVGSVGElement>, "ref"> {
  size?: number | string;
  strokeWidth?: number | string;
  absoluteStrokeWidth?: boolean;
}

/**
 * Component type for icons exported from @repo/icons.
 */
export type IconComponent = React.ForwardRefExoticComponent<
  IconProps & React.RefAttributes<SVGSVGElement>
>;
