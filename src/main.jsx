import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import AppleRebrand from "./AppleRebrand.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <AppleRebrand />
  </StrictMode>
);
