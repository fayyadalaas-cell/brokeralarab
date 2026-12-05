import "server-only";

import { createClient } from "@supabase/supabase-js";

export function getCalendarDatabase() {

  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;

  const secretKey = process.env.SUPABASE_SECRET_KEY;

  if (!url || !secretKey) {

    throw new Error(
      "Supabase calendar credentials are missing"
    );

  }

  return createClient(url, secretKey, {

    auth: {
      persistSession: false,
      autoRefreshToken: false,
      detectSessionInUrl: false,
    },

  });

}