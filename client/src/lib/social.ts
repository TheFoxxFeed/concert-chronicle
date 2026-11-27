import { createClient, type Session } from "@supabase/supabase-js";
import { useEffect, useState } from "react";
import type { Concert } from "./mockData";

export const social = createClient("https://vmjpsejmlsjzexfchxxp.supabase.co", "sb_publishable_TIXMRjwzLjgSd_Tw_ks_cQ_1yWDSHfI");

export function useSocialSession() {
  const [session, setSession] = useState<Session | null | undefined>(undefined);
  useEffect(() => {
    const { data: { subscription } } = social.auth.onAuthStateChange((_event, next) => setSession(next));
    return () => subscription.unsubscribe();
  }, []);
  return session;
}

export async function sharedShowId(concert: Concert) {
  const parts = [concert.artist, concert.venue, concert.city, concert.date]
    .map(value => value.normalize("NFKC").toLowerCase().trim().replace(/\s+/g, " "));
  const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(JSON.stringify(parts)));
  return Array.from(new Uint8Array(digest), value => value.toString(16).padStart(2, "0")).join("");
}

export function messageFor(error: unknown) {
  return error instanceof Error ? error.message : "Could not complete that request. Please try again.";
}
