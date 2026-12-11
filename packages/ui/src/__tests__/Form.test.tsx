import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useForm } from "react-hook-form";
import { describe, expect, it, vi } from "vitest";
import {
  Checkbox,
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
  FormRootError,
  Input,
  Label,
  RadioGroup,
  RadioGroupItem,
  Select,
  Switch,
  Textarea,
  useFormField,
} from "../components/forms";

describe("Form composition primitives", () => {
  it("links label, description, error, and preserves caller aria-describedby", async () => {
    const user = userEvent.setup();

    function TestForm() {
      const form = useForm({
        defaultValues: { username: "" },
      });

      return (
        <Form {...form}>
          <form onSubmit={form.handleSubmit(() => {})} noValidate>
            <p id="external-note">External policy note</p>
            <FormField
              control={form.control}
              name="username"
              rules={{ required: "Username is required" }}
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Username</FormLabel>
                  <FormControl>
                    <Input aria-describedby="external-note" {...field} />
                  </FormControl>
                  <FormDescription>Choose a public handle.</FormDescription>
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

    const input = screen.getByLabelText("Username");
    const description = screen.getByText("Choose a public handle.");

    expect(input).toHaveAttribute("aria-invalid", "false");
    expect(input.getAttribute("aria-describedby")).toBe(
      `external-note ${description.id}`,
    );

    await user.click(screen.getByRole("button", { name: "Submit" }));

    const alert = await screen.findByRole("alert");
    expect(alert).toHaveTextContent("Username is required");
    expect(input).toHaveAttribute("aria-invalid", "true");
    expect(input.getAttribute("aria-describedby")).toBe(
      `external-note ${description.id} ${alert.id}`,
    );
  });

  it("handles FormMessage custom children, field error precedence, and whitespace-only errors", async () => {
    const user = userEvent.setup();

    function TestForm() {
      const form = useForm({ defaultValues: { code: "" } });

      return (
        <Form {...form}>
          <form>
            <FormField
              control={form.control}
              name="code"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Invite code</FormLabel>
                  <FormControl>
                    <Input {...field} />
                  </FormControl>
                  <FormMessage>Fallback notice</FormMessage>
                </FormItem>
              )}
            />
            <button
              type="button"
              onClick={() => form.setError("code", { message: "   " })}
            >
              Set blank error
            </button>
            <button
              type="button"
              onClick={() => form.setError("code", { message: "Invalid code" })}
            >
              Set real error
            </button>
          </form>
        </Form>
      );
    }

    render(<TestForm />);

    // Custom children render when there is no field error
    expect(screen.getByRole("alert")).toHaveTextContent("Fallback notice");

    // Whitespace-only error does not produce an empty alert; falls back to children
    await user.click(screen.getByRole("button", { name: "Set blank error" }));
    expect(screen.getByRole("alert")).toHaveTextContent("Fallback notice");

    // Real field error takes precedence over custom children
    await user.click(screen.getByRole("button", { name: "Set real error" }));
    expect(screen.getByRole("alert")).toHaveTextContent("Invalid code");
  });

  it("renders nothing from FormMessage when error has an empty or whitespace message and no children", async () => {
    const user = userEvent.setup();

    function TestForm() {
      const form = useForm({ defaultValues: { bio: "" } });

      return (
        <Form {...form}>
          <form>
            <FormField
              control={form.control}
              name="bio"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Bio</FormLabel>
                  <FormControl>
                    <Textarea {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <button
              type="button"
              onClick={() => form.setError("bio", { message: "   " })}
            >
              Blank error
            </button>
          </form>
        </Form>
      );
    }

    render(<TestForm />);
    expect(screen.queryByRole("alert")).not.toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "Blank error" }));
    expect(screen.queryByRole("alert")).not.toBeInTheDocument();
  });

  it("renders FormRootError only for non-empty root errors or custom children", async () => {
    const user = userEvent.setup();

    function TestForm() {
      const form = useForm({ defaultValues: { name: "" } });

      return (
        <Form {...form}>
          <form>
            <FormRootError />
            <button
              type="button"
              onClick={() => form.setError("root", { message: "   " })}
            >
              Blank root
            </button>
            <button
              type="button"
              onClick={() =>
                form.setError("root", { message: "Server rejected request" })
              }
            >
              Server error
            </button>
          </form>
        </Form>
      );
    }

    render(<TestForm />);
    expect(screen.queryByRole("alert")).not.toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "Blank root" }));
    expect(screen.queryByRole("alert")).not.toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "Server error" }));
    expect(screen.getByRole("alert")).toHaveTextContent(
      "Server rejected request",
    );
  });

  it("supports transformed form value types (TFieldValues != TTransformedValues) in FormField", async () => {
    const user = userEvent.setup();
    const onValid = vi.fn();

    interface FormInputValues {
      year: string;
    }
    interface FormOutputValues {
      year: number;
    }

    function TransformedForm() {
      const form = useForm<FormInputValues, unknown, FormOutputValues>({
        defaultValues: { year: "2026" },
        resolver: async (values) => ({
          values: { year: Number(values.year) },
          errors: {},
        }),
      });

      return (
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onValid)}>
            <FormField
              control={form.control}
              name="year"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Year</FormLabel>
                  <FormControl>
                    <Input {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <button type="submit">Save</button>
          </form>
        </Form>
      );
    }

    render(<TransformedForm />);
    await user.click(screen.getByRole("button", { name: "Save" }));

    expect(onValid).toHaveBeenCalledWith({ year: 2026 }, expect.anything());
  });

  it("isolates field state so editing or invalidating one field does not affect another", async () => {
    const user = userEvent.setup();
    const otherFieldLabelRenders = vi.fn();

    function TrackedOtherLabel() {
      otherFieldLabelRenders();
      return <FormLabel>Second field</FormLabel>;
    }

    function IsolatedFieldsForm() {
      const form = useForm({
        defaultValues: { first: "", second: "" },
        mode: "onChange",
      });

      return (
        <Form {...form}>
          <form>
            <FormField
              control={form.control}
              name="first"
              rules={{ minLength: { value: 3, message: "Too short" } }}
              render={({ field }) => (
                <FormItem>
                  <FormLabel>First field</FormLabel>
                  <FormControl>
                    <Input {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="second"
              render={({ field }) => (
                <FormItem>
                  <TrackedOtherLabel />
                  <FormControl>
                    <Input {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </form>
        </Form>
      );
    }

    render(<IsolatedFieldsForm />);
    const initialRenders = otherFieldLabelRenders.mock.calls.length;

    const firstInput = screen.getByLabelText("First field");
    const secondInput = screen.getByLabelText("Second field");

    await user.type(firstInput, "ab");

    expect(await screen.findByRole("alert")).toHaveTextContent("Too short");
    expect(firstInput).toHaveAttribute("aria-invalid", "true");
    expect(secondInput).toHaveAttribute("aria-invalid", "false");
    expect(otherFieldLabelRenders.mock.calls.length).toBe(initialRenders);
  });

  it("integrates standard and controlled primitives with keyboard and blur composition", async () => {
    const user = userEvent.setup();
    const itemBlur = vi.fn();
    const onSubmit = vi.fn();

    function ControlsForm() {
      const form = useForm({
        defaultValues: {
          country: "",
          notes: "",
          terms: false,
          notifications: false,
          plan: "starter",
        },
      });

      return (
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)}>
            <FormField
              control={form.control}
              name="country"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Country</FormLabel>
                  <FormControl>
                    <Select {...field}>
                      <option value="">Select</option>
                      <option value="th">Thailand</option>
                    </Select>
                  </FormControl>
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="notes"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Notes</FormLabel>
                  <FormControl>
                    <Textarea {...field} />
                  </FormControl>
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="terms"
              render={({ field }) => (
                <FormItem>
                  <FormControl>
                    <Checkbox
                      ref={field.ref}
                      name={field.name}
                      checked={field.value}
                      onCheckedChange={field.onChange}
                      onBlur={field.onBlur}
                    />
                  </FormControl>
                  <FormLabel>Accept terms</FormLabel>
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="notifications"
              render={({ field }) => (
                <FormItem>
                  <FormControl>
                    <Switch
                      ref={field.ref}
                      name={field.name}
                      checked={field.value}
                      onCheckedChange={field.onChange}
                      onBlur={field.onBlur}
                    />
                  </FormControl>
                  <FormLabel>Email notifications</FormLabel>
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="plan"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Plan</FormLabel>
                  <FormControl>
                    <RadioGroup
                      name={field.name}
                      value={field.value}
                      onValueChange={field.onChange}
                      onBlur={field.onBlur}
                    >
                      <div>
                        <RadioGroupItem
                          id="plan-starter"
                          value="starter"
                          onBlur={itemBlur}
                        />
                        <Label htmlFor="plan-starter">Starter</Label>
                      </div>
                      <div>
                        <RadioGroupItem id="plan-pro" value="pro" />
                        <Label htmlFor="plan-pro">Pro</Label>
                      </div>
                    </RadioGroup>
                  </FormControl>
                </FormItem>
              )}
            />

            <button type="submit">Submit</button>
          </form>
        </Form>
      );
    }

    render(<ControlsForm />);

    await user.selectOptions(screen.getByLabelText("Country"), "th");
    await user.type(screen.getByLabelText("Notes"), "Ready");

    const checkbox = screen.getByRole("checkbox", { name: "Accept terms" });
    checkbox.focus();
    await user.keyboard(" ");
    expect(checkbox).toBeChecked();

    const toggle = screen.getByRole("switch", { name: "Email notifications" });
    toggle.focus();
    await user.keyboard(" ");
    expect(toggle).toBeChecked();

    const starterRadio = screen.getByRole("radio", { name: "Starter" });
    const proRadio = screen.getByRole("radio", { name: "Pro" });
    starterRadio.focus();
    await user.click(proRadio);
    expect(itemBlur).toHaveBeenCalledTimes(1);
    expect(proRadio).toBeChecked();

    await user.click(screen.getByRole("button", { name: "Submit" }));
    expect(onSubmit).toHaveBeenCalledWith(
      {
        country: "th",
        notes: "Ready",
        terms: true,
        notifications: true,
        plan: "pro",
      },
      expect.anything(),
    );
  });

  it("throws a clear error when useFormField is called outside FormField or FormItem", () => {
    const consoleError = vi
      .spyOn(console, "error")
      .mockImplementation(() => {});

    function OrphanField() {
      useFormField();
      return null;
    }

    expect(() => render(<OrphanField />)).toThrow(
      "useFormField must be used within a <FormField> component.",
    );

    consoleError.mockRestore();
  });
});
