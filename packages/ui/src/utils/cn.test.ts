import { describe, expect, it } from "vitest";
import { type ClassValue, cn } from "./cn";

describe("cn", () => {
  it("concatenates plain class strings", () => {
    expect(cn("flex", "items-center", "gap-2")).toBe("flex items-center gap-2");
  });

  it("ignores falsy values", () => {
    expect(cn("base", false && "hidden", null, undefined, "", 0, "end")).toBe(
      "base end",
    );
  });

  it("supports conditional object and nested array inputs", () => {
    const conditional: ClassValue = {
      "font-medium": true,
      "opacity-50": false,
    };
    expect(cn(["px-4", ["py-2", conditional]], "rounded-md")).toBe(
      "px-4 py-2 font-medium rounded-md",
    );
  });

  it("resolves conflicting Tailwind utility classes with last-wins semantics", () => {
    expect(cn("px-2 py-1", "px-4")).toBe("py-1 px-4");
    expect(cn("text-sm text-gray-500", "text-base text-red-600")).toBe(
      "text-base text-red-600",
    );
    expect(cn("bg-white dark:bg-gray-900", "bg-indigo-600")).toBe(
      "dark:bg-gray-900 bg-indigo-600",
    );
  });

  it("preserves non-conflicting responsive and state variants", () => {
    expect(
      cn(
        "px-2 md:px-4 hover:bg-gray-100",
        "px-3 aria-invalid:border-red-500",
      ),
    ).toBe("md:px-4 hover:bg-gray-100 px-3 aria-invalid:border-red-500");
  });

  it("returns an empty string when called with no valid classes", () => {
    expect(cn()).toBe("");
    expect(cn(undefined, null, false, "")).toBe("");
  });
});
