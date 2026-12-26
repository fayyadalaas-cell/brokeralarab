import { countryPrefix, tr, type CountryLanguage } from "./localization";
import type { Broker, BrokerAccount } from "./types";

export function brokerHref(broker: Broker, language: CountryLanguage = "ar") {
  return broker.slug
    ? `${countryPrefix(language)}/brokers/${broker.slug}`
    : `${countryPrefix(language)}/brokers`;
}

export function realHref(broker: Broker, language: CountryLanguage = "ar") {
  if (broker.slug && broker.real_account_url) {
    return `/go/${broker.slug}?type=real&source=country-page${language === "en" ? "-en" : ""}`;
  }

  return brokerHref(broker, language);
}

export function accountHref(
  broker: Broker,
  account: BrokerAccount
) {
  if (!broker.slug || !account.account_name) {
    return brokerHref(broker);
  }

  const slug = account.account_name
    .trim()
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/\+/g, "plus")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

  return slug
    ? `/brokers/${broker.slug}/accounts/${slug}`
    : brokerHref(broker);
}

export function formatRating(
  value: number | null | undefined
) {
  if (value === null || value === undefined) return "—";

  const rating = Number(value);

  return Number.isFinite(rating)
    ? rating.toFixed(2)
    : "—";
}

export function formatDeposit(
  value: string | number | null | undefined,
  language: CountryLanguage = "ar"
) {
  if (value === null || value === undefined) return tr(language, "غير محدد", "Not specified");

  return typeof value === "number"
    ? `$${value}`
    : value.trim() || tr(language, "غير محدد", "Not specified");
}

export function formatSpread(account: BrokerAccount, language: CountryLanguage = "ar") {
  if (account.spread?.trim()) {
    return account.spread.trim();
  }

  if (
    account.spread_min !== null &&
    account.spread_min !== undefined
  ) {
    return language === "en" ? `From ${account.spread_min} pips` : `من ${account.spread_min} نقطة`;
  }

  return tr(language, "غير محدد", "Not specified");
}

export function formatIslamicAccount(
  value: string | null,
  language: CountryLanguage = "ar"
) {
  const normalized = value?.trim().toLowerCase();

  if (language === "en" && normalized === "متاح") return "Available";
  if (language === "en" && normalized === "غير متاح") return "Unavailable";
  if (language === "en" && normalized === "غير محدد") return "Not specified";

  if (!normalized) return tr(language, "غير محدد", "Not specified");

  if (
    ["yes", "true", "available", "supported"].includes(normalized)
  ) {
    return tr(language, "متاح", "Available");
  }

  if (
    ["no", "false", "unavailable", "not available"].includes(normalized)
  ) {
    return tr(language, "غير متاح", "Unavailable");
  }

  return value;
}

export function selectComparableAccounts(
  accounts: BrokerAccount[],
  brokerId: number
): BrokerAccount[] {
  const rows = accounts.filter(
    (account) =>
      Number(account.broker_id) === Number(brokerId)
  );

  if (!rows.length) return [];

  const standard =
    rows.find(
      (account) =>
        account.account_name?.trim().toLowerCase() === "standard"
    ) ||
    rows.find((account) =>
      `${account.account_name || ""} ${account.account_type || ""}`
        .toLowerCase()
        .includes("standard")
    ) ||
    rows[0];

  const professional = rows.find(
    (account) =>
      account.id !== standard.id &&
      /\b(raw|pro|professional|zero|ecn|razor)\b/i.test(
        `${account.account_name || ""} ${account.account_type || ""}`
      )
  );

  return professional
    ? [standard, professional]
    : [standard];
}
