import React from "react";
import ReactDOM from "react-dom/client";
import Overlay from "./components/Overlay";
import { AppProvider, ThemeProvider } from "./contexts";
import "./global.css";
import AppRoutes from "./routes";

// Check if running in Tauri (not browser)
const isTauri = typeof window !== 'undefined' && '__TAURI__' in window;

let windowLabel = "main";
let monitorIndex = 0;

if (isTauri) {
  const { getCurrentWindow } = await import("@tauri-apps/api/window");
  const currentWindow = getCurrentWindow();
  windowLabel = currentWindow.label;

  // Render different components based on window label
  if (windowLabel.startsWith("capture-overlay-")) {
    monitorIndex = parseInt(windowLabel.split("-")[2], 10) || 0;
    // Render overlay without providers
    ReactDOM.createRoot(document.getElementById("root") as HTMLElement).render(
      <React.StrictMode>
        <Overlay monitorIndex={monitorIndex} />
      </React.StrictMode>
    );
  } else {
    ReactDOM.createRoot(document.getElementById("root") as HTMLElement).render(
      <React.StrictMode>
        <ThemeProvider>
          <AppProvider>
            <AppRoutes />
          </AppProvider>
        </ThemeProvider>
      </React.StrictMode>
    );
  }
} else {
  // Browser mode - just render the app
  ReactDOM.createRoot(document.getElementById("root") as HTMLElement).render(
    <React.StrictMode>
      <ThemeProvider>
        <AppProvider>
          <AppRoutes />
        </AppProvider>
      </ThemeProvider>
    </React.StrictMode>
  );
}
