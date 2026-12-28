export type CountryPage = {
  id: number;
  slug: string;
  country_code: string | null;
  country_name_ar: string;
  country_name_en: string;
  flag_emoji: string | null;
  currency: string | null;
  regulator_name: string | null;
  regulator_url: string | null;
  seo_title: string | null;
  seo_description: string | null;
  last_updated: string | null;
  ar_enabled: boolean | null;
  en_enabled: boolean | null;
};

export type Broker = {
  id: number;
  name: string | null;
  slug: string | null;
  logo: string | null;
  rating: number | null;
  is_full_review: boolean | null;
  min_deposit: number | null;
  platforms: string | null;
  regulation: string | null;
  regulation_short: string | null;
  best_for: string | null;
  pros: string | null;
  real_account_url: string | null;
  islamic_account: string | null;
  arabic_support: string | null;
};

export type RankingRow = {
  id: number;
  rank_position: number;
  country_rating: number | null;
  best_for: string | null;
  local_note: string | null;
  featured: boolean | null;
  brokers: Broker | Broker[] | null;
};

export type RankedBroker = Omit<RankingRow, "brokers"> & {
  broker: Broker;
};

export type BrokerAccount = {
  id: number;
  broker_id: number;
  account_name: string | null;
  spread: string | null;
  commission: string | null;
  commission_en?: string | null;
  min_deposit: string | number | null;
  execution_type: string | null;
  best_for: string | null;
  account_type: string | null;
  spread_avg?: number | null;
  spread_min?: number | null;
  sort_order?: number | null;
};

export type CountryV2Data = {
  page: CountryPage;
  rankings: RankedBroker[];
  accounts: BrokerAccount[];
};

export type SponsoredPartner = {
  broker: Broker;
  replacesSlug: string;
};
