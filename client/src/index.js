// client/src/index.js
import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import { BrowserRouter as Router } from "react-router-dom";  // ✅ wrap App in Router

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <React.StrictMode>
    <Router> {/* ✅ Router should be here ONLY */}
      <App />
    </Router>
  </React.StrictMode>
);
