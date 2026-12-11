import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "@fontsource/gloock/400.css";
import "@fontsource/ibm-plex-mono/400.css";
import "@fontsource/ibm-plex-mono/500.css";
import "@fontsource-variable/instrument-sans/index.css";
import "@fontsource/reenie-beanie/400.css";
import "./styles.css";
import App from "./App.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>
);
