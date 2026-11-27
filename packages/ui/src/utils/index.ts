export type { VariantProps } from "class-variance-authority";
export { type ClassValue, cn } from "./cn";

/**
 * Generate a unique ID for accessibility.
 * Prefer React.useId() inside React components for SSR-safe hydration.
 */
let idCounter = 0;
export function generateId(prefix = "id"): string {
  return `${prefix}-${++idCounter}`;
}

/**
 * Format a number as currency.
 */
export function formatCurrency(
  value: number,
  currency = "USD",
  locale = "en-US",
): string {
  return new Intl.NumberFormat(locale, {
    style: "currency",
    currency,
  }).format(value);
}

/**
 * Format a date relative to now (supports both past and future dates).
 */
export function formatRelativeTime(date: Date, locale = "en-US"): string {
  const now = new Date();
  const diffInSeconds = Math.trunc((now.getTime() - date.getTime()) / 1000);
  const absDiff = Math.abs(diffInSeconds);

  const rtf = new Intl.RelativeTimeFormat(locale, { numeric: "auto" });

  if (absDiff < 60) {
    return rtf.format(-diffInSeconds, "second");
  }
  if (absDiff < 3600) {
    return rtf.format(-Math.trunc(diffInSeconds / 60), "minute");
  }
  if (absDiff < 86400) {
    return rtf.format(-Math.trunc(diffInSeconds / 3600), "hour");
  }
  if (absDiff < 2592000) {
    return rtf.format(-Math.trunc(diffInSeconds / 86400), "day");
  }
  if (absDiff < 31536000) {
    return rtf.format(-Math.trunc(diffInSeconds / 2592000), "month");
  }
  return rtf.format(-Math.trunc(diffInSeconds / 31536000), "year");
}

/**
 * Truncate text with ellipsis.
 */
export function truncate(text: string, maxLength = 50): string {
  if (maxLength <= 0) return "";
  if (text.length <= maxLength) return text;
  return `${text.slice(0, maxLength).trim()}...`;
}

/**
 * Get the initials from a display name.
 */
export function getInitials(name: string, maxLength = 2): string {
  if (maxLength <= 0) return "";

  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "";
  if (parts.length === 1) {
    return parts[0].slice(0, maxLength).toUpperCase();
  }
  return parts
    .slice(0, maxLength)
    .map((part) => part[0] ?? "")
    .join("")
    .toUpperCase();
}

/**
 * Debounce a function.
 */
export function debounce<T extends (...args: unknown[]) => unknown>(
  func: T,
  wait: number,
): (...args: Parameters<T>) => void {
  let timeout: ReturnType<typeof setTimeout> | null = null;

  return function executedFunction(...args: Parameters<T>) {
    const later = () => {
      timeout = null;
      func(...args);
    };

    if (timeout !== null) {
      clearTimeout(timeout);
    }
    timeout = setTimeout(later, wait);
  };
}

/**
 * Throttle a function.
 */
export function throttle<T extends (...args: unknown[]) => unknown>(
  func: T,
  limit: number,
): (...args: Parameters<T>) => void {
  let inThrottle = false;

  return function executedFunction(...args: Parameters<T>) {
    if (!inThrottle) {
      func(...args);
      inThrottle = true;
      setTimeout(() => {
        inThrottle = false;
      }, limit);
    }
  };
}

const MODIFIER_ORDER = ["ctrl", "meta", "alt", "shift"] as const;

function normalizeShortcut(shortcut: string): string {
  const tokens = shortcut
    .toLowerCase()
    .split("+")
    .map((token) => token.trim())
    .filter(Boolean);

  const modifiers = MODIFIER_ORDER.filter((mod) => tokens.includes(mod));
  const keys = tokens.filter(
    (token) => !(MODIFIER_ORDER as readonly string[]).includes(token),
  );

  return [...modifiers, ...keys].join("+");
}

/**
 * Check if a key press matches any of the given keyboard shortcuts.
 */
export function isKeyboardShortcut(
  event: KeyboardEvent,
  shortcuts: string[],
): boolean {
  const key = event.key.toLowerCase();
  const modifiers: string[] = [];

  if (event.ctrlKey) modifiers.push("ctrl");
  if (event.metaKey) modifiers.push("meta");
  if (event.altKey) modifiers.push("alt");
  if (event.shiftKey) modifiers.push("shift");

  const pressedShortcut = [...modifiers, key].join("+");

  return shortcuts.some(
    (shortcut) => pressedShortcut === normalizeShortcut(shortcut),
  );
}

const FOCUSABLE_SELECTOR =
  'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"]):not([disabled])';

/**
 * Focus trap for modals and dialogs.
 */
export function createFocusTrap(container: HTMLElement): () => void {
  function handleKeyDown(event: KeyboardEvent) {
    if (event.key !== "Tab") return;

    const focusableElements =
      container.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR);
    if (focusableElements.length === 0) return;

    const firstElement = focusableElements[0];
    const lastElement = focusableElements[focusableElements.length - 1];

    if (event.shiftKey) {
      if (document.activeElement === firstElement) {
        event.preventDefault();
        lastElement.focus();
      }
    } else if (document.activeElement === lastElement) {
      event.preventDefault();
      firstElement.focus();
    }
  }

  container.addEventListener("keydown", handleKeyDown);

  return () => {
    container.removeEventListener("keydown", handleKeyDown);
  };
}

/**
 * Check if an element is fully within the current viewport.
 */
export function isInViewport(element: HTMLElement): boolean {
  if (typeof window === "undefined" || typeof document === "undefined") {
    return false;
  }

  const rect = element.getBoundingClientRect();

  return (
    rect.top >= 0 &&
    rect.left >= 0 &&
    rect.bottom <=
      (window.innerHeight || document.documentElement.clientHeight) &&
    rect.right <= (window.innerWidth || document.documentElement.clientWidth)
  );
}

/**
 * Copy text to clipboard.
 */
export async function copyToClipboard(text: string): Promise<boolean> {
  if (typeof navigator !== "undefined" && navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // Fall through to legacy execCommand fallback in browser environments.
    }
  }

  if (typeof document === "undefined") {
    return false;
  }

  try {
    const textarea = document.createElement("textarea");
    textarea.value = text;
    textarea.style.position = "fixed";
    textarea.style.opacity = "0";
    document.body.appendChild(textarea);
    textarea.select();
    const success = document.execCommand("copy");
    document.body.removeChild(textarea);
    return success;
  } catch {
    return false;
  }
}
