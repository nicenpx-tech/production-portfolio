import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import * as React from "react";
import { afterEach, describe, expect, it, vi } from "vitest";
import {
  Alert,
  alertVariants,
  Spinner,
  spinnerVariants,
  Toast,
  toastVariants,
} from "../feedback";

describe("Feedback components", () => {
  afterEach(() => {
    vi.useRealTimers();
  });

  describe("Alert", () => {
    it("renders all variants, forwards ref and native props, and hides decorative icons", () => {
      const ref = React.createRef<HTMLDivElement>();
      const cases = [
        ["info", "bg-blue-50"],
        ["success", "bg-green-50"],
        ["warning", "bg-yellow-50"],
        ["error", "bg-red-50"],
      ] as const;

      for (const [variant, expectedClass] of cases) {
        const { container, unmount } = render(
          <Alert
            ref={ref}
            variant={variant}
            title={`Title ${variant}`}
            className="custom-alert"
            data-testid={`alert-${variant}`}
          >
            Body text
          </Alert>,
        );

        const alert = screen.getByRole("alert");
        expect(ref.current).toBe(alert);
        expect(alert).toHaveClass(expectedClass, "custom-alert");
        expect(alert).toHaveTextContent(`Title ${variant}`);
        expect(alert).toHaveTextContent("Body text");

        const icon = container.querySelector("svg");
        expect(icon).not.toBeNull();
        expect(icon).toHaveAttribute("aria-hidden", "true");
        unmount();
      }
    });

    it("supports dismiss callback, keyboard activation, and never submits enclosing forms", async () => {
      const user = userEvent.setup();
      const onDismiss = vi.fn();
      const onSubmit = vi.fn((event: React.FormEvent) =>
        event.preventDefault(),
      );

      render(
        <form onSubmit={onSubmit}>
          <Alert title="Notice" dismissible onDismiss={onDismiss}>
            Details
          </Alert>
        </form>,
      );

      const dismissButton = screen.getByRole("button", { name: "Dismiss" });
      expect(dismissButton).toHaveAttribute("type", "button");

      await user.click(dismissButton);
      expect(onDismiss).toHaveBeenCalledTimes(1);
      expect(onSubmit).not.toHaveBeenCalled();

      dismissButton.focus();
      await user.keyboard("{Enter}");
      expect(onDismiss).toHaveBeenCalledTimes(2);
      expect(onSubmit).not.toHaveBeenCalled();
    });

    it("allows overriding role and exports alertVariants", () => {
      render(<Alert role="status">Non-urgent update</Alert>);
      expect(screen.getByRole("status")).toHaveTextContent("Non-urgent update");
      expect(alertVariants({ variant: "error" })).toContain("bg-red-50");
    });
  });

  describe("Toast", () => {
    it("uses polite status live-region by default and assertive alert for error variant", () => {
      const { rerender } = render(
        <Toast title="Saved" description="Profile updated" />,
      );

      const statusToast = screen.getByRole("status");
      expect(statusToast).toHaveAttribute("aria-live", "polite");
      expect(statusToast).toHaveAttribute("aria-atomic", "true");
      expect(statusToast).toHaveTextContent("Saved");
      expect(statusToast).toHaveTextContent("Profile updated");

      rerender(<Toast variant="error" title="Failed" description="Try again" />);
      const errorToast = screen.getByRole("alert");
      expect(errorToast).toHaveAttribute("aria-live", "assertive");
      expect(errorToast).toHaveClass("bg-red-600");
    });

    it("renders action content, forwards ref, and uses type=button on dismiss", async () => {
      const user = userEvent.setup();
      const ref = React.createRef<HTMLDivElement>();
      const onDismiss = vi.fn();
      const onAction = vi.fn();
      const onSubmit = vi.fn((event: React.FormEvent) =>
        event.preventDefault(),
      );

      render(
        <form onSubmit={onSubmit}>
          <Toast
            ref={ref}
            variant="success"
            title="Archived"
            className="custom-toast"
            action={
              <button type="button" onClick={onAction}>
                Undo
              </button>
            }
            onDismiss={onDismiss}
          />
        </form>,
      );

      const toast = screen.getByRole("status");
      expect(ref.current).toBe(toast);
      expect(toast).toHaveClass("bg-green-600", "custom-toast");

      await user.click(screen.getByRole("button", { name: "Undo" }));
      expect(onAction).toHaveBeenCalledTimes(1);

      const dismissButton = screen.getByRole("button", { name: "Dismiss" });
      expect(dismissButton).toHaveAttribute("type", "button");
      await user.click(dismissButton);
      expect(onDismiss).toHaveBeenCalledTimes(1);
      expect(onSubmit).not.toHaveBeenCalled();
    });

    it("auto-dismisses after a valid duration and cleans up on unmount or prop change", () => {
      vi.useFakeTimers();
      const onDismiss = vi.fn();

      const { rerender, unmount } = render(
        <Toast title="Temp" duration={3000} onDismiss={onDismiss} />,
      );

      vi.advanceTimersByTime(2999);
      expect(onDismiss).not.toHaveBeenCalled();

      // Changing duration resets the timer
      rerender(<Toast title="Temp" duration={1000} onDismiss={onDismiss} />);
      vi.advanceTimersByTime(999);
      expect(onDismiss).not.toHaveBeenCalled();

      vi.advanceTimersByTime(1);
      expect(onDismiss).toHaveBeenCalledTimes(1);

      // Unmounting cancels any pending timer
      const onDismissSecond = vi.fn();
      rerender(
        <Toast title="Temp" duration={2000} onDismiss={onDismissSecond} />,
      );
      unmount();
      vi.advanceTimersByTime(5000);
      expect(onDismissSecond).not.toHaveBeenCalled();
    });

    it("does not auto-dismiss for non-positive, non-finite durations or while isLoading", () => {
      vi.useFakeTimers();
      const onDismiss = vi.fn();

      const { rerender } = render(
        <Toast title="Zero" duration={0} onDismiss={onDismiss} />,
      );
      vi.advanceTimersByTime(10000);
      expect(onDismiss).not.toHaveBeenCalled();

      rerender(<Toast title="Negative" duration={-500} onDismiss={onDismiss} />);
      vi.advanceTimersByTime(10000);
      expect(onDismiss).not.toHaveBeenCalled();

      rerender(
        <Toast
          title="Infinite"
          duration={Number.POSITIVE_INFINITY}
          onDismiss={onDismiss}
        />,
      );
      vi.advanceTimersByTime(10000);
      expect(onDismiss).not.toHaveBeenCalled();

      rerender(
        <Toast
          title="Syncing"
          isLoading
          duration={1000}
          onDismiss={onDismiss}
        />,
      );
      const loadingToast = screen.getByRole("status");
      expect(loadingToast).toHaveAttribute("aria-busy", "true");
      expect(loadingToast.querySelector("svg")).toHaveClass("animate-spin");

      vi.advanceTimersByTime(5000);
      expect(onDismiss).not.toHaveBeenCalled();

      expect(toastVariants({ variant: "info" })).toContain("bg-blue-600");
    });
  });

  describe("Spinner", () => {
    it("announces fallback Loading text when no label or aria-label is provided", () => {
      const ref = React.createRef<HTMLDivElement>();
      const { container } = render(
        <Spinner ref={ref} size="lg" color="primary" className="custom-spin" />,
      );

      const status = screen.getByRole("status");
      expect(ref.current).toBe(status);
      expect(status).toHaveClass("custom-spin");
      expect(status).toHaveTextContent("Loading");

      const ring = container.querySelector('[aria-hidden="true"]');
      expect(ring).toHaveClass("h-8", "w-8", "animate-spin", "text-indigo-600");
    });

    it("renders visible label once without duplicating aria-label", () => {
      render(<Spinner label="Loading projects..." />);

      const status = screen.getByRole("status");
      expect(status).toHaveTextContent("Loading projects...");
      expect(status).not.toHaveAttribute("aria-label");
      expect(screen.getAllByText("Loading projects...")).toHaveLength(1);
    });

    it("respects explicit aria-label without adding duplicate sr-only Loading text", () => {
      render(<Spinner aria-label="Fetching profile" />);

      const status = screen.getByRole("status", { name: "Fetching profile" });
      expect(status).toHaveTextContent("");
      expect(spinnerVariants({ size: "xl" })).toContain("h-12");
    });
  });
});
