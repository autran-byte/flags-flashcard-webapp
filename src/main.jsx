import React from "react";
import { createRoot } from "react-dom/client";
import FlagFlashcardGame from "./App.jsx";
import "./styles.css";

createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <FlagFlashcardGame />
  </React.StrictMode>
);

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("/sw.js").catch(() => {
      // Service worker registration is optional; the app still works online.
    });
  });
}
