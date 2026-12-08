import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router";
import App from "./App.tsx";
import "./index.css";

// Dag 8 · BrowserRouter läser adressfältet (URL:en) och låter resten av appen veta var vi är.
const rot = document.getElementById("root");
if (!rot) throw new Error("Hittar inte #root i index.html");

createRoot(rot).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>,
);
