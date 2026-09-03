/**
 * Supabase Service (Placeholder / Data Access Layer)
 */
const supabase = require('../config/supabase');

const getUserProfile = async (userId) => {
  if (!supabase) {
    return { isMock: true, userId, note: 'Database connection will be configured in future phase' };
  }
  const { data, error } = await supabase.from('profiles').select('*').eq('id', userId).single();
  if (error) throw error;
  return data;
};

module.exports = {
  getUserProfile,
};
