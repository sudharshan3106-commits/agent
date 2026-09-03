const { placeholderResponse } = require('../utils/response');

const getAptitudeOverview = (req, res) => {
  return placeholderResponse(res, 'Aptitude Training', 'Get aptitude performance, section breakdown, and speed analytics.');
};

const getAdaptiveTest = (req, res) => {
  return placeholderResponse(res, 'Aptitude Training', 'Generate dynamic adaptive aptitude test questions.');
};

const submitTest = (req, res) => {
  return placeholderResponse(res, 'Aptitude Training', 'Score submitted aptitude test and update student skill twin metrics.');
};

module.exports = {
  getAptitudeOverview,
  getAdaptiveTest,
  submitTest,
};
