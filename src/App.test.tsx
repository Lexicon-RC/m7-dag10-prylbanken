import { describe, it, expect, afterEach, vi } from "vitest";
import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { renderApp } from "./test/renderApp.tsx";
import { prylar } from "./data/prylar.ts";
import { mockaFetchOk, mockaFetchFel, mockaFetchHang } from "./test/hjalp.ts";

afterEach(() => {
  vi.unstubAllGlobals();
});

describe("App: hämtning", () => {
  it("visar Laddar prylar… medan datan hämtas", () => {
    mockaFetchHang();
    renderApp();
    expect(screen.getByRole("status")).toHaveTextContent("Laddar prylar…");
    expect(screen.queryByRole("article")).not.toBeInTheDocument();
  });
  it("visar prylarna när hämtningen är klar", async () => {
    mockaFetchOk(prylar);
    renderApp();
    expect(await screen.findAllByRole("article")).toHaveLength(prylar.length);
    expect(screen.queryByRole("status")).not.toBeInTheDocument();
  });
  it("hämtar från /prylar.json", async () => {
    const fetchMock = mockaFetchOk(prylar);
    renderApp();
    await screen.findAllByRole("article");
    expect(fetchMock).toHaveBeenCalledWith("/prylar.json", expect.anything());
  });
  it("visar ett felmeddelande när hämtningen misslyckas", async () => {
    mockaFetchFel(500);
    renderApp();
    expect(await screen.findByRole("alert")).toHaveTextContent("Kunde inte hämta prylar (500)");
    expect(screen.queryByRole("article")).not.toBeInTheDocument();
  });
  it("försöker igen när man klickar på Försök igen", async () => {
    const user = userEvent.setup();
    mockaFetchFel(500);
    renderApp();
    await screen.findByRole("alert");
    const nyFetch = mockaFetchOk(prylar);
    await user.click(screen.getByRole("button", { name: "Försök igen" }));
    expect(await screen.findAllByRole("article")).toHaveLength(prylar.length);
    expect(nyFetch).toHaveBeenCalled();
  });
});

describe("App: efter hämtning", () => {
  it("har header, main och footer", async () => {
    mockaFetchOk(prylar);
    renderApp();
    await screen.findAllByRole("article");
    expect(screen.getByRole("banner")).toBeInTheDocument();
    expect(screen.getByRole("main")).toBeInTheDocument();
    expect(screen.getByRole("contentinfo")).toBeInTheDocument();
  });
  it("visar antalet prylar", async () => {
    mockaFetchOk(prylar);
    renderApp();
    expect(await screen.findByText(`Visar ${prylar.length} av ${prylar.length} prylar`)).toBeInTheDocument();
  });
  it("filtrerar fortfarande med sökfältet", async () => {
    const user = userEvent.setup();
    mockaFetchOk(prylar);
    renderApp();
    await user.type(await screen.findByLabelText("Sök"), "tält");
    expect(screen.getAllByRole("article")).toHaveLength(2);
  });
  it("räknar favoriter i headern", async () => {
    const user = userEvent.setup();
    mockaFetchOk(prylar);
    renderApp();
    await user.click(await screen.findByRole("button", { name: "Favorit: Borrmaskin" }));
    expect(screen.getByText("Favoriter: 1")).toBeInTheDocument();
  });
  it("visar Inga prylar matchar dina filter. när inget matchar", async () => {
    const user = userEvent.setup();
    mockaFetchOk(prylar);
    renderApp();
    await user.type(await screen.findByLabelText("Sök"), "xyz");
    expect(screen.getByText("Inga prylar matchar dina filter.")).toBeInTheDocument();
  });
});

