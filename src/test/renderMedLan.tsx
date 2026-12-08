import type { ReactElement } from "react";
import { render } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { LanProvider } from "../context/LanContext.tsx";

// Rendera en komponent inuti en "låtsas-webbläsare" (MemoryRouter) och LanProvider.
// MemoryRouter behöver ingen riktig adressrad, så den fungerar i tester.
export function renderMedLan(ui: ReactElement, startAdress = "/") {
  return render(
    <MemoryRouter initialEntries={[startAdress]}>
      <LanProvider>{ui}</LanProvider>
    </MemoryRouter>,
  );
}
