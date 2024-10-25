import React from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
import { BrowserRouter } from "react-router-dom";
import { LanguageProvider } from "./LanguageContext";
import ScrollToTop from "./components/ScrollToTop";

import "./index.css";

const rootElement = document.getElementById("root");

if (rootElement) {
  const root = createRoot(rootElement);
  root.render(
    <React.StrictMode>
      <BrowserRouter>
        <LanguageProvider>
          <ScrollToTop />
          <App />
        </LanguageProvider>
      </BrowserRouter>
    </React.StrictMode>
  );
}
