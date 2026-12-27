import { createRoot } from "react-dom/client";
import App from "./App";
import "./index.css";
import { startSiteEdits } from "./lib/site-edits";

startSiteEdits();

// Dopo una nuova pubblicazione i file del sito cambiano nome: se la pagina era aperta su una
// versione vecchia e non trova un pezzo, si ricarica (una volta sola) invece di bloccarsi
window.addEventListener("vite:preloadError", (e) => {
  if (sessionStorage.getItem("reloaded-for-update")) return;
  sessionStorage.setItem("reloaded-for-update", "1");
  e.preventDefault();
  window.location.reload();
});
window.addEventListener("load", () => setTimeout(() => sessionStorage.removeItem("reloaded-for-update"), 10_000));

createRoot(document.getElementById("root")!).render(<App />);
