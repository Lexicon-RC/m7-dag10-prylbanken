import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import NyPryl from "./NyPryl.tsx";

describe("NyPryl", () => {
  it("har rubriken Lägg ut en pryl och ett formulär", () => {
    render(<NyPryl onSkapa={() => {}} />);
    expect(screen.getByRole("heading", { level: 2, name: "Lägg ut en pryl" })).toBeInTheDocument();
    expect(screen.getByRole("form", { name: "Lägg ut en pryl" })).toBeInTheDocument();
  });
});
