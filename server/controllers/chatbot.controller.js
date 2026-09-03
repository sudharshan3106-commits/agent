const { placeholderResponse } = require('../utils/response');

const sendMessage = (req, res) => {
  const { message } = req.body || {};
  return placeholderResponse(res, 'AI Career Mentor Chatbot', 'Career mentor chat processing.', {
    userMessage: message || '',
    reply: 'Hello! I am your AI Career Mentor. In the upcoming AI Integration phase, I will analyze your Skill Twin profile and provide personalized career, resume, and study recommendations.',
  });
};

const getChatHistory = (req, res) => {
  return placeholderResponse(res, 'AI Career Mentor Chatbot', 'Fetch previous career mentor conversations.', {
    history: [],
  });
};

module.exports = {
  sendMessage,
  getChatHistory,
};
