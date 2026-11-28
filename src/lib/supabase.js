import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

/**
 * Supabase client instance.
 *
 * NOTE: Supabase project is NOT connected yet.
 * The client is initialized with placeholder values.
 * All data currently comes from mock data in /src/lib/mockData.js.
 * Replace VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY in .env
 * when the Supabase project is ready.
 */
export const supabase = createClient(supabaseUrl, supabaseAnonKey);

/**
 * Check if Supabase is properly configured (not using placeholders).
 * @returns {boolean}
 */
export function isSupabaseConfigured() {
  return (
    supabaseUrl &&
    supabaseAnonKey &&
    !supabaseUrl.includes('placeholder') &&
    !supabaseAnonKey.includes('placeholder')
  );
}
