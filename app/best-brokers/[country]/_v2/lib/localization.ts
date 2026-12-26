export type CountryLanguage = "ar" | "en";

export function tr(language: CountryLanguage, ar: string, en: string) {
  return language === "en" ? en : ar;
}

export function countryPrefix(language: CountryLanguage) {
  return language === "en" ? "/en" : "";
}
