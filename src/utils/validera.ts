// Dag 9 · Validering som ren funktion: formuläret in, felmeddelanden ut. Lätt att testa utan React.
import type { Fel, Pryl, PrylFormular } from "../types.ts";
import { kategoriEmoji, kategorier } from "../data/kategorier.ts";

export const tomtFormular: PrylFormular = { namn: "", kategori: "", pris: "", agare: "" };

export const MAX_PRIS = 1000;

export function validera(f: PrylFormular): Fel {
  const fel: Fel = {};
  const namn = f.namn.trim();
  const agare = f.agare.trim();

  if (namn === "") fel.namn = "Skriv vad prylen heter.";
  else if (namn.length < 2) fel.namn = "Namnet måste vara minst 2 tecken.";
  else if (namn.length > 40) fel.namn = "Namnet får vara högst 40 tecken.";

  if (f.kategori === "") fel.kategori = "Välj en kategori.";

  // Number("") är 0 och Number("abc") är NaN, så vi kollar tomt för sig och använder Number.isFinite.
  const pris = Number(f.pris);
  if (f.pris.trim() === "") fel.pris = "Ange ett pris per dag.";
  else if (!Number.isFinite(pris)) fel.pris = "Priset måste vara ett tal.";
  else if (!Number.isInteger(pris)) fel.pris = "Använd hela kronor.";
  else if (pris < 1) fel.pris = "Priset måste vara minst 1 kr.";
  else if (pris > MAX_PRIS) fel.pris = `Priset får vara högst ${MAX_PRIS} kr.`;

  if (agare === "") fel.agare = "Skriv ditt namn.";
  else if (agare.length < 2) fel.agare = "Namnet måste vara minst 2 tecken.";

  return fel;
}

// Ingen fel i objektet = formuläret är giltigt.
export function arGiltigt(fel: Fel): boolean {
  return Object.keys(fel).length === 0;
}

// Gör om ett GILTIGT formulär till en riktig Pryl. Vi tar id utifrån, och nya prylar är alltid lediga.
export function tillPryl(f: PrylFormular, id: number): Pryl {
  // Om kategorin saknas eller är okänd är formuläret inte giltigt. Vi kastar hellre fel än gissar.
  if (f.kategori === "" || !kategorier.includes(f.kategori)) {
    throw new Error("tillPryl kräver en giltig kategori");
  }
  return {
    id,
    namn: f.namn.trim(),
    kategori: f.kategori,
    prisPerDag: Number(f.pris),
    emoji: kategoriEmoji[f.kategori],
    ledig: true,
    agare: f.agare.trim(),
  };
}

// Nästa lediga id: högsta id + 1 (eller 1 om listan är tom).
export function nastaId(prylar: Pryl[]): number {
  return prylar.reduce((max, p) => Math.max(max, p.id), 0) + 1;
}
