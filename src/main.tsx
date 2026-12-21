import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { StoneHouseScrollHero } from "../components/stone-house-scroll-hero";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <StoneHouseScrollHero />
  </StrictMode>,
);
