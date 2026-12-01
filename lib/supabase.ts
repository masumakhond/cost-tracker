import { createClient, SupabaseClient } from '@supabase/supabase-js';

const supabaseUrl =
  process.env.NEXT_PUBLIC_SUPABASE_URL ||
  'https://qwiecsnziofuigkrxjku.supabase.co';

const supabaseKey =
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ||
  process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ||
  'sb_publishable_UR3C04Tfub9_awDWH5vJWw_V4cdS9Cv';

export const isCloudEnabled = Boolean(
  supabaseUrl &&
    supabaseKey &&
    supabaseUrl.startsWith('https://') &&
    !supabaseUrl.includes('placeholder')
);

let clientInstance: SupabaseClient | null = null;

/**
 * Returns a shared Supabase browser client so Expenses and Loans share one
 * Realtime WebSocket connection without spawning duplicate GoTrue/socket clients.
 */
export function getSupabaseClient(): SupabaseClient | null {
  if (!isCloudEnabled) return null;
  if (!clientInstance) {
    clientInstance = createClient(supabaseUrl, supabaseKey, {
      realtime: {
        params: {
          eventsPerSecond: 10,
        },
      },
    });
  }
  return clientInstance;
}
