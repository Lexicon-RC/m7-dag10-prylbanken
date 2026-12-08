import { render } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import App from "../App.tsx";

// Rendera hela appen på en viss adress, utan riktig webbläsare.
export function renderApp(startAdress = "/") {
  return render(
    <MemoryRouter initialEntries={[startAdress]}>
      <App />
    </MemoryRouter>,
  );
}
