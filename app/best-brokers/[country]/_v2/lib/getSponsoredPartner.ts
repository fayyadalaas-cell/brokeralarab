import { createClient } from "@/lib/supabase/server";

import type { Broker, RankedBroker, SponsoredPartner } from "./types";

const CAMPAIGN_ENABLED = true;

const CAMPAIGN_END = Date.parse(
  "2027-03-18T00:00:00-04:00"
);

const TARGET_COUNTRIES: Record<string, string> = {
  "saudi-arabia": "capital-com",
  uae: "capital-com",
  qatar: "pepperstone",
};

export async function getSponsoredPartner(
  countrySlug: string,
  rankings: RankedBroker[]
): Promise<SponsoredPartner | null> {
  if (!CAMPAIGN_ENABLED || Date.now() >= CAMPAIGN_END) {
    return null;
  }

  const replaceSlug = TARGET_COUNTRIES[countrySlug];

  if (!replaceSlug) return null;

  const topThree = rankings.slice(0, 3);

  const eligible = topThree.some(
    (row) => row.broker.slug === replaceSlug
  );

  const alreadyShown = topThree.some(
    (row) => row.broker.slug === "pu-prime"
  );

  if (!eligible || alreadyShown) return null;

  const supabase = await createClient();

  const { data, error } = await supabase
    .from("brokers")
    .select(`
      id,
      name,
      slug,
      logo,
      rating,
      is_full_review,
      min_deposit,
      platforms,
      regulation,
      regulation_short,
      best_for,
      pros,
      real_account_url,
      islamic_account,
      arabic_support
    `)
    .eq("id", 36)
    .eq("slug", "pu-prime")
    .maybeSingle();

  if (error) {
    console.error("Country sponsored partner:", error);
    return null;
  }

  if (!data || data.is_full_review !== true) {
    return null;
  }

  return { broker: data as Broker, replacesSlug: replaceSlug };
}
