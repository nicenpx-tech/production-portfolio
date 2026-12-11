import type { Meta, StoryObj } from "@storybook/react";
import { Alert } from "../feedback/Alert";

const meta: Meta<typeof Alert> = {
  title: "Feedback/Alert",
  component: Alert,
  tags: ["autodocs"],
  argTypes: {
    variant: {
      control: "select",
      options: ["info", "success", "warning", "error"],
    },
    dismissible: {
      control: "boolean",
    },
  },
};

export default meta;
type Story = StoryObj<typeof Alert>;

export const Info: Story = {
  args: {
    variant: "info",
    title: "Information",
    children: "A new version of the portfolio is available.",
  },
};

export const Success: Story = {
  args: {
    variant: "success",
    title: "Saved",
    children: "Your profile changes have been saved.",
  },
};

export const Warning: Story = {
  args: {
    variant: "warning",
    title: "Heads up",
    children: "Your session will expire in 5 minutes.",
  },
};

export const ErrorAlert: Story = {
  args: {
    variant: "error",
    title: "Submission failed",
    children: "Please check your connection and try again.",
  },
};

export const Dismissible: Story = {
  args: {
    variant: "info",
    title: "Dismissible notice",
    dismissible: true,
    children: "Click the close button to dismiss this banner.",
  },
};