describe("App: Mina lån", () => {
  it("visar att listan är tom från början", async () => {
    mockaFetchOk(prylar);
    renderApp();
    await screen.findAllByRole("article");
    expect(screen.getByText("Du har inte lånat något än.")).toBeInTheDocument();
  });
  it("lägger en pryl i Mina lån när man trycker Låna", async () => {
    const user = userEvent.setup();
    mockaFetchOk(prylar);
    renderApp();
    await user.click((await screen.findAllByRole("button", { name: "Låna" }))[0]);
    expect(screen.getByText("Totalt: 40 kr")).toBeInTheDocument();
    expect(screen.queryByText("Du har inte lånat något än.")).not.toBeInTheDocument();
    expect(screen.getByRole("button", { name: "I din lista" })).toBeDisabled();
  });
  it("räknar om summan när man ändrar antal dagar", async () => {
    const user = userEvent.setup();
    mockaFetchOk(prylar);
    renderApp();
    await user.click((await screen.findAllByRole("button", { name: "Låna" }))[0]);
    await user.click(screen.getByRole("button", { name: "Fler dagar: Borrmaskin" }));
    await user.click(screen.getByRole("button", { name: "Fler dagar: Borrmaskin" }));
    expect(screen.getByText("3 dagar")).toBeInTheDocument();
    expect(screen.getByText("Totalt: 120 kr")).toBeInTheDocument();
  });
  it("tar bort ett lån", async () => {
    const user = userEvent.setup();
    mockaFetchOk(prylar);
    renderApp();
    await user.click((await screen.findAllByRole("button", { name: "Låna" }))[0]);
    await user.click(screen.getByRole("button", { name: "Ta bort: Borrmaskin" }));
    expect(screen.getByText("Du har inte lånat något än.")).toBeInTheDocument();
  });
  it("tömmer listan med Töm listan", async () => {
    const user = userEvent.setup();
    mockaFetchOk(prylar);
    renderApp();
    const knappar = await screen.findAllByRole("button", { name: "Låna" });
    await user.click(knappar[0]);
    await user.click(screen.getAllByRole("button", { name: "Låna" })[0]);
    await user.click(screen.getByRole("button", { name: "Töm listan" }));
    expect(screen.getByText("Du har inte lånat något än.")).toBeInTheDocument();
  });
});

describe("App: sparas i webbläsaren", () => {
  it("behåller favoriter efter omladdning (ny rendering)", async () => {
    const user = userEvent.setup();
    mockaFetchOk(prylar);
    const forsta = renderApp();
    await user.click(await screen.findByRole("button", { name: "Favorit: Stege" }));
    forsta.unmount();
    mockaFetchOk(prylar);
    renderApp();
    expect(await screen.findByRole("button", { name: "Favorit: Stege" })).toHaveAttribute("aria-pressed", "true");
    expect(screen.getByText("Favoriter: 1")).toBeInTheDocument();
  });
  it("behåller Mina lån efter omladdning", async () => {
    const user = userEvent.setup();
    mockaFetchOk(prylar);
    const forsta = renderApp();
    await user.click((await screen.findAllByRole("button", { name: "Låna" }))[0]);
    forsta.unmount();
    mockaFetchOk(prylar);
    renderApp();
    await screen.findAllByRole("article");
    expect(screen.getByText("Totalt: 40 kr")).toBeInTheDocument();
  });
});

describe("App: sidor och adresser", () => {
  it("startsidan visar alla prylar och Mina lån", async () => {
    mockaFetchOk(prylar);
    renderApp("/");
    expect(await screen.findAllByRole("article")).toHaveLength(prylar.length);
    expect(screen.getByRole("heading", { level: 2, name: "Mina lån" })).toBeInTheDocument();
  });
  it("/prylar/2 visar detaljsidan för Stege", async () => {
    mockaFetchOk(prylar);
    renderApp("/prylar/2");
    expect(await screen.findByRole("heading", { level: 2, name: "Stege" })).toBeInTheDocument();
    expect(screen.queryByRole("heading", { name: "Prylar att låna" })).not.toBeInTheDocument();
  });
  it("detaljsidan visar Laddar prylar… medan datan hämtas", () => {
    mockaFetchHang();
    renderApp("/prylar/2");
    expect(screen.getByRole("status")).toHaveTextContent("Laddar prylar…");
  });
  it("/om-oss visar Så funkar det", () => {
    mockaFetchOk(prylar);
    renderApp("/om-oss");
    expect(screen.getByRole("heading", { level: 2, name: "Så funkar det" })).toBeInTheDocument();
  });
  it("en okänd adress visar Sidan finns inte", () => {
    mockaFetchOk(prylar);
    renderApp("/finns-inte");
    expect(screen.getByRole("heading", { level: 2, name: "Sidan finns inte" })).toBeInTheDocument();
  });
  it("klick på en prylns namn öppnar detaljsidan utan att ladda om", async () => {
    const user = userEvent.setup();
    const fetchMock = mockaFetchOk(prylar);
    renderApp("/");
    await user.click(await screen.findByRole("link", { name: "Tält 3 personer" }));
    expect(screen.getByRole("heading", { level: 2, name: "Tält 3 personer" })).toBeInTheDocument();
    expect(fetchMock).toHaveBeenCalledTimes(1);
  });
  it("tillbaka-länken går till startsidan", async () => {
    const user = userEvent.setup();
    mockaFetchOk(prylar);
    renderApp("/prylar/1");
    await user.click(await screen.findByRole("link", { name: "← Tillbaka till alla prylar" }));
    expect(await screen.findAllByRole("article")).toHaveLength(prylar.length);
  });
  it("menyn tar oss till Om oss och tillbaka till Start", async () => {
    const user = userEvent.setup();
    mockaFetchOk(prylar);
    renderApp("/");
    await screen.findAllByRole("article");
    await user.click(screen.getByRole("link", { name: "Om oss" }));
    expect(screen.getByRole("heading", { level: 2, name: "Så funkar det" })).toBeInTheDocument();
    await user.click(screen.getByRole("link", { name: "Start" }));
    expect(await screen.findAllByRole("article")).toHaveLength(prylar.length);
  });
  it("lånet följer med när man byter sida", async () => {
    const user = userEvent.setup();
    mockaFetchOk(prylar);
    renderApp("/prylar/1");
    await user.click(await screen.findByRole("button", { name: "Låna" }));
    await user.click(screen.getByRole("link", { name: "← Tillbaka till alla prylar" }));
    await screen.findAllByRole("article");
    expect(screen.getByText("Totalt: 40 kr")).toBeInTheDocument();
  });
});

