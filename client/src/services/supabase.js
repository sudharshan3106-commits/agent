import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || '';
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || '';

export const isSupabaseConfigured = Boolean(
  supabaseUrl &&
  supabaseAnonKey &&
  !supabaseUrl.includes('your-project') &&
  !supabaseAnonKey.includes('your_supabase')
);

export let supabase = null;

if (isSupabaseConfigured) {
  try {
    supabase = createClient(supabaseUrl, supabaseAnonKey, {
      auth: {
        autoRefreshToken: true,
        persistSession: true,
        detectSessionInUrl: true,
      },
    });
    console.log('[Supabase Client] Connected to cloud instance');
  } catch (err) {
    console.warn('[Supabase Client] Initialization error:', err.message);
  }
} else {
  // If credentials are mock/default, create client with standard structure if url starts with https
  if (supabaseUrl && supabaseAnonKey && supabaseUrl.startsWith('https://')) {
    try {
      supabase = createClient(supabaseUrl, supabaseAnonKey);
    } catch {
      supabase = null;
    }
  }
  console.log('[Supabase Client] Operating in local secure sandbox mode.');
}

export default supabase;
