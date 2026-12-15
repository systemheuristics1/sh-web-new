import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";
import { applySavedStyle } from "./utils/global/siteStyle";

// Saved colours from the navbar "Style" panel, before first paint
applySavedStyle();

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>
);
