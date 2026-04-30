import React from "react";
import ReactDOM from "react-dom/client";
import { DeckApp } from "./deck";
import "./styles.css";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <DeckApp />
  </React.StrictMode>,
);
