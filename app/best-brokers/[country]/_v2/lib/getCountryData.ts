import { hasArabicCountryCompanion } from "../countryRegistry";
import { cache } from "react";
import { createClient } from "@/lib/supabase/server";

import type {
  CountryPage,
  RankingRow,
  RankedBroker,
  BrokerAccount,
  CountryV2Data,
} from "./types";

/* =========================================================
   COUNTRY PAGES V2 — DATA LOADER
========================================================= */

export const getCountryV2Data = cache(
  async (slug: string): Promise<CountryV2Data | null> => {
    const supabase = await createClient();

    const { data: country, error: countryError } = await supabase
      .from("country_pages")
      .select("*")
      .eq("slug", slug)
      .eq(hasArabicCountryCompanion(slug) ? "en_enabled" : "ar_enabled", true)
      .maybeSingle();

    if (countryError) {
      throw new Error(
        `Country V2 data error: ${countryError.message}`
      );
    }

    if (!country) {
      return null;
    }

    const page = country as CountryPage;

    const { data: rankingData, error: rankingError } = await supabase
      .from("country_broker_rankings")
      .select(`
        id,
        rank_position,
        country_rating,
        best_for,
        local_note,
        featured,
        brokers (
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
        )
      `)
      .eq("country_id", page.id)
      .order("rank_position", { ascending: true });

    if (rankingError) {
      throw new Error(
        `Country V2 ranking error: ${rankingError.message}`
      );
    }

    const rows = (rankingData || []) as RankingRow[];

    const rankings: RankedBroker[] = rows.flatMap((row) => {
      const broker = Array.isArray(row.brokers)
        ? row.brokers[0]
        : row.brokers;

      if (!broker || broker.is_full_review !== true) {
        return [];
      }

      const { brokers, ...ranking } = row;

      return [
        {
          ...ranking,
          broker,
        },
      ];
    });

    const brokerIds = [
      ...new Set(rankings.map((row) => row.broker.id)),
    ];

    let accounts: BrokerAccount[] = [];

    if (brokerIds.length > 0) {
      const {
        data: accountData,
        error: accountError,
      } = await supabase
        .from("broker_accounts")
        .select("*")
        .in("broker_id", brokerIds)
        .order("broker_id", { ascending: true })
        .order("sort_order", {
          ascending: true,
          nullsFirst: false,
        });

      if (accountError) {
        throw new Error(
          `Country V2 account error: ${accountError.message}`
        );
      }

      accounts = (accountData || []) as BrokerAccount[];
    }

    return {
      page,
      rankings,
      accounts,
    };
  }
);
