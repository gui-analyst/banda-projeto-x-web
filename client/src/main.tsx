import { createRoot } from "react-dom/client";
import { Router } from "wouter";
import "@fontsource-variable/big-shoulders-display";
import "@fontsource-variable/manrope";
import App from "./App";
import "./index.css";

createRoot(document.getElementById("root")!).render(
  <Router base="/">
    <App />
  </Router>
);
