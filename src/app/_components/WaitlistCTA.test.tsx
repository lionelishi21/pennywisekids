import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import WaitlistCTA from "./WaitlistCTA";

describe("WaitlistCTA", () => {
  it("renders the waitlist form", () => {
    render(<WaitlistCTA />);
    
    expect(screen.getByRole("heading", { name: /ready to raise a money/i })).toBeInTheDocument();
    expect(screen.getByPlaceholderText(/your email/i)).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /join the waitlist/i })).toBeInTheDocument();
  });

  it("shows error for invalid email", async () => {
    render(<WaitlistCTA />);
    
    const emailInput = screen.getByPlaceholderText(/your email/i);
    const submitButton = screen.getByRole("button", { name: /join the waitlist/i });
    
    fireEvent.change(emailInput, { target: { value: "invalid-email" } });
    fireEvent.click(submitButton);
    
    await waitFor(() => {
      expect(screen.getByText(/please enter a valid email/i)).toBeInTheDocument();
    });
  });

  it("accepts valid email and clears form", async () => {
    render(<WaitlistCTA />);
    
    const emailInput = screen.getByPlaceholderText(/your email/i) as HTMLInputElement;
    const submitButton = screen.getByRole("button", { name: /join the waitlist/i });
    
    fireEvent.change(emailInput, { target: { value: "test@example.com" } });
    fireEvent.click(submitButton);
    
    await waitFor(() => {
      expect(emailInput.value).toBe("");
    });
    
    expect(screen.queryByText(/please enter a valid email/i)).not.toBeInTheDocument();
  });

  it("has analytics tracking attribute", () => {
    render(<WaitlistCTA />);
    
    const submitButton = screen.getByRole("button", { name: /join the waitlist/i });
    expect(submitButton).toHaveAttribute("data-analytics-id", "waitlist-submit");
  });
});

