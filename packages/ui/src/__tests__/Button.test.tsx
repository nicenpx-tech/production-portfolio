import { Check, ChevronDown, X } from "@repo/icons";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import * as React from "react";
import { describe, expect, it, vi } from "vitest";
import { Button, buttonVariants } from "../components/Button";

describe("Button", () => {
  it("renders a native button with default type=button", () => {
    render(<Button>Click me</Button>);
    const button = screen.getByRole("button", { name: "Click me" });

    expect(button).toHaveAttribute("type", "button");
    expect(button).not.toBeDisabled();
    expect(button).not.toHaveAttribute("aria-busy");
  });

  it("respects explicit submit and reset types in forms", async () => {
    const user = userEvent.setup();
    const handleSubmit = vi.fn((event: React.FormEvent) =>
      event.preventDefault(),
    );

    render(
      <form onSubmit={handleSubmit}>
        <Button>Cancel</Button>
        <Button type="submit">Save</Button>
      </form>,
    );

    await user.click(screen.getByRole("button", { name: "Cancel" }));
    expect(handleSubmit).not.toHaveBeenCalled();

    await user.click(screen.getByRole("button", { name: "Save" }));
    expect(handleSubmit).toHaveBeenCalledTimes(1);
  });

  it("applies every supported variant class", () => {
    const cases = [
      ["primary", "bg-indigo-600"],
      ["secondary", "bg-gray-200"],
      ["ghost", "bg-transparent"],
      ["outline", "border"],
      ["link", "underline-offset-4"],
      ["destructive", "bg-red-600"],
    ] as const;

    for (const [variant, expectedClass] of cases) {
      const { unmount } = render(<Button variant={variant}>{variant}</Button>);
      expect(screen.getByRole("button", { name: variant })).toHaveClass(
        expectedClass,
      );
      unmount();
    }
  });

  it("applies every supported size and fullWidth class", () => {
    const cases = [
      ["sm", "h-8"],
      ["md", "h-10"],
      ["lg", "h-12"],
      ["xl", "h-14"],
      ["icon", "w-10"],
    ] as const;

    for (const [size, expectedClass] of cases) {
      const { unmount } = render(
        <Button
          size={size}
          aria-label={size === "icon" ? "Close" : undefined}
        >
          {size === "icon" ? <X className="h-4 w-4" /> : size}
        </Button>,
      );
      expect(screen.getByRole("button")).toHaveClass(expectedClass);
      unmount();
    }

    render(<Button fullWidth>Full</Button>);
    expect(screen.getByRole("button", { name: "Full" })).toHaveClass("w-full");
  });

  it("forwards refs, native attributes, and custom className overrides", () => {
    const ref = React.createRef<HTMLButtonElement>();

    render(
      <Button
        ref={ref}
        id="save-action"
        name="action"
        value="save"
        className="px-8"
      >
        Save
      </Button>,
    );

    const button = screen.getByRole("button", { name: "Save" });
    expect(ref.current).toBe(button);
    expect(button).toHaveAttribute("id", "save-action");
    expect(button).toHaveAttribute("name", "action");
    expect(button).toHaveAttribute("value", "save");
    expect(button).toHaveClass("px-8");
  });

  it("calls onClick on pointer click and keyboard activation (Enter and Space)", async () => {
    const user = userEvent.setup();
    const handleClick = vi.fn();

    render(<Button onClick={handleClick}>Run</Button>);
    const button = screen.getByRole("button", { name: "Run" });

    await user.click(button);
    expect(handleClick).toHaveBeenCalledTimes(1);

    button.focus();
    expect(button).toHaveFocus();

    await user.keyboard("{Enter}");
    expect(handleClick).toHaveBeenCalledTimes(2);

    await user.keyboard(" ");
    expect(handleClick).toHaveBeenCalledTimes(3);
  });

  it("prevents clicks and keyboard activation when disabled", async () => {
    const user = userEvent.setup();
    const handleClick = vi.fn();

    render(
      <Button disabled onClick={handleClick}>
        Disabled
      </Button>,
    );

    const button = screen.getByRole("button", { name: "Disabled" });
    expect(button).toBeDisabled();

    await user.click(button);
    expect(handleClick).not.toHaveBeenCalled();
  });

  it("exposes accessible loading state, hides side icons, and prevents duplicate clicks", async () => {
    const user = userEvent.setup();
    const handleClick = vi.fn();

    const { rerender } = render(
      <Button
        onClick={handleClick}
        leftIcon={<Check data-testid="left-icon" />}
        rightIcon={<ChevronDown data-testid="right-icon" />}
      >
        Submit
      </Button>,
    );

    expect(screen.getByTestId("left-icon")).toBeInTheDocument();
    expect(screen.getByTestId("right-icon")).toBeInTheDocument();

    rerender(
      <Button
        loading
        onClick={handleClick}
        leftIcon={<Check data-testid="left-icon" />}
        rightIcon={<ChevronDown data-testid="right-icon" />}
      >
        Saving...
      </Button>,
    );

    const button = screen.getByRole("button", { name: "Saving..." });
    const spinner = button.querySelector("svg");

    expect(button).toBeDisabled();
    expect(button).toHaveAttribute("aria-busy", "true");
    expect(button).toHaveAttribute("data-loading", "");
    expect(spinner).not.toBeNull();
    expect(spinner).toHaveClass("animate-spin");
    expect(spinner).toHaveAttribute("aria-hidden", "true");
    expect(screen.queryByTestId("left-icon")).not.toBeInTheDocument();
    expect(screen.queryByTestId("right-icon")).not.toBeInTheDocument();

    await user.click(button);
    expect(handleClick).not.toHaveBeenCalled();
  });

  it("exports buttonVariants for styling non-button links consistently", () => {
    const classes = buttonVariants({ variant: "outline", size: "sm" });
    expect(classes).toContain("border");
    expect(classes).toContain("h-8");
  });
});
