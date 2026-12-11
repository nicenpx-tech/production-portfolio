import type { Meta, StoryObj } from "@storybook/react";
import { Input } from "../components/forms/Input";

const meta: Meta<typeof Input> = {
  title: "Components/Input",
  component: Input,
  tags: ["autodocs"],
  argTypes: {
    type: {
      control: "select",
      options: ["text", "email", "password", "number", "tel", "url", "search"],
    },
    disabled: {
      control: "boolean",
    },
    readOnly: {
      control: "boolean",
    },
    placeholder: {
      control: "text",
    },
  },
};

export default meta;
type Story = StoryObj<typeof Input>;

export const Default: Story = {
  args: {
    placeholder: "Enter your name",
    "aria-label": "Name",
  },
};

export const WithValue: Story = {
  args: {
    defaultValue: "Ada Lovelace",
    "aria-label": "Display name",
  },
};

export const Types: Story = {
  render: () => (
    <div className="flex max-w-sm flex-col gap-3">
      <Input type="text" placeholder="Text input" aria-label="Text" />
      <Input type="email" placeholder="name@example.com" aria-label="Email" />
      <Input type="password" placeholder="Password" aria-label="Password" />
      <Input type="number" placeholder="2026" aria-label="Year" />
    </div>
  ),
};

export const Invalid: Story = {
  args: {
    defaultValue: "invalid-email",
    type: "email",
    "aria-label": "Email",
    "aria-invalid": true,
  },
};

export const Disabled: Story = {
  args: {
    disabled: true,
    defaultValue: "Cannot edit",
    "aria-label": "Disabled input",
  },
};

export const ReadOnly: Story = {
  args: {
    readOnly: true,
    defaultValue: "Read-only value",
    "aria-label": "Read-only input",
  },
};
