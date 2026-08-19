import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "@fontsource-variable/geist-mono/wght.css";
import "@fontsource/inter/400.css";
import "@fontsource/inter/700.css";
import { TooltipProvider } from "@/components/ui/tooltip";
import App from "./App.tsx";
import "./style.css";

createRoot(document.getElementById("app")!).render(
  <StrictMode>
    <TooltipProvider>
      <App />
    </TooltipProvider>
  </StrictMode>,
);
