import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { Footer } from "./Footer";

describe("Footer", () => {
  it("renders the footer with brand name", () => {
    render(<Footer />);
    
    expect(screen.getByText(/pennywisekids/i)).toBeInTheDocument();
  });

  it("has navigation links", () => {
    render(<Footer />);
    
    expect(screen.getByRole("link", { name: /learn/i })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /get started/i })).toBeInTheDocument();
  });

  it("displays copyright year", () => {
    render(<Footer />);
    const currentYear = new Date().getFullYear();
    
    expect(screen.getByText(new RegExp(`© ${currentYear} PennyWiseKids`))).toBeInTheDocument();
  });
});

