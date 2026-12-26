import type {
  RankedBroker,
  SponsoredPartner,
} from "./types";

/* =========================================================
   COUNTRY PAGES V2
   SHARED DISPLAYED BROKERS
========================================================= */

export function getDisplayedBrokers(
  rankings: RankedBroker[],
  sponsor: SponsoredPartner | null = null,
  limit = 5
) {

  return rankings
    .filter((row) =>
      !sponsor || row.broker.id !== sponsor.broker.id
    )
    .slice(0, limit)
    .map((row, index) => {

      const isSponsored =
        sponsor?.replacesSlug === row.broker.slug;

      const broker =
        isSponsored && sponsor
          ? sponsor.broker
          : row.broker;

      return {
        row,
        broker,
        position: index + 1,
        isSponsored,
        rating: isSponsored
          ? broker.rating
          : row.country_rating ?? broker.rating,
      };

    });

}
