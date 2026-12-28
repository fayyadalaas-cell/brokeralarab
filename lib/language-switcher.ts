"use client";

import { useEffect, useState } from "react";

import {
  STATIC_PAGES,
  STATIC_PAGES_EN,
  TOOL_SLUGS,
} from "@/lib/site-map-data";

import {
  hasEnglishCountryCompanion,
  hasArabicCountryCompanion,
} from "@/app/best-brokers/[country]/_v2/countryRegistry";

const CACHE_TTL = 5 * 60 * 1000;

function normalize(value: string) {
  return value.replace(/\/+$/, "") || "/";
}

function isEnglishPath(value: string) {
  return value === "/en" || value.startsWith("/en/");
}

function toArabic(value: string) {
  return isEnglishPath(value)
    ? normalize(value.slice(3))
    : value;
}

function toEnglish(value: string) {
  return value === "/" ? "/en" : "/en" + value;
}

const englishStatic = new Set(
  STATIC_PAGES_EN.map((item) => normalize("/" + item))
);

const staticPairs = new Set(
  STATIC_PAGES
    .map((item) => normalize("/" + item))
    .filter((item) => englishStatic.has(toEnglish(item)))
);

for (const slug of TOOL_SLUGS) {
  staticPairs.add("/tools/" + slug);
}

function isImmediatePair(arabicPath: string) {
  if (staticPairs.has(arabicPath)) return true;

  const country = arabicPath.match(
    /^\/best-brokers\/([^/]+)$/
  );

  return Boolean(
    country &&
    (
      hasEnglishCountryCompanion(country[1]) ||
      hasArabicCountryCompanion(country[1])
    )
  );
}

let cachedPairs: Set<string> | null = null;
let cachedAt = 0;

let pending: Promise<Set<string>> | null = null;

async function loadPairs(): Promise<Set<string>> {
  if (
    cachedPairs &&
    Date.now() - cachedAt < CACHE_TTL
  ) {
    return cachedPairs;
  }

  if (!pending) {
    pending = fetch("/api/language-paths")
      .then(async (response) => {
        if (!response.ok) {
          throw new Error("Language paths unavailable");
        }

        const result = await response.json();

        if (!Array.isArray(result.paths)) {
          throw new Error("Invalid language paths");
        }

        cachedPairs = new Set<string>(result.paths);
        cachedAt = Date.now();

        return cachedPairs;
      })
      .finally(() => {
        pending = null;
      });
  }

  return pending;
}

export function useLanguageHref(
  pathname: string | null
) {
  const current = normalize(pathname || "/");
  const english = isEnglishPath(current);
  const arabic = toArabic(current);

  const immediate = isImmediatePair(arabic);

  const [pairs, setPairs] =
    useState<Set<string> | null>(cachedPairs);

  const [failed, setFailed] = useState(false);

  useEffect(() => {
    if (immediate) return;

    let active = true;

    loadPairs()
      .then((result) => {
        if (active) {
          setPairs(result);
          setFailed(false);
        }
      })
      .catch(() => {
        if (active) setFailed(true);
      });

    return () => {
      active = false;
    };
  }, [current, immediate]);

  const available =
    immediate || Boolean(pairs?.has(arabic));

  return {
    href: available
      ? english
        ? arabic
        : toEnglish(arabic)
      : english
        ? "/"
        : "/en",

    ready: immediate || pairs !== null || failed,
  };
}
