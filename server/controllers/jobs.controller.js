const { placeholderResponse } = require('../utils/response');

const getRecommendedJobs = (req, res) => {
  return placeholderResponse(res, 'Job Matching', 'Get AI matched job opportunities based on skill twin vector similarity.');
};

const getApplications = (req, res) => {
  return placeholderResponse(res, 'Job Applications', 'List tracked job applications and interview stages.');
};

const createApplication = (req, res) => {
  return placeholderResponse(res, 'Job Applications', 'Record new job application.');
};

const updateApplicationStatus = (req, res) => {
  return placeholderResponse(res, 'Job Applications', 'Update application stage (Applied, Screening, Interview, Offer).');
};

module.exports = {
  getRecommendedJobs,
  getApplications,
  createApplication,
  updateApplicationStatus,
};
