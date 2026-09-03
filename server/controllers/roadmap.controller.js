const { placeholderResponse } = require('../utils/response');

const getRoadmap = (req, res) => {
  return placeholderResponse(res, 'Learning Roadmap', 'Get personalized milestone-based learning roadmap.');
};

const updateMilestone = (req, res) => {
  return placeholderResponse(res, 'Learning Roadmap', 'Mark roadmap topic or milestone as completed/in-progress.');
};

const generateRoadmap = (req, res) => {
  return placeholderResponse(res, 'Learning Roadmap', 'Generate new tailored learning plan based on career target.');
};

module.exports = {
  getRoadmap,
  updateMilestone,
  generateRoadmap,
};
