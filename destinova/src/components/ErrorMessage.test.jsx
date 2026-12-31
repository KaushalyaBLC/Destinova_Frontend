import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import ErrorMessage from "./ErrorMessage";

describe("ErrorMessage", () => {
  it("shows the message as an alert", () => {
    render(<ErrorMessage message="Server is busy" />);
    expect(screen.getByRole("alert")).toHaveTextContent("Server is busy");
  });

  it("calls onRetry when Try again is clicked", async () => {
    const onRetry = vi.fn();
    render(<ErrorMessage message="Oops" onRetry={onRetry} />);
    await userEvent.click(screen.getByRole("button", { name: /try again/i }));
    expect(onRetry).toHaveBeenCalledTimes(1);
  });

  it("hides the retry button when there is nothing to retry", () => {
    render(<ErrorMessage message="Oops" />);
    expect(screen.queryByRole("button")).not.toBeInTheDocument();
  });
});
