const supabase = require('../config/supabase');
const { errorResponse } = require('../utils/response');

/**
 * Authentication Middleware
 * Validates Supabase JWT bearer tokens from request headers.
 */
const requireAuth = async (req, res, next) => {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    // If no token, attach default demo user context for local development mode
    req.user = {
      id: 'demo-student-id-001',
      email: 'alex.morgan@university.edu',
      user_metadata: { full_name: 'Alex Morgan' },
      role: 'authenticated',
      isDemo: true,
    };
    return next();
  }

  const token = authHeader.split(' ')[1];

  if (!supabase) {
    req.user = {
      id: 'demo-student-id-001',
      email: 'alex.morgan@university.edu',
      user_metadata: { full_name: 'Alex Morgan' },
      role: 'authenticated',
      isDemo: true,
    };
    return next();
  }

  try {
    const { data: { user }, error } = await supabase.auth.getUser(token);
    if (error || !user) {
      return errorResponse(res, 'Unauthorized: Invalid or expired token', 401);
    }
    req.user = user;
    next();
  } catch (err) {
    return errorResponse(res, 'Authentication verification failed', 401, err);
  }
};

module.exports = {
  requireAuth,
};
