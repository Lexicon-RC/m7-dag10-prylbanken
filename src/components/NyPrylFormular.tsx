// Dag 9 · Ett kontrollerat formulär med validering.
// Regler vi följer: varje fält har en label, fel visas i text (inte bara färg), och fel kopplas till fältet med aria-describedby.
import { useState } from "react";
import type { ChangeEvent, FormEvent } from "react";
import type { Kategori, PrylFormular } from "../types.ts";
import { kategorier } from "../data/kategorier.ts";
import { arGiltigt, tomtFormular, validera } from "../utils/validera.ts";
import Button from "./Button.tsx";

type NyPrylFormularProps = {
  onSkapa: (formular: PrylFormular) => void;
};

export default function NyPrylFormular({ onSkapa }: NyPrylFormularProps) {
  const [formular, setFormular] = useState<PrylFormular>(tomtFormular);
  // Vi visar inte fel förrän man försökt skicka. Annars skäller formuläret redan innan man hunnit skriva.
  const [forsoktSkicka, setForsoktSkicka] = useState(false);
  const [skapad, setSkapad] = useState<string | null>(null);

  // Felen räknas ut från formuläret varje gång. Det behöver inte vara state: det är "härlett" värde.
  const fel = validera(formular);
  const synligaFel = forsoktSkicka ? fel : {};

  // En funktion för alla fält: name på fältet = nyckeln i formulär-objektet.
  function hanteraAndring(e: ChangeEvent<HTMLInputElement | HTMLSelectElement>) {
    const { name, value } = e.target;
    setFormular({ ...formular, [name]: value });
    setSkapad(null);
  }

  function hanteraSkicka(e: FormEvent<HTMLFormElement>) {
    e.preventDefault(); // stoppa webbläsarens egen sidladdning
    setForsoktSkicka(true);
    if (!arGiltigt(fel)) return;
    onSkapa(formular);
    setSkapad(formular.namn.trim());
    setFormular(tomtFormular);
    setForsoktSkicka(false);
  }

  const antalFel = Object.keys(synligaFel).length;

  return (
    // noValidate stänger av webbläsarens egna felbubblor, så att våra texter används.
    <form className="formular" aria-label="Lägg ut en pryl" onSubmit={hanteraSkicka} noValidate>
      {antalFel > 0 && (
        <p role="alert" className="formular__sammanfattning">
          Rätta {antalFel} fel innan du skickar.
        </p>
      )}
      {skapad !== null && <p role="status">Tack! {skapad} är utlagd.</p>}

      <label>
        Namn på prylen
        <input
          name="namn"
          type="text"
          value={formular.namn}
          onChange={hanteraAndring}
          aria-invalid={synligaFel.namn ? true : undefined}
          aria-describedby={synligaFel.namn ? "fel-namn" : undefined}
        />
      </label>
      {synligaFel.namn && (
        <p id="fel-namn" className="formular__fel">
          {synligaFel.namn}
        </p>
      )}

      <label>
        Kategori
        <select
          name="kategori"
          value={formular.kategori}
          onChange={hanteraAndring}
          aria-invalid={synligaFel.kategori ? true : undefined}
          aria-describedby={synligaFel.kategori ? "fel-kategori" : undefined}
        >
          <option value="">Välj kategori…</option>
          {kategorier.map((k: Kategori) => (
            <option key={k} value={k}>
              {k}
            </option>
          ))}
        </select>
      </label>
      {synligaFel.kategori && (
        <p id="fel-kategori" className="formular__fel">
          {synligaFel.kategori}
        </p>
      )}

      <label>
        Pris per dag (kr)
        <input
          name="pris"
          type="text"
          inputMode="numeric"
          value={formular.pris}
          onChange={hanteraAndring}
          aria-invalid={synligaFel.pris ? true : undefined}
          aria-describedby={synligaFel.pris ? "fel-pris" : undefined}
        />
      </label>
      {synligaFel.pris && (
        <p id="fel-pris" className="formular__fel">
          {synligaFel.pris}
        </p>
      )}

      <label>
        Ditt namn
        <input
          name="agare"
          type="text"
          value={formular.agare}
          onChange={hanteraAndring}
          aria-invalid={synligaFel.agare ? true : undefined}
          aria-describedby={synligaFel.agare ? "fel-agare" : undefined}
        />
      </label>
      {synligaFel.agare && (
        <p id="fel-agare" className="formular__fel">
          {synligaFel.agare}
        </p>
      )}

      <Button type="submit">Lägg ut prylen</Button>
    </form>
  );
}
