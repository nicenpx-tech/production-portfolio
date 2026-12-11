import { AlertCircle, Check, Info, Loader2, X } from "@repo/icons";
import { cva, type VariantProps } from "class-variance-authority";
import * as React from "react";
import { cn } from "../utils";

export const toastVariants = cva(
  "flex items-center gap-3 rounded-lg p-4 shadow-lg",
  {
    variants: {
      variant: {
        default:
          "border border-gray-200 bg-white text-gray-900 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-100",
        success: "bg-green-600 text-white",
        error: "bg-red-600 text-white",
        warning: "bg-yellow-500 text-gray-950",
        info: "bg-blue-600 text-white",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
);

export interface ToastProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof toastVariants> {
  title?: string;
  description?: string;
  action?: React.ReactNode;
  /** Auto-dismiss delay in milliseconds. Non-positive or non-finite values disable auto-dismiss. */
  duration?: number;
  onDismiss?: () => void;
  isLoading?: boolean;
}

const icons = {
  default: Info,
  success: Check,
  error: X,
  warning: AlertCircle,
  info: Info,
} as const;

/**
 * Toast - Transient notification surface with live-region semantics and
 * optional auto-dismiss timer.
 *
 * Uses `role="alert"` (`aria-live="assertive"`) for `error` variants and
 * `role="status"` (`aria-live="polite"`) otherwise; callers may override both.
 * Auto-dismiss pauses while `isLoading` is true and always cleans up on unmount.
 */
export const Toast = React.forwardRef<HTMLDivElement, ToastProps>(
  (
    {
      variant = "default",
      title,
      description,
      action,
      duration,
      onDismiss,
      isLoading = false,
      role,
      "aria-live": ariaLive,
      "aria-atomic": ariaAtomic,
      className,
      ...props
    },
    ref,
  ) => {
    React.useEffect(() => {
      if (
        isLoading ||
        !onDismiss ||
        typeof duration !== "number" ||
        !Number.isFinite(duration) ||
        duration <= 0
      ) {
        return;
      }

      const timer = setTimeout(onDismiss, duration);
      return () => clearTimeout(timer);
    }, [duration, onDismiss, isLoading]);

    const resolvedVariant = variant ?? "default";
    const isUrgent = resolvedVariant === "error" && !isLoading;
    const Icon = isLoading ? Loader2 : icons[resolvedVariant];

    return (
      <div
        ref={ref}
        role={role ?? (isUrgent ? "alert" : "status")}
        aria-live={ariaLive ?? (isUrgent ? "assertive" : "polite")}
        aria-atomic={ariaAtomic ?? true}
        aria-busy={isLoading || undefined}
        className={cn(toastVariants({ variant }), className)}
        {...props}
      >
        <Icon
          className={cn("h-5 w-5 shrink-0", isLoading && "animate-spin")}
        />
        <div className="flex-1">
          {title && <p className="font-medium">{title}</p>}
          {description && (
            <p className="text-sm opacity-90">{description}</p>
          )}
        </div>
        {action && <div className="shrink-0">{action}</div>}
        {onDismiss && (
          <button
            type="button"
            onClick={onDismiss}
            className="shrink-0 rounded p-0.5 opacity-70 transition-opacity hover:opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-current focus-visible:ring-offset-2"
            aria-label="Dismiss"
          >
            <X className="h-4 w-4" />
          </button>
        )}
      </div>
    );
  },
);

Toast.displayName = "Toast";
