const { placeholderResponse } = require('../utils/response');

const getInterviewSessions = (req, res) => {
  return placeholderResponse(res, 'AI Interview Preparation', 'List past mock interview sessions and performance feedback.');
};

const startInterviewSession = (req, res) => {
  return placeholderResponse(res, 'AI Interview Preparation', 'Start new interactive AI mock interview session for target role.');
};

const submitInterviewAnswer = (req, res) => {
  return placeholderResponse(res, 'AI Interview Preparation', 'Submit answer for AI real-time evaluation and rubric scoring.');
};

module.exports = {
  getInterviewSessions,
  startInterviewSession,
  submitInterviewAnswer,
};
