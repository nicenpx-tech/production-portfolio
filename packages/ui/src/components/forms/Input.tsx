import * as React from "react";
import { cn } from "../../utils";

export type InputProps = React.InputHTMLAttributes<HTMLInputElement>;

/**
 * Input - Bare text input primitive
 *
 * Preserves the full native `<input>` contract (including numeric `size`,
 * `ref` forwarding, and React Hook Form field prop spreading). Composes with
 * `FormLabel`/`FormControl`, which inject `id` and ARIA attributes; invalid
 * styling reacts to `aria-invalid`.
 */
export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, type = "text", ...props }, ref) => {
    return (
      <input
        ref={ref}
        type={type}
        className={cn(
          "flex h-10 w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-gray-900 placeholder:text-gray-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2 read-only:bg-gray-50 read-only:text-gray-600 disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-red-500 aria-invalid:focus-visible:ring-red-500 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100 dark:file:text-gray-100 dark:placeholder:text-gray-500 dark:focus-visible:ring-offset-gray-900 dark:read-only:bg-gray-800/60 dark:read-only:text-gray-300 dark:aria-invalid:border-red-400",
          className,
        )}
        {...props}
      />
    );
  },
);

Input.displayName = "Input";
