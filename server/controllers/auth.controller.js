const supabase = require('../config/supabase');
const { successResponse, errorResponse } = require('../utils/response');

const register = async (req, res) => {
  const { email, password, fullName } = req.body || {};

  if (!email || !password || !fullName) {
    return errorResponse(res, 'Full name, email, and password are required', 400);
  }

  if (!supabase) {
    return successResponse(res, 'User registered successfully (local sandbox mode)', {
      user: {
        id: `user-${Date.now()}`,
        email,
        user_metadata: { full_name: fullName },
      },
    });
  }

  try {
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: { full_name: fullName },
      },
    });

    if (error) throw error;

    // Create profile
    if (data.user) {
      await supabase.from('profiles').upsert({
        user_id: data.user.id,
        full_name: fullName,
        email,
        profile_completion: 15,
      });
    }

    return successResponse(res, 'User registered successfully', data);
  } catch (error) {
    return errorResponse(res, error.message || 'Registration failed', 400, error);
  }
};

const login = async (req, res) => {
  const { email, password } = req.body || {};

  if (!email || !password) {
    return errorResponse(res, 'Email and password are required', 400);
  }

  if (!supabase) {
    return successResponse(res, 'Login successful (local sandbox mode)', {
      user: {
        id: `user-${Date.now()}`,
        email,
        user_metadata: { full_name: email.split('@')[0] },
      },
      token: 'demo-token-xyz',
    });
  }

  try {
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) throw error;
    return successResponse(res, 'User authenticated successfully', data);
  } catch (error) {
    return errorResponse(res, error.message || 'Authentication failed', 401, error);
  }
};

const logout = async (req, res) => {
  return successResponse(res, 'User session terminated');
};

const getSession = (req, res) => {
  return successResponse(res, 'Active user session', {
    user: req.user || null,
  });
};

module.exports = {
  register,
  login,
  logout,
  getSession,
};
