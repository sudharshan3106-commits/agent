/**
 * Health Check Controller
 * Confirms that the backend server is running and provides environment information.
 */
const getHealthStatus = (req, res) => {
  return res.status(200).json({
    status: 'ok',
    message: 'AI Skill Twin API is operational',
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
    environment: process.env.NODE_ENV || 'development',
    version: '1.0.0',
    services: {
      server: 'healthy',
      database: process.env.SUPABASE_URL ? 'configured' : 'pending_configuration',
      geminiAI: process.env.GEMINI_API_KEY ? 'configured' : 'pending_configuration',
    },
  });
};

module.exports = {
  getHealthStatus,
};