describe("App: lägg ut en pryl", () => {
  async function fylla(user: ReturnType<typeof userEvent.setup>) {
    await user.type(screen.getByLabelText("Namn på prylen"), "Skruvdragare");
    await user.selectOptions(screen.getByLabelText("Kategori"), "Verktyg");
    await user.type(screen.getByLabelText("Pris per dag (kr)"), "35");
    await user.type(screen.getByLabelText("Ditt namn"), "Maja");
    await user.click(screen.getByRole("button", { name: "Lägg ut prylen" }));
  }
  it("/ny visar formuläret", async () => {
    mockaFetchOk(prylar);
    renderApp("/ny");
    expect(await screen.findByRole("heading", { level: 2, name: "Lägg ut en pryl" })).toBeInTheDocument();
  });
  it("menyn leder till formuläret", async () => {
    const user = userEvent.setup();
    mockaFetchOk(prylar);
    renderApp("/");
    await screen.findAllByRole("article");
    await user.click(screen.getByRole("link", { name: "Lägg ut" }));
    expect(screen.getByRole("form", { name: "Lägg ut en pryl" })).toBeInTheDocument();
  });
  it("en ny pryl hamnar i listan på startsidan", async () => {
    const user = userEvent.setup();
    mockaFetchOk(prylar);
    renderApp("/ny");
    await screen.findByLabelText("Namn på prylen");
    await fylla(user);
    await user.click(screen.getByRole("link", { name: "Start" }));
    expect(await screen.findByRole("link", { name: "Skruvdragare" })).toBeInTheDocument();
    expect(screen.getByText("Visar 9 av 9 prylar")).toBeInTheDocument();
  });
  it("den nya prylen får ett eget id och en detaljsida", async () => {
    const user = userEvent.setup();
    mockaFetchOk(prylar);
    renderApp("/ny");
    await screen.findByLabelText("Namn på prylen");
    await fylla(user);
    await user.click(screen.getByRole("link", { name: "Start" }));
    await user.click(await screen.findByRole("link", { name: "Skruvdragare" }));
    expect(screen.getByRole("heading", { level: 2, name: "Skruvdragare" })).toBeInTheDocument();
    expect(screen.getByText("Ägare: Maja")).toBeInTheDocument();
    expect(screen.getByText("35 kr per dag")).toBeInTheDocument();
  });
  it("den nya prylen finns kvar efter omladdning", async () => {
    const user = userEvent.setup();
    mockaFetchOk(prylar);
    const forsta = renderApp("/ny");
    await screen.findByLabelText("Namn på prylen");
    await fylla(user);
    forsta.unmount();
    mockaFetchOk(prylar);
    renderApp("/");
    expect(await screen.findByRole("link", { name: "Skruvdragare" })).toBeInTheDocument();
  });
});
