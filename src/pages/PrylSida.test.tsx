import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter, Route, Routes } from "react-router";
import PrylSida from "./PrylSida.tsx";
import { LanProvider } from "../context/LanContext.tsx";
import { prylar } from "../data/prylar.ts";

// Routes + path med :id, precis som i riktiga appen, så att useParams fungerar.
function renderaPa(adress: string) {
  return render(
    <MemoryRouter initialEntries={[adress]}>
      <LanProvider>
        <Routes>
          <Route path="/prylar/:id" element={<PrylSida prylar={prylar} />} />
          <Route path="/" element={<p>Startsidan</p>} />
        </Routes>
      </LanProvider>
    </MemoryRouter>,
  );
}

describe("PrylSida", () => {
  it("visar rätt pryl utifrån id i adressen", () => {
    renderaPa("/prylar/2");
    expect(screen.getByRole("heading", { level: 2, name: "Stege" })).toBeInTheDocument();
    expect(screen.getByText("Ägare: Omar")).toBeInTheDocument();
    expect(screen.getByText("25 kr per dag")).toBeInTheDocument();
  });
  it("visar ett vänligt meddelande när id inte finns", () => {
    renderaPa("/prylar/999");
    expect(screen.getByText("Vi hittade ingen pryl med id 999.")).toBeInTheDocument();
  });
  it("visar ett vänligt meddelande när id inte är ett tal", () => {
    renderaPa("/prylar/abc");
    expect(screen.getByText("Vi hittade ingen pryl med id abc.")).toBeInTheDocument();
  });
  it("stänger av Låna för en utlånad pryl", () => {
    renderaPa("/prylar/3");
    expect(screen.getByText("Utlånad")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Låna" })).toBeDisabled();
  });
  it("kan låna prylen från detaljsidan", async () => {
    const user = userEvent.setup();
    renderaPa("/prylar/1");
    await user.click(screen.getByRole("button", { name: "Låna" }));
    expect(screen.getByRole("button", { name: "I din lista" })).toBeDisabled();
  });
  it("har en länk tillbaka till startsidan", async () => {
    const user = userEvent.setup();
    renderaPa("/prylar/1");
    await user.click(screen.getByRole("link", { name: "← Tillbaka till alla prylar" }));
    expect(screen.getByText("Startsidan")).toBeInTheDocument();
  });
});
