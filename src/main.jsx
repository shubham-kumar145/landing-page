import { StrictMode, useEffect } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";
import { runLoader } from "./loader";
import "./index.css";

let started = false;

// Starts the loading screen once the page is in place (first visit only, see index.html)
function Root() {
  useEffect(() => {
    if (started || !document.documentElement.classList.contains("loading")) return;
    started = true;
    runLoader();
  }, []);
  return <App />;
}

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <Root />
  </StrictMode>
);
