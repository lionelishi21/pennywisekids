import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import Hero from "./Hero";

describe("Hero", () => {
  it("renders the hero section with main heading", () => {
    render(<Hero />);
    
    expect(screen.getByRole("heading", { name: /raise a money/i })).toBeInTheDocument();
  });

  it("displays key features badges", () => {
    render(<Hero />);
    
    expect(screen.getByText(/ages 6\+/i)).toBeInTheDocument();
    expect(screen.getByText(/custodial accounts/i)).toBeInTheDocument();
    expect(screen.getByText(/bite‑size lessons/i)).toBeInTheDocument();
  });

  it("has call-to-action buttons", () => {
    render(<Hero />);
    
    expect(screen.getByRole("link", { name: /get early access/i })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /how it works/i })).toBeInTheDocument();
  });

  it("displays portfolio demo card", () => {
    render(<Hero />);
    
    expect(screen.getByText(/kid portfolio/i)).toBeInTheDocument();
    expect(screen.getByText(/recent lessons/i)).toBeInTheDocument();
  });
});

