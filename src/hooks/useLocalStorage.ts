// Steg 1 · En egen hook: en funktion som börjar med "use" och som får använda andra hooks.
// useLocalStorage fungerar som useState, men värdet sparas i webbläsaren och finns kvar efter omladdning.
import { useEffect, useState } from "react";
import type { Dispatch, SetStateAction } from "react";

// <T> är en "generisk" typ: hooken fungerar för vilken typ som helst (tal, listor, objekt...).
export function useLocalStorage<T>(nyckel: string, startvarde: T): [T, Dispatch<SetStateAction<T>>] {
  // Funktionen i useState körs bara EN gång, första gången. Där läser vi det som redan är sparat.
  const [varde, setVarde] = useState<T>(() => {
    try {
      const sparat = localStorage.getItem(nyckel);
      // Finns inget sparat använder vi startvärdet. Annars gör vi om texten tillbaka till data.
      return sparat === null ? startvarde : (JSON.parse(sparat) as T);
    } catch {
      // Trasig JSON eller ingen åtkomst till localStorage: ta startvärdet.
      return startvarde;
    }
  });

  // Varje gång värdet ändras sparar vi det som text (JSON).
  useEffect(() => {
    localStorage.setItem(nyckel, JSON.stringify(varde));
  }, [nyckel, varde]);

  return [varde, setVarde];
}
