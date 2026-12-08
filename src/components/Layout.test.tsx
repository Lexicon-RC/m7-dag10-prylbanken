import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import Layout from "./Layout.tsx";

function renderaLayout(antal: number, barn: string) {
  return render(
    <MemoryRouter>
      <Layout antalFavoriter={antal}>
        <p>{barn}</p>
      </Layout>
    </MemoryRouter>,
  );
}

describe("Layout", () => {
  it("har header, main och footer", () => {
    renderaLayout(0, "Mitten");
    expect(screen.getByRole("banner")).toBeInTheDocument();
    expect(screen.getByRole("main")).toBeInTheDocument();
    expect(screen.getByRole("contentinfo")).toBeInTheDocument();
  });
  it("lägger children inuti main", () => {
    renderaLayout(0, "Mitten");
    expect(screen.getByRole("main")).toContainElement(screen.getByText("Mitten"));
  });
  it("skickar antalet favoriter vidare till Header", () => {
    renderaLayout(2, "x");
    expect(screen.getByText("Favoriter: 2")).toBeInTheDocument();
  });
});
