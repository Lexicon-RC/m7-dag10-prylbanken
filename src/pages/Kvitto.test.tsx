import { describe, it, expect } from "vitest";
import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import Kvitto from "./Kvitto.tsx";
import Lanelista from "../components/Lanelista.tsx";
import { renderMedLan } from "../test/renderMedLan.tsx";
import { prylar } from "../data/prylar.ts";

describe("Kvitto", () => {
  it("visar ett vänligt besked utan kvitto", () => {
    renderMedLan(<Kvitto />);
    expect(screen.getByRole("heading", { level: 2, name: "Ingen förfrågan" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Till startsidan" })).toHaveAttribute("href", "/");
  });
  it("visar raderna och summan efter en skickad förfrågan", async () => {
    localStorage.setItem("lan", JSON.stringify([{ pryl: prylar[0], dagar: 3 }, { pryl: prylar[1], dagar: 2 }]));
    const user = userEvent.setup();
    renderMedLan(
      <>
        <Lanelista />
        <Kvitto />
      </>,
    );
    await user.click(screen.getByRole("button", { name: "Skicka förfrågan" }));
    expect(screen.getByRole("heading", { level: 2, name: "Förfrågan skickad" })).toBeInTheDocument();
    expect(screen.getByText("Borrmaskin: 3 dagar, 120 kr")).toBeInTheDocument();
    expect(screen.getByText("Stege: 2 dagar, 50 kr")).toBeInTheDocument();
    expect(screen.getByText("Totalt: 170 kr", { selector: "strong" })).toBeInTheDocument();
  });
});
