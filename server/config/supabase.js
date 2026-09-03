const { createClient } = require('@supabase/supabase-js');
const config = require('./env');

let supabase = null;

// Initialize Supabase admin client if credentials are provided
if (config.supabase.url && config.supabase.serviceRoleKey) {
  try {
    supabase = createClient(config.supabase.url, config.supabase.serviceRoleKey, {
      auth: {
        autoRefreshToken: false,
        persistSession: false,
      },
    });
    console.log('[Supabase] Client initialized successfully (Server Service Role)');
  } catch (error) {
    console.warn('[Supabase] Warning initializing client:', error.message);
  }
} else {
  console.log('[Supabase] Credentials not set. Running in development placeholder mode.');
}

module.exports = supabase;
