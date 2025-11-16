import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import Home from "./page";

describe("Landing Page", () => {
  it("renders the main landing page with hero section", () => {
    render(<Home />);
    expect(screen.getByRole("heading", { name: /raise a money/i })).toBeInTheDocument();
  });

  it("has accessible navigation links", () => {
    render(<Home />);
    const getStartedLink = screen.getByRole("link", { name: /get early access/i });
    const learnMoreLink = screen.getByRole("link", { name: /how it works/i });
    
    expect(getStartedLink).toBeInTheDocument();
    expect(learnMoreLink).toBeInTheDocument();
  });

  it("renders all main sections", () => {
    render(<Home />);
    
    // Hero section
    expect(screen.getByRole("heading", { name: /raise a money/i })).toBeInTheDocument();
    // Features section
    expect(screen.getByRole("heading", { name: /built for families/i })).toBeInTheDocument();
    // Education section
    expect(screen.getByRole("heading", { name: /learning by doing/i })).toBeInTheDocument();
    // Waitlist CTA
    expect(screen.getByRole("heading", { name: /ready to raise/i })).toBeInTheDocument();
  });
});

