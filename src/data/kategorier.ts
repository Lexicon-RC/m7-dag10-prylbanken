import type { Kategori } from "../types.ts";

// Alla kategorier, för rullistan i filtret.
export const kategorier: Kategori[] = ["Verktyg", "Sport", "Fest", "Trädgård", "Teknik"];

// Dag 9 · Bild till nya prylar. Record<Kategori, string> tvingar oss att ha EN emoji per kategori.
export const kategoriEmoji: Record<Kategori, string> = {
  Verktyg: "🔧",
  Sport: "⚽",
  Fest: "🎉",
  Trädgård: "🌱",
  Teknik: "💻",
};
