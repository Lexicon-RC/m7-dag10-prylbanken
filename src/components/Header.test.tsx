import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router";
import Header from "./Header.tsx";

function renderaHeader(antal: number, adress = "/") {
  return render(
    <MemoryRouter initialEntries={[adress]}>
      <Header antalFavoriter={antal} />
    </MemoryRouter>,
  );
}

describe("Header", () => {
  it("är sidans topp (header) med Prylbanken som rubrik nivå 1", () => {
    renderaHeader(0);
    expect(screen.getByRole("banner")).toBeInTheDocument();
    expect(screen.getByRole("heading", { level: 1, name: "Prylbanken" })).toBeInTheDocument();
  });
  it("visar sloganen och menyn med tre länkar", () => {
    renderaHeader(0);
    expect(screen.getByText("Låna prylar av dina grannar")).toBeInTheDocument();
    const meny = screen.getByRole("navigation", { name: "Huvudmeny" });
    expect(Array.from(meny.querySelectorAll("a")).map((a) => a.textContent)).toEqual(["Start", "Lägg ut", "Om oss"]);
  });
  it("länkarna går till rätt adresser", () => {
    renderaHeader(0);
    expect(screen.getByRole("link", { name: "Start" })).toHaveAttribute("href", "/");
    expect(screen.getByRole("link", { name: "Lägg ut" })).toHaveAttribute("href", "/ny");
    expect(screen.getByRole("link", { name: "Om oss" })).toHaveAttribute("href", "/om-oss");
  });
  it("markerar aktiv sida med aria-current", () => {
    renderaHeader(0, "/om-oss");
    expect(screen.getByRole("link", { name: "Om oss" })).toHaveAttribute("aria-current", "page");
    expect(screen.getByRole("link", { name: "Start" })).not.toHaveAttribute("aria-current");
  });
  it("byter aktiv länk när man klickar", async () => {
    const user = userEvent.setup();
    renderaHeader(0);
    expect(screen.getByRole("link", { name: "Start" })).toHaveAttribute("aria-current", "page");
    await user.click(screen.getByRole("link", { name: "Om oss" }));
    expect(screen.getByRole("link", { name: "Om oss" })).toHaveAttribute("aria-current", "page");
  });
  it("visar antalet favoriter", () => {
    renderaHeader(3);
    expect(screen.getByText("Favoriter: 3")).toBeInTheDocument();
  });
});
