import {
  type ClassValue,
  cn,
  copyToClipboard,
  createFocusTrap,
  getInitials,
  isInViewport,
} from "@repo/ui/utils";
import { afterEach, describe, expect, it, vi } from "vitest";

describe("@repo/ui/utils workspace export integration", () => {
  afterEach(() => {
    document.body.innerHTML = "";
    vi.restoreAllMocks();
  });

  it("resolves cn and ClassValue from @repo/ui/utils", () => {
    const conditional: ClassValue = { "bg-red-500": false, "p-4": true };
    expect(cn("p-2 text-sm", conditional, "text-base")).toBe("p-4 text-base");
  });

  it("resolves getInitials from @repo/ui/utils", () => {
    expect(getInitials("  Jane   Doe ")).toBe("JD");
  });

  it("traps focus across enabled elements and ignores disabled controls", () => {
    const container = document.createElement("div");
    const first = document.createElement("button");
    const disabled = document.createElement("button");
    disabled.disabled = true;
    const last = document.createElement("input");

    container.append(first, disabled, last);
    document.body.appendChild(container);

    const cleanup = createFocusTrap(container);

    last.focus();
    const tabForward = new KeyboardEvent("keydown", {
      key: "Tab",
      bubbles: true,
      cancelable: true,
    });
    container.dispatchEvent(tabForward);
    expect(document.activeElement).toBe(first);

    const tabBackward = new KeyboardEvent("keydown", {
      key: "Tab",
      shiftKey: true,
      bubbles: true,
      cancelable: true,
    });
    container.dispatchEvent(tabBackward);
    expect(document.activeElement).toBe(last);

    cleanup();
  });

  it("does not throw when createFocusTrap runs on a container with no focusable elements", () => {
    const container = document.createElement("div");
    container.textContent = "Static content";
    document.body.appendChild(container);

    const cleanup = createFocusTrap(container);
    expect(() => {
      container.dispatchEvent(
        new KeyboardEvent("keydown", { key: "Tab", bubbles: true }),
      );
    }).not.toThrow();

    cleanup();
  });

  it("checks element bounds with isInViewport", () => {
    const el = document.createElement("div");
    vi.spyOn(el, "getBoundingClientRect").mockReturnValue({
      top: 10,
      left: 10,
      bottom: 100,
      right: 100,
      width: 90,
      height: 90,
      x: 10,
      y: 10,
      toJSON: () => ({}),
    });

    expect(isInViewport(el)).toBe(true);
  });

  it("copies text via navigator.clipboard when available", async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, "clipboard", {
      value: { writeText },
      configurable: true,
    });

    await expect(copyToClipboard("hello")).resolves.toBe(true);
    expect(writeText).toHaveBeenCalledWith("hello");
  });
});
