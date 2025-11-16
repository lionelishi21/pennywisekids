import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import EducationSection from "./EducationSection";

describe("EducationSection", () => {
  it("renders the education section heading", () => {
    render(<EducationSection />);
    
    expect(screen.getByRole("heading", { name: /learning by doing/i })).toBeInTheDocument();
  });

  it("displays key learning points", () => {
    render(<EducationSection />);
    
    expect(screen.getByText(/bite‑size lessons/i)).toBeInTheDocument();
    expect(screen.getByText(/clear goals/i)).toBeInTheDocument();
    expect(screen.getByText(/parent approvals/i)).toBeInTheDocument();
  });

  it("has descriptive content about the learning model", () => {
    render(<EducationSection />);
    
    expect(screen.getByText(/kids explore companies/i)).toBeInTheDocument();
  });
});

