// Dag 8 · Routes väljer vilken sida som visas, beroende på adressen. Layout (header + footer) ligger kvar runt allt.
import { useState } from "react";
import type { ReactNode } from "react";
import { Route, Routes } from "react-router";
import Layout from "./components/Layout.tsx";
import Prylar from "./components/Prylar.tsx";
import Filter from "./components/Filter.tsx";
import Laddar from "./components/Laddar.tsx";
import Felmeddelande from "./components/Felmeddelande.tsx";
import Lanelista from "./components/Lanelista.tsx";
import PrylSida from "./pages/PrylSida.tsx";
import Kvitto from "./pages/Kvitto.tsx";
import NyPryl from "./pages/NyPryl.tsx";
import OmOss from "./pages/OmOss.tsx";
import HittasInte from "./pages/HittasInte.tsx";
import { LanProvider } from "./context/LanContext.tsx";
import { useLocalStorage } from "./hooks/useLocalStorage.ts";
import { usePrylar } from "./hooks/usePrylar.ts";
import { toggleFavorit } from "./utils/favoriter.ts";
import { nastaId, tillPryl } from "./utils/validera.ts";
import { filtreraPrylar, tomtFilter } from "./utils/filter.ts";
import type { Filter as FilterTyp, Pryl, PrylFormular } from "./types.ts";

export default function App() {
  const [favoriter, setFavoriter] = useLocalStorage<number[]>("favoriter", []);
  const [filter, setFilter] = useState<FilterTyp>(tomtFilter);
  // Dag 9 · Prylar som användaren lagt ut sparas i webbläsaren (localStorage) och läggs ihop med de hämtade.
  const [egna, setEgna] = useLocalStorage<Pryl[]>("egnaPrylar", []);
  const { hamtning, forsokIgen } = usePrylar();

  // Gemensamt för alla sidor som behöver prylarna: visa laddar/fel, annars rita sidan med datan.
  function medPrylar(rita: (prylar: Pryl[]) => ReactNode) {
    if (hamtning.status === "laddar") return <Laddar />;
    if (hamtning.status === "fel") {
      return <Felmeddelande meddelande={hamtning.meddelande} onForsokIgen={forsokIgen} />;
    }
    return rita([...hamtning.prylar, ...egna]);
  }

  function startsida(prylar: Pryl[]) {
    const synliga = filtreraPrylar(prylar, filter);
    return (
      <>
        <Filter filter={filter} onChange={setFilter} />
        <p className="antal" aria-live="polite">
          Visar {synliga.length} av {prylar.length} prylar
        </p>
        {synliga.length === 0 ? (
          <p>Inga prylar matchar dina filter.</p>
        ) : (
          <Prylar prylar={synliga} favoriter={favoriter} onToggleFavorit={(id) => setFavoriter(toggleFavorit(favoriter, id))} />
        )}
      </>
    );
  }

  return (
    <LanProvider>
      <Layout antalFavoriter={favoriter.length}>
        <Routes>
          <Route
            path="/"
            element={
              <>
                {medPrylar(startsida)}
                <Lanelista />
              </>
            }
          />
          {/* :id är en parameter. /prylar/3 ger id "3" */}
          <Route path="/prylar/:id" element={medPrylar((prylar) => <PrylSida prylar={prylar} />)} />
          <Route
            path="/ny"
            element={medPrylar((prylar) => (
              <NyPryl onSkapa={(formular: PrylFormular) => setEgna([...egna, tillPryl(formular, nastaId(prylar))])} />
            ))}
          />
          <Route path="/kvitto" element={<Kvitto />} />
          <Route path="/om-oss" element={<OmOss />} />
          {/* * matchar allt som inte matchade något ovan */}
          <Route path="*" element={<HittasInte />} />
        </Routes>
      </Layout>
    </LanProvider>
  );
}
