import {
  AlertCircle,
  Calendar,
  Check,
  CheckCircle,
  ChevronDown,
  Eye,
  EyeOff,
  type IconComponent,
  type IconProps,
  Inbox,
  Info,
  Loader2,
  UploadCloud,
  X,
  XCircle,
} from "@repo/icons";
import { Button, Select } from "@repo/ui/components";
import { EmptyState, Tag } from "@repo/ui/data-display";
import { Alert } from "@repo/ui/feedback";
import { render, screen } from "@testing-library/react";
import * as React from "react";
import { describe, expect, it } from "vitest";

const CURATED_ICONS: Array<[string, IconComponent]> = [
  ["AlertCircle", AlertCircle],
  ["Calendar", Calendar],
  ["Check", Check],
  ["CheckCircle", CheckCircle],
  ["ChevronDown", ChevronDown],
  ["Eye", Eye],
  ["EyeOff", EyeOff],
  ["Inbox", Inbox],
  ["Info", Info],
  ["Loader2", Loader2],
  ["UploadCloud", UploadCloud],
  ["X", X],
  ["XCircle", XCircle],
];

describe("@repo/icons public API", () => {
  it("exports every curated icon used by shared UI as an SVG component", () => {
    for (const [name, Icon] of CURATED_ICONS) {
      const { container, unmount } = render(<Icon data-testid={name} />);
      const svg = container.querySelector("svg");

      expect(svg).not.toBeNull();
      expect(svg).toHaveAttribute("data-testid", name);
      expect(Icon.displayName).toBe(name);

      unmount();
    }
  });

  it("forwards size, className, SVG attributes, and refs", () => {
    const ref = React.createRef<SVGSVGElement>();
    const iconProps: IconProps = {
      size: 20,
      className: "text-indigo-600",
      strokeWidth: 1.5,
    };

    render(
      <ChevronDown ref={ref} data-testid="forwarded-icon" {...iconProps} />,
    );
    const svg = screen.getByTestId("forwarded-icon");

    expect(ref.current).toBe(svg);
    expect(svg).toHaveAttribute("width", "20");
    expect(svg).toHaveAttribute("height", "20");
    expect(svg).toHaveAttribute("stroke-width", "1.5");
    expect(svg).toHaveClass("text-indigo-600");
  });

  it("hides decorative icons from assistive technology by default", () => {
    render(<Info data-testid="decorative-icon" />);
    const svg = screen.getByTestId("decorative-icon");

    expect(svg).toHaveAttribute("aria-hidden", "true");
    expect(svg).toHaveAttribute("focusable", "false");
    expect(svg).not.toHaveAttribute("role");
  });

  it("exposes labeled icons with role=img when aria-label is provided", () => {
    render(<AlertCircle aria-label="Warning notice" />);
    const icon = screen.getByRole("img", { name: "Warning notice" });

    expect(icon.tagName.toLowerCase()).toBe("svg");
    expect(icon).not.toHaveAttribute("aria-hidden");
  });
});

describe("@repo/ui components using @repo/icons", () => {
  it("renders Button loading spinner icon and disables the button", () => {
    render(<Button loading>Saving</Button>);
    const button = screen.getByRole("button", { name: "Saving" });
    const spinner = button.querySelector("svg");

    expect(button).toBeDisabled();
    expect(spinner).not.toBeNull();
    expect(spinner).toHaveClass("animate-spin");
    expect(spinner).toHaveAttribute("aria-hidden", "true");
  });

  it("renders Select with a decorative ChevronDown icon", () => {
    const { container } = render(
      <Select aria-label="Country" defaultValue="th">
        <option value="th">Thailand</option>
      </Select>,
    );
    const chevron = container.querySelector("svg");

    expect(screen.getByRole("combobox", { name: "Country" })).toBeVisible();
    expect(chevron).not.toBeNull();
    expect(chevron).toHaveAttribute("aria-hidden", "true");
  });

  it("renders Alert, Tag, and EmptyState with their migrated icons", () => {
    const { container } = render(
      <div>
        <Alert variant="success" title="Saved" dismissible>
          Changes stored
        </Alert>
        <Tag onRemove={() => {}}>TypeScript</Tag>
        <EmptyState title="No projects yet" />
      </div>,
    );

    expect(screen.getByRole("alert")).toHaveTextContent("Saved");
    expect(screen.getByText("TypeScript")).toBeVisible();
    expect(screen.getByText("No projects yet")).toBeVisible();
    // Alert status + Alert dismiss + Tag remove + EmptyState Inbox = 4 SVGs
    expect(container.querySelectorAll("svg").length).toBe(4);
  });
});
