import { countryPrefix, type CountryLanguage } from "./localization";
import type {
  Broker,
  BrokerAccount,
} from "./types";

/* =========================================================
   COUNTRY PAGES V2 — ACCOUNT COMPARISON ENGINE
========================================================= */

export type ComparableAccount = {
  broker: Broker;
  account: BrokerAccount;
};

export type ComparisonPair = {
  first: ComparableAccount;
  second: ComparableAccount;
  href: string;
};

export type ComparisonGroup = {
  type: string;
  label: string;
  accounts: ComparableAccount[];
  primaryPairs: ComparisonPair[];
  additionalPairs: ComparisonPair[];
};

/* =========================================================
   EXISTING ACCOUNT COMPARISON RULES
========================================================= */

function normalizeType(
  value: string | null
) {

  return (value ?? "")
    .trim()
    .toLowerCase();

}

function slugify(value: string) {

  return value
    .toLowerCase()
    .trim()
    .replace(/\+/g, "plus")
    .replace(/&/g, "and")
    .replace(/[–—]/g, "-")
    .replace(/\s+/g, "-")
    .replace(/[^\w-]/g, "");

}

/* =========================================================
   ACCOUNT CATEGORY LABELS
========================================================= */

function getCategoryLabel(type: string, language: CountryLanguage) {

  if (language === "en") {
    const labels: Record<string, string> = {
      standard: "Standard accounts", micro: "Micro / Cent accounts", cent: "Cent accounts",
      pro: "Pro accounts", professional: "Professional accounts", raw: "Raw Spread accounts",
      "raw spread": "Raw Spread accounts", ecn: "ECN accounts", zero: "Zero accounts", islamic: "Islamic accounts",
    };
    return labels[type] || `${type} accounts`;
  }
  const labels: Record<string, string> = {
    standard: "حسابات Standard",
    micro: "حسابات Micro / Cent",
    cent: "حسابات Cent",
    pro: "الحسابات الاحترافية Pro",
    professional: "الحسابات الاحترافية",
    raw: "حسابات Raw Spread",
    "raw spread": "حسابات Raw Spread",
    ecn: "حسابات ECN",
    zero: "حسابات Zero",
    islamic: "الحسابات الإسلامية",
  };

  return labels[type] || `حسابات ${type}`;

}

/* =========================================================
   CANONICAL COMPARISON URL
========================================================= */

export function getAccountComparisonHref(
  first: ComparableAccount,
  second: ComparableAccount,
  language: CountryLanguage = "ar"
): string | null {

  if (
    first.broker.id === second.broker.id ||
    first.account.id === second.account.id
  ) {

    return null;

  }

  const firstType = normalizeType(
    first.account.account_type
  );

  const secondType = normalizeType(
    second.account.account_type
  );

  if (
    !firstType ||
    firstType !== secondType
  ) {

    return null;

  }

  if (
    !first.broker.slug ||
    !second.broker.slug ||
    !first.account.account_name ||
    !second.account.account_name
  ) {

    return null;

  }

  const firstAccountSlug = slugify(
    first.account.account_name
  );

  const secondAccountSlug = slugify(
    second.account.account_name
  );

  if (
    !firstAccountSlug ||
    !secondAccountSlug
  ) {

    return null;

  }

  const leftAccount =
    `${first.broker.slug}-${firstAccountSlug}`;

  const rightAccount =
    `${second.broker.slug}-${secondAccountSlug}`;

  const [left, right] = [
    leftAccount,
    rightAccount,
  ].sort((a, b) =>
    a < b ? -1 : a > b ? 1 : 0
  );

  return `${countryPrefix(language)}/compare-accounts/${left}-vs-${right}`;

}

/* =========================================================
   BUILD ACCOUNT GROUPS
========================================================= */

export function buildComparisonGroups(
  brokers: Broker[],
  accounts: BrokerAccount[],
  language: CountryLanguage = "ar"
): ComparisonGroup[] {

  const groups = new Map<
    string,
    ComparableAccount[]
  >();

  const sortedAccounts = [...accounts].sort(
    (a, b) =>
      (a.sort_order ?? 999) -
      (b.sort_order ?? 999)
  );

  for (const broker of brokers) {

    const brokerAccounts = sortedAccounts.filter(
      (account) =>
        Number(account.broker_id) ===
        Number(broker.id)
    );

    for (const account of brokerAccounts) {

      const category = normalizeType(
        account.account_type
      );

      if (
        !category ||
        !account.account_name ||
        !broker.slug
      ) {

        continue;

      }

      const categoryAccounts =
        groups.get(category) || [];

      const existingBroker = categoryAccounts.some(
        (item) =>
          item.broker.id === broker.id
      );

      // One representative account per broker
      // within each account category.

      if (existingBroker) continue;

      categoryAccounts.push({
        broker,
        account,
      });

      groups.set(
        category,
        categoryAccounts
      );

    }

  }

  const result: ComparisonGroup[] = [];

  for (const [
    type,
    categoryAccounts,
  ] of groups.entries()) {

    if (categoryAccounts.length < 2) {

      continue;

    }

    const primaryPairs: ComparisonPair[] = [];
    const additionalPairs: ComparisonPair[] = [];

    for (
      let firstIndex = 0;
      firstIndex < categoryAccounts.length;
      firstIndex++
    ) {

      for (
        let secondIndex = firstIndex + 1;
        secondIndex < categoryAccounts.length;
        secondIndex++
      ) {

        const first =
          categoryAccounts[firstIndex];

        const second =
          categoryAccounts[secondIndex];

        const href = getAccountComparisonHref(
          first,
          second,
          language
        );

        if (!href) continue;

        const pair = {
          first,
          second,
          href,
        };

        if (firstIndex === 0) {

          primaryPairs.push(pair);

        } else {

          additionalPairs.push(pair);

        }

      }

    }

    if (!primaryPairs.length) {

      continue;

    }

    result.push({
      type,
      label: getCategoryLabel(type, language),
      accounts: categoryAccounts,
      primaryPairs,
      additionalPairs,
    });

  }

  const preferredOrder = [
    "standard",
    "micro",
    "cent",
    "raw",
    "raw spread",
    "ecn",
    "pro",
    "professional",
    "zero",
  ];

  function getPriority(type: string) {

    const index =
      preferredOrder.indexOf(type);

    return index === -1 ? 999 : index;

  }

  return result.sort(
    (a, b) =>
      getPriority(a.type) -
      getPriority(b.type)
  );

}
