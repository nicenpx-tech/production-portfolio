import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import * as React from "react";
import { useForm } from "react-hook-form";
import { describe, expect, it, vi } from "vitest";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "../components/forms/form";
import { Input } from "../components/forms/Input";

describe("Input", () => {
  it("renders a native input with default type=text and forwards native attributes", () => {
    render(
      <Input
        name="username"
        placeholder="Enter username"
        autoComplete="username"
        size={24}
        className="max-w-xs"
        aria-label="Username"
      />,
    );

    const input = screen.getByRole("textbox", { name: "Username" });
    expect(input.tagName).toBe("INPUT");
    expect(input).toHaveAttribute("type", "text");
    expect(input).toHaveAttribute("name", "username");
    expect(input).toHaveAttribute("placeholder", "Enter username");
    expect(input).toHaveAttribute("autocomplete", "username");
    expect(input).toHaveAttribute("size", "24");
    expect(input).toHaveClass("max-w-xs");
  });

  it("supports custom native input types", () => {
    const { rerender } = render(<Input type="email" aria-label="Email" />);
    expect(screen.getByLabelText("Email")).toHaveAttribute("type", "email");

    rerender(<Input type="password" aria-label="Password" />);
    expect(screen.getByLabelText("Password")).toHaveAttribute(
      "type",
      "password",
    );

    rerender(<Input type="number" aria-label="Age" />);
    expect(screen.getByRole("spinbutton", { name: "Age" })).toHaveAttribute(
      "type",
      "number",
    );
  });

  it("forwards refs and calls onChange on user input", async () => {
    const user = userEvent.setup();
    const ref = React.createRef<HTMLInputElement>();
    const handleChange = vi.fn();

    render(<Input ref={ref} aria-label="Title" onChange={handleChange} />);
    const input = screen.getByRole("textbox", { name: "Title" });

    expect(ref.current).toBe(input);

    await user.type(input, "Hello");
    expect(handleChange).toHaveBeenCalledTimes(5);
    expect(input).toHaveValue("Hello");
  });

  it("supports uncontrolled defaultValue and controlled value updates", async () => {
    const user = userEvent.setup();

    render(<Input defaultValue="Initial" aria-label="Uncontrolled" />);
    const uncontrolled = screen.getByRole("textbox", { name: "Uncontrolled" });
    expect(uncontrolled).toHaveValue("Initial");

    await user.type(uncontrolled, "!");
    expect(uncontrolled).toHaveValue("Initial!");

    function ControlledExample() {
      const [value, setValue] = React.useState("Start");
      return (
        <Input
          aria-label="Controlled"
          value={value}
          onChange={(event) => setValue(event.target.value)}
        />
      );
    }

    render(<ControlledExample />);
    const controlled = screen.getByRole("textbox", { name: "Controlled" });
    expect(controlled).toHaveValue("Start");

    await user.clear(controlled);
    await user.type(controlled, "Updated");
    expect(controlled).toHaveValue("Updated");
  });

  it("respects disabled and readOnly semantics", async () => {
    const user = userEvent.setup();

    render(
      <div>
        <Input disabled defaultValue="Locked" aria-label="Disabled field" />
        <Input readOnly defaultValue="Fixed" aria-label="Read-only field" />
      </div>,
    );

    const disabledInput = screen.getByRole("textbox", {
      name: "Disabled field",
    });
    expect(disabledInput).toBeDisabled();
    await user.type(disabledInput, "extra");
    expect(disabledInput).toHaveValue("Locked");

    const readOnlyInput = screen.getByRole("textbox", {
      name: "Read-only field",
    });
    expect(readOnlyInput).not.toBeDisabled();
    expect(readOnlyInput).toHaveAttribute("readonly");
    await user.click(readOnlyInput);
    expect(readOnlyInput).toHaveFocus();
    await user.type(readOnlyInput, "extra");
    expect(readOnlyInput).toHaveValue("Fixed");
  });

  it("exposes invalid state and aria-describedby attributes", () => {
    render(
      <div>
        <Input
          aria-label="Email"
          aria-invalid={true}
          aria-describedby="email-hint email-error"
        />
        <p id="email-hint">Work email</p>
        <p id="email-error">Invalid address</p>
      </div>,
    );

    const input = screen.getByRole("textbox", { name: "Email" });
    expect(input).toHaveAttribute("aria-invalid", "true");
    expect(input).toHaveAttribute(
      "aria-describedby",
      "email-hint email-error",
    );
    expect(input).toHaveClass("aria-invalid:border-red-500");
  });

  it("supports keyboard focus and includes focus-visible ring classes", async () => {
    const user = userEvent.setup();
    render(<Input aria-label="Search" />);

    const input = screen.getByRole("textbox", { name: "Search" });
    await user.tab();

    expect(input).toHaveFocus();
    expect(input).toHaveClass("focus-visible:ring-2");
    expect(input).toHaveClass("focus-visible:outline-none");
  });

  it("composes cleanly with FormControl and React Hook Form field props", async () => {
    const user = userEvent.setup();
    const onSubmit = vi.fn();

    function TestForm() {
      const form = useForm({
        defaultValues: { email: "" },
      });

      return (
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} noValidate>
            <FormField
              control={form.control}
              name="email"
              rules={{ required: "Email is required" }}
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Email address</FormLabel>
                  <FormControl>
                    <Input
                      type="email"
                      placeholder="you@example.com"
                      {...field}
                    />
                  </FormControl>
                  <FormDescription>We will never share it.</FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />
            <button type="submit">Submit</button>
          </form>
        </Form>
      );
    }

    render(<TestForm />);

    const input = screen.getByLabelText("Email address");
    expect(input).toHaveAttribute("aria-invalid", "false");
    expect(input).toHaveAccessibleDescription("We will never share it.");

    await user.click(screen.getByRole("button", { name: "Submit" }));
    expect(await screen.findByRole("alert")).toHaveTextContent(
      "Email is required",
    );
    expect(input).toHaveAttribute("aria-invalid", "true");
    expect(onSubmit).not.toHaveBeenCalled();

    await user.type(input, "ada@example.com");
    await user.click(screen.getByRole("button", { name: "Submit" }));
    expect(onSubmit).toHaveBeenCalledWith(
      { email: "ada@example.com" },
      expect.anything(),
    );
    expect(input).toHaveAttribute("aria-invalid", "false");
  });
});
