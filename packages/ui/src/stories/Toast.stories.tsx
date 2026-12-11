import type { Meta, StoryObj } from "@storybook/react";
import { Button } from "../components/Button";
import { Toast } from "../feedback/Toast";

const meta: Meta<typeof Toast> = {
  title: "Feedback/Toast",
  component: Toast,
  tags: ["autodocs"],
  argTypes: {
    variant: {
      control: "select",
      options: ["default", "success", "error", "warning", "info"],
    },
    isLoading: {
      control: "boolean",
    },
  },
};

export default meta;
type Story = StoryObj<typeof Toast>;

export const Default: Story = {
  args: {
    variant: "default",
    title: "Notification",
    description: "Settings updated.",
  },
};

export const Success: Story = {
  args: {
    variant: "success",
    title: "Published",
    description: "Your article is now live.",
  },
};

export const ErrorToast: Story = {
  args: {
    variant: "error",
    title: "Upload failed",
    description: "The file exceeded the 10MB limit.",
  },
};

export const Loading: Story = {
  args: {
    variant: "info",
    isLoading: true,
    title: "Saving changes",
    description: "Please wait while we sync your profile.",
  },
};

export const WithActionAndDismiss: Story = {
  args: {
    variant: "default",
    title: "Message archived",
    description: "Moved to your archive folder.",
    action: (
      <Button size="sm" variant="outline">
        Undo
      </Button>
    ),
    onDismiss: () => {},
  },
};
