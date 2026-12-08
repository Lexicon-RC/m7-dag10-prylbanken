import { describe, it, expect } from "vitest";
import { arGiltigt, nastaId, tillPryl, tomtFormular, validera, MAX_PRIS } from "./validera.ts";
import { prylar } from "../data/prylar.ts";
import type { PrylFormular } from "../types.ts";

const giltigt: PrylFormular = { namn: "Skruvdragare", kategori: "Verktyg", pris: "35", agare: "Maja" };

describe("validera", () => {
  it("ger inga fel för ett giltigt formulär", () => {
    expect(validera(giltigt)).toEqual({});
    expect(arGiltigt(validera(giltigt))).toBe(true);
  });
  it("ger fel på alla fält för ett tomt formulär", () => {
    const fel = validera(tomtFormular);
    expect(fel).toEqual({
      namn: "Skriv vad prylen heter.",
      kategori: "Välj en kategori.",
      pris: "Ange ett pris per dag.",
      agare: "Skriv ditt namn.",
    });
    expect(arGiltigt(fel)).toBe(false);
  });
  it("trimmar mellanslag i namnet", () => {
    expect(validera({ ...giltigt, namn: "   " }).namn).toBe("Skriv vad prylen heter.");
  });
  it("kräver minst 2 tecken i namnet", () => {
    expect(validera({ ...giltigt, namn: "A" }).namn).toBe("Namnet måste vara minst 2 tecken.");
  });
  it("tillåter högst 40 tecken i namnet", () => {
    expect(validera({ ...giltigt, namn: "x".repeat(40) }).namn).toBeUndefined();
    expect(validera({ ...giltigt, namn: "x".repeat(41) }).namn).toBe("Namnet får vara högst 40 tecken.");
  });
  it("kräver ett pris som är ett tal", () => {
    expect(validera({ ...giltigt, pris: "abc" }).pris).toBe("Priset måste vara ett tal.");
  });
  it("kräver hela kronor", () => {
    expect(validera({ ...giltigt, pris: "12.5" }).pris).toBe("Använd hela kronor.");
  });
  it("kräver minst 1 kr", () => {
    expect(validera({ ...giltigt, pris: "0" }).pris).toBe("Priset måste vara minst 1 kr.");
    expect(validera({ ...giltigt, pris: "-5" }).pris).toBe("Priset måste vara minst 1 kr.");
  });
  it("tillåter som mest MAX_PRIS", () => {
    expect(validera({ ...giltigt, pris: String(MAX_PRIS) }).pris).toBeUndefined();
    expect(validera({ ...giltigt, pris: String(MAX_PRIS + 1) }).pris).toBe(`Priset får vara högst ${MAX_PRIS} kr.`);
  });
  it("kräver ett namn på ägaren, minst 2 tecken", () => {
    expect(validera({ ...giltigt, agare: "" }).agare).toBe("Skriv ditt namn.");
    expect(validera({ ...giltigt, agare: "M" }).agare).toBe("Namnet måste vara minst 2 tecken.");
  });
});

describe("tillPryl", () => {
  it("gör om ett giltigt formulär till en Pryl", () => {
    expect(tillPryl({ ...giltigt, namn: "  Skruvdragare ", agare: " Maja " }, 9)).toEqual({
      id: 9,
      namn: "Skruvdragare",
      kategori: "Verktyg",
      prisPerDag: 35,
      emoji: "🔧",
      ledig: true,
      agare: "Maja",
    });
  });
  it("kastar fel utan kategori", () => {
    expect(() => tillPryl({ ...giltigt, kategori: "" }, 1)).toThrow();
  });
});

describe("nastaId", () => {
  it("är 1 för en tom lista", () => {
    expect(nastaId([])).toBe(1);
  });
  it("är högsta id + 1", () => {
    expect(nastaId(prylar)).toBe(Math.max(...prylar.map((p) => p.id)) + 1);
  });
});
