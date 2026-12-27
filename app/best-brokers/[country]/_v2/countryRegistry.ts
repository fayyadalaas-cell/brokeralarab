/* =========================================================
   COUNTRY PAGES V2 — ACTIVATION REGISTRY
========================================================= */

const V2_COUNTRIES = new Set<string>([
  "algeria",
  "syria",
  "saudi-arabia",
  "kuwait",
  "qatar",
  "uae",
  "oman",
  "bahrain",
  "egypt",
  "jordan",
  "iraq",
  "yemen",
  "lebanon",
  "libya",
  "palestine",
]);

export function isCountryV2Enabled(country: string): boolean {
  return V2_COUNTRIES.has(country);
}

// Searchable English companions to Arabic-market pages. This allowlist does
// not change country_pages.en_enabled or the English navigation.
const ENGLISH_COUNTRY_COMPANIONS = new Set<string>(["algeria", "syria", "saudi-arabia", "uae", "kuwait", "qatar", "oman", "bahrain", "egypt", "jordan", "iraq", "yemen", "lebanon", "libya", "palestine"]);
export function hasEnglishCountryCompanion(slug: string) {
  return ENGLISH_COUNTRY_COMPANIONS.has(slug);
}
