import React from "react";
import ReactDOM from "react-dom/client";
import App from "./app/App";

// ✅ keep this, but we’ll guard it
try {
  await import("./bootstrap/initLanguages");
} catch (e) {
  console.error("Bootstrap failed:", e);
}

import "./styles.css";

const root = document.getElementById("root");

if (!root) {
  throw new Error("Root element not found");
}

ReactDOM.createRoot(root).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);