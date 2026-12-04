import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { hydrate } from "./features/humanity-crossing/state/store";
import { registerServiceWorker } from "./lib/offline/sw-register";
import HumanityCrossing from "./features/humanity-crossing/HumanityCrossing";
import { ErrorBoundary } from "./features/humanity-crossing/components/ErrorBoundary";

registerServiceWorker();

// Restore saved progress from IndexedDB before the first render, so a refresh
// (online or offline) comes back exactly where the visitor was.
hydrate().finally(() => {
  createRoot(document.getElementById("root")).render(
    <StrictMode>
      <ErrorBoundary>
        <HumanityCrossing />
      </ErrorBoundary>
    </StrictMode>,
  );
});
