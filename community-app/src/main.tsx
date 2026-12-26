import { createRoot } from "react-dom/client";
import "./sangha-tokens.css";
import "./sangha-shell.css";
import { installSanghaAuth } from "./sangha-auth";
import { App } from "./sangha-app";
import { gazSearch, gazLocate, gazNearest } from "./sangha-gaz";
import { catalogueSearch } from "./sangha-catalogue";
import { SANGHA_PREFS } from "./sangha-store";

installSanghaAuth();

/* for checking in the console: the plan asks these to be reachable there */
Object.assign(window as unknown as Record<string, unknown>, { SANGHA_PREFS, gazSearch, gazNearest, gazLocate, catalogueSearch });

/* no StrictMode: its doubled effects would register every subscription twice */
createRoot(document.getElementById("root")!).render(<App />);

/* the service worker is for installed devices; on localhost it would cache the dev build */
if ("serviceWorker" in navigator && !/^(localhost|127\.0\.0\.1|\[::1\])$/.test(location.hostname)) {
  import("virtual:pwa-register").then(({ registerSW }) => registerSW({ immediate: true })).catch(() => { /* an offline first load has no worker yet */ });
}
