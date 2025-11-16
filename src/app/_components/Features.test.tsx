import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import FeaturesSection from "./Features";

describe("FeaturesSection", () => {
  it("renders the features section heading", () => {
    render(<FeaturesSection />);
    
    expect(screen.getByRole("heading", { name: /built for families/i })).toBeInTheDocument();
  });

  it("displays all three feature cards", () => {
    render(<FeaturesSection />);
    
    expect(screen.getByText(/custodial investing/i)).toBeInTheDocument();
    expect(screen.getByText(/kid‑friendly money lessons/i)).toBeInTheDocument();
    expect(screen.getByText(/smart stock requests/i)).toBeInTheDocument();
  });

  it("has correct section id for navigation", () => {
    const { container } = render(<FeaturesSection />);
    const section = container.querySelector("#learn-more");
    
    expect(section).toBeInTheDocument();
  });
});

