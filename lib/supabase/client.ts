import { createClient, type SupabaseClient } from "@supabase/supabase-js";

/**
 * Read-only Supabase client using the public anon key. All tables are
 * protected by Row Level Security policies that only allow SELECT on
 * published rows (see supabase/migrations). The service-role key must never
 * be used here or anywhere in the frontend.
 */
let client: SupabaseClient | null | undefined;

export function getSupabase(): SupabaseClient | null {
  if (client !== undefined) return client;
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  client = url && anonKey ? createClient(url, anonKey, { auth: { persistSession: false } }) : null;
  return client;
}

export function isSupabaseConfigured(): boolean {
  return getSupabase() !== null;
}
