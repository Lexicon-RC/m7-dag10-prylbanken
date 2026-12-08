// Steg 2 · Flytta logik ur komponenten till en hook. App blir kortare och hämtningen kan återanvändas.
import { useEffect, useState } from "react";
import { hamtaPrylar } from "../api/prylar.ts";
import type { Hamtning } from "../types.ts";

export function usePrylar() {
  const [hamtning, setHamtning] = useState<Hamtning>({ status: "laddar" });
  const [forsok, setForsok] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    hamtaPrylar(controller.signal)
      .then((prylar) => setHamtning({ status: "klar", prylar }))
      .catch((err: unknown) => {
        if (err instanceof DOMException && err.name === "AbortError") return;
        const meddelande = err instanceof Error ? err.message : "Något gick fel";
        setHamtning({ status: "fel", meddelande });
      });
    return () => controller.abort();
  }, [forsok]);

  function forsokIgen() {
    setHamtning({ status: "laddar" });
    setForsok((f) => f + 1);
  }

  // Hooken ger tillbaka ett objekt: det som komponenten behöver, inget mer.
  return { hamtning, forsokIgen };
}
