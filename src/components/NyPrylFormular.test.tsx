import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import NyPrylFormular from "./NyPrylFormular.tsx";

async function fyllGiltigt(user: ReturnType<typeof userEvent.setup>) {
  await user.type(screen.getByLabelText("Namn på prylen"), "Skruvdragare");
  await user.selectOptions(screen.getByLabelText("Kategori"), "Verktyg");
  await user.type(screen.getByLabelText("Pris per dag (kr)"), "35");
  await user.type(screen.getByLabelText("Ditt namn"), "Maja");
}

describe("NyPrylFormular", () => {
  it("har fyra fält med labels och en skicka-knapp", () => {
    render(<NyPrylFormular onSkapa={() => {}} />);
    expect(screen.getByLabelText("Namn på prylen")).toBeInTheDocument();
    expect(screen.getByLabelText("Kategori")).toBeInTheDocument();
    expect(screen.getByLabelText("Pris per dag (kr)")).toBeInTheDocument();
    expect(screen.getByLabelText("Ditt namn")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Lägg ut prylen" })).toBeInTheDocument();
  });
  it("visar inga fel innan man försökt skicka", () => {
    render(<NyPrylFormular onSkapa={() => {}} />);
    expect(screen.queryByRole("alert")).not.toBeInTheDocument();
  });
  it("kontrollerade fält visar det man skriver", async () => {
    const user = userEvent.setup();
    render(<NyPrylFormular onSkapa={() => {}} />);
    await user.type(screen.getByLabelText("Namn på prylen"), "Stege");
    expect(screen.getByLabelText("Namn på prylen")).toHaveValue("Stege");
  });
  it("visar fel på alla fält och anropar inte onSkapa när man skickar tomt", async () => {
    const user = userEvent.setup();
    const onSkapa = vi.fn();
    render(<NyPrylFormular onSkapa={onSkapa} />);
    await user.click(screen.getByRole("button", { name: "Lägg ut prylen" }));
    expect(screen.getByRole("alert")).toHaveTextContent("Rätta 4 fel innan du skickar.");
    expect(screen.getByText("Skriv vad prylen heter.")).toBeInTheDocument();
    expect(screen.getByText("Välj en kategori.")).toBeInTheDocument();
    expect(screen.getByText("Ange ett pris per dag.")).toBeInTheDocument();
    expect(screen.getByText("Skriv ditt namn.")).toBeInTheDocument();
    expect(onSkapa).not.toHaveBeenCalled();
  });
  it("markerar ogiltiga fält med aria-invalid och kopplar felet med aria-describedby", async () => {
    const user = userEvent.setup();
    render(<NyPrylFormular onSkapa={() => {}} />);
    await user.click(screen.getByRole("button", { name: "Lägg ut prylen" }));
    const namn = screen.getByLabelText("Namn på prylen");
    expect(namn).toHaveAttribute("aria-invalid", "true");
    expect(namn).toHaveAccessibleDescription("Skriv vad prylen heter.");
  });
  it("tar bort felet så fort fältet blir rätt", async () => {
    const user = userEvent.setup();
    render(<NyPrylFormular onSkapa={() => {}} />);
    await user.click(screen.getByRole("button", { name: "Lägg ut prylen" }));
    await user.type(screen.getByLabelText("Namn på prylen"), "Stege");
    expect(screen.queryByText("Skriv vad prylen heter.")).not.toBeInTheDocument();
    expect(screen.getByRole("alert")).toHaveTextContent("Rätta 3 fel innan du skickar.");
  });
  it("visar fel om priset inte är ett tal", async () => {
    const user = userEvent.setup();
    render(<NyPrylFormular onSkapa={() => {}} />);
    await user.type(screen.getByLabelText("Pris per dag (kr)"), "gratis");
    await user.click(screen.getByRole("button", { name: "Lägg ut prylen" }));
    expect(screen.getByText("Priset måste vara ett tal.")).toBeInTheDocument();
  });
  it("skickar in formuläret när allt är rätt", async () => {
    const user = userEvent.setup();
    const onSkapa = vi.fn();
    render(<NyPrylFormular onSkapa={onSkapa} />);
    await fyllGiltigt(user);
    await user.click(screen.getByRole("button", { name: "Lägg ut prylen" }));
    expect(onSkapa).toHaveBeenCalledWith({ namn: "Skruvdragare", kategori: "Verktyg", pris: "35", agare: "Maja" });
    expect(screen.queryByRole("alert")).not.toBeInTheDocument();
  });
  it("tömmer formuläret och visar ett tack efter lyckad sändning", async () => {
    const user = userEvent.setup();
    render(<NyPrylFormular onSkapa={() => {}} />);
    await fyllGiltigt(user);
    await user.click(screen.getByRole("button", { name: "Lägg ut prylen" }));
    expect(screen.getByRole("status")).toHaveTextContent("Tack! Skruvdragare är utlagd.");
    expect(screen.getByLabelText("Namn på prylen")).toHaveValue("");
    expect(screen.getByLabelText("Kategori")).toHaveValue("");
  });
  it("skickar med Enter i ett textfält", async () => {
    const user = userEvent.setup();
    const onSkapa = vi.fn();
    render(<NyPrylFormular onSkapa={onSkapa} />);
    await fyllGiltigt(user);
    await user.type(screen.getByLabelText("Ditt namn"), "{Enter}");
    expect(onSkapa).toHaveBeenCalledTimes(1);
  });
});
