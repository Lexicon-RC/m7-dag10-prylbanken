// Typer som hela appen delar. Här beskriver vi hur en pryl ser ut.
// Kategori är en "union": värdet MÅSTE vara exakt ett av orden.
export type Kategori = "Verktyg" | "Sport" | "Fest" | "Trädgård" | "Teknik";

// En pryl i Prylbanken.
export type Pryl = {
  id: number; // unikt nummer, används som key i listor
  namn: string;
  kategori: Kategori;
  prisPerDag: number; // kronor per dag
  emoji: string; // bilden på kortet
  ledig: boolean; // true = går att låna just nu
  agare: string; // grannen som äger prylen
};

// Dag 4 · Filtret är ett objekt med fyra delar. "Alla" betyder: ingen kategori vald.
export type Filter = {
  sok: string; // text som prylens namn ska innehålla
  kategori: Kategori | "Alla";
  baraLediga: boolean;
  maxPris: number | null; // null = ingen gräns
};

// Dag 5 · Tre lägen när data hämtas. Det här kallas en "discriminated union":
// fältet status avgör vilka andra fält som finns. TypeScript håller reda på det åt oss.
export type Hamtning =
  | { status: "laddar" }
  | { status: "fel"; meddelande: string }
  | { status: "klar"; prylar: Pryl[] };

// Dag 6 · Ett lån = en pryl och hur många dagar man lånar den.
export type Lan = { pryl: Pryl; dagar: number };

// Alla saker som kan hända med låneslistan. Varje handling har en "typ" som skiljer dem åt.
export type LanAction =
  | { typ: "laggTill"; pryl: Pryl }
  | { typ: "taBort"; id: number }
  | { typ: "andraDagar"; id: number; dagar: number }
  | { typ: "tomma" };

// Dag 9 · Formulär. Allt i ett <input> är TEXT, även priset, så vi sparar pris som text tills vi validerat.
export type PrylFormular = {
  namn: string;
  kategori: Kategori | ""; // "" = inget valt än
  pris: string;
  agare: string;
};

// Ett felmeddelande per fält, men bara för de fält som har fel (Partial = alla fält är valfria).
export type Fel = Partial<Record<keyof PrylFormular, string>>;

// Dag 10 · När man skickat sin förfrågan sparar vi ett kvitto: vilka lån och vad det blev i summa.
export type Kvitto = { rader: Lan[]; summa: number };
