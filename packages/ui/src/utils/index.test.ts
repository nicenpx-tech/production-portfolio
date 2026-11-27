import { cva } from "class-variance-authority";
import { afterEach, describe, expect, it, vi } from "vitest";
import {
  type ClassValue,
  type VariantProps,
  cn,
  copyToClipboard,
  debounce,
  formatCurrency,
  formatRelativeTime,
  generateId,
  getInitials,
  isKeyboardShortcut,
  throttle,
  truncate,
} from "./index";

describe("packages/ui utils barrel", () => {
  afterEach(() => {
    vi.useRealTimers();
  });

  it("re-exports cn and ClassValue", () => {
    const extra: ClassValue = ["px-4", { "font-bold": true }];
    expect(cn("px-2", extra)).toBe("px-4 font-bold");
  });

  it("re-exports VariantProps compatible with class-variance-authority", () => {
    const sampleVariants = cva("base", {
      variants: {
        tone: {
          neutral: "text-gray-900",
          danger: "text-red-600",
        },
      },
      defaultVariants: {
        tone: "neutral",
      },
    });

    type SampleProps = VariantProps<typeof sampleVariants>;
    const props: SampleProps = { tone: "danger" };

    expect(cn(sampleVariants(props), "font-medium")).toBe(
      "base text-red-600 font-medium",
    );
  });

  it("generates monotonically increasing IDs with custom prefix", () => {
    const first = generateId("field");
    const second = generateId("field");
    expect(first).toMatch(/^field-\d+$/);
    expect(second).toMatch(/^field-\d+$/);
    expect(first).not.toBe(second);
  });

  describe("getInitials", () => {
    it("extracts initials from multi-word names and collapses extra whitespace", () => {
      expect(getInitials("Ada Lovelace")).toBe("AL");
      expect(getInitials("  Ada   Lovelace  ")).toBe("AL");
      expect(getInitials("Grace\tMurray\nHopper", 3)).toBe("GMH");
    });

    it("handles single-word names, empty strings, and non-positive maxLength", () => {
      expect(getInitials("Alice")).toBe("AL");
      expect(getInitials("A")).toBe("A");
      expect(getInitials("")).toBe("");
      expect(getInitials("   ")).toBe("");
      expect(getInitials("Ada Lovelace", 0)).toBe("");
      expect(getInitials("Ada Lovelace", -1)).toBe("");
    });
  });

  describe("truncate", () => {
    it("truncates strings exceeding maxLength and preserves shorter strings", () => {
      expect(truncate("Hello world", 5)).toBe("Hello...");
      expect(truncate("Hello", 5)).toBe("Hello");
      expect(truncate("Hello", 10)).toBe("Hello");
    });

    it("returns an empty string for non-positive maxLength", () => {
      expect(truncate("Hello", 0)).toBe("");
      expect(truncate("Hello", -3)).toBe("");
    });
  });

  describe("formatCurrency", () => {
    it("formats numeric amounts with locale and currency", () => {
      expect(formatCurrency(1234.5, "USD", "en-US")).toBe("$1,234.50");
    });
  });

  describe("formatRelativeTime", () => {
    it("formats both past and future dates in the appropriate unit", () => {
      vi.useFakeTimers();
      vi.setSystemTime(new Date("2026-01-10T12:00:00Z"));

      expect(formatRelativeTime(new Date("2026-01-10T11:55:00Z"), "en-US")).toBe(
        "5 minutes ago",
      );
      expect(formatRelativeTime(new Date("2026-01-13T12:00:00Z"), "en-US")).toBe(
        "in 3 days",
      );
    });
  });

  describe("debounce and throttle", () => {
    it("debounces rapid calls and invokes with the latest arguments", () => {
      vi.useFakeTimers();
      const fn = vi.fn();
      const debounced = debounce(fn, 100);

      debounced("a");
      debounced("b");
      vi.advanceTimersByTime(99);
      expect(fn).not.toHaveBeenCalled();

      vi.advanceTimersByTime(1);
      expect(fn).toHaveBeenCalledTimes(1);
      expect(fn).toHaveBeenCalledWith("b");
    });

    it("throttles calls within the limit window", () => {
      vi.useFakeTimers();
      const fn = vi.fn();
      const throttled = throttle(fn, 100);

      throttled("first");
      throttled("ignored");
      expect(fn).toHaveBeenCalledTimes(1);
      expect(fn).toHaveBeenCalledWith("first");

      vi.advanceTimersByTime(100);
      throttled("second");
      expect(fn).toHaveBeenCalledTimes(2);
      expect(fn).toHaveBeenCalledWith("second");
    });
  });

  describe("isKeyboardShortcut", () => {
    it("matches shortcuts regardless of modifier order or spacing", () => {
      const event = {
        key: "K",
        ctrlKey: true,
        metaKey: false,
        altKey: false,
        shiftKey: true,
      } as KeyboardEvent;

      expect(isKeyboardShortcut(event, ["ctrl+shift+k"])).toBe(true);
      expect(isKeyboardShortcut(event, ["shift + ctrl + k"])).toBe(true);
      expect(isKeyboardShortcut(event, ["meta+k"])).toBe(false);
    });
  });

  describe("SSR safety", () => {
    it("returns false from copyToClipboard when clipboard and document are unavailable", async () => {
      if (typeof document === "undefined") {
        await expect(copyToClipboard("hello")).resolves.toBe(false);
      }
    });
  });
});
