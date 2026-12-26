import type { Broker } from "./types";

/* =========================================================
   COUNTRY PAGES V2 — BROKER LOGO SIZING
========================================================= */

export function getCountryBrokerLogoScale(
  broker: Broker,
  defaultScale = "scale-[1.3]"
): string {

  const identity =
    `${broker.slug || ""} ${broker.name || ""}`
      .toLowerCase();

  /* MULTIBANK LOGO OVERRIDE */

  if (identity.includes("multibank")) {

    return "scale-[1.9]";

  }

  return defaultScale;

}
