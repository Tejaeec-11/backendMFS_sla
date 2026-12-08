
import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
// Concepts covered: useState, useEffect, useRef, useMemo, useCallback, React.memo, setInterval, clearInterval, padStart, conditional rendering, props, map.

// Important: The interval is created inside useEffect and cleared during cleanup. This prevents multiple intervals from running simultaneously.
