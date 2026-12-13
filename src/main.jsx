import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
// sidebar Provider
import SidebarProvider from "./contexts/SidebarContext.jsx";

createRoot(document.getElementById("root")).render(
  <SidebarProvider>
    <StrictMode>
      <App />
    </StrictMode>
  </SidebarProvider>
);
