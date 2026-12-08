import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import HittasInte from "./HittasInte.tsx";

describe("HittasInte", () => {
  it("visar rubrik, text och en länk hem", () => {
    render(
      <MemoryRouter>
        <HittasInte />
      </MemoryRouter>,
    );
    expect(screen.getByRole("heading", { level: 2, name: "Sidan finns inte" })).toBeInTheDocument();
    expect(screen.getByText("Den här adressen leder ingenstans.")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Gå till startsidan" })).toHaveAttribute("href", "/");
  });
});
