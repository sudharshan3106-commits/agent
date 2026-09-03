const express = require('express');
const router = express.Router();
const jobsController = require('../controllers/jobs.controller');
const { requireAuth } = require('../middleware/auth.middleware');

router.get('/recommendations', requireAuth, jobsController.getRecommendedJobs);
router.get('/applications', requireAuth, jobsController.getApplications);
router.post('/applications', requireAuth, jobsController.createApplication);
router.put('/applications/:id/status', requireAuth, jobsController.updateApplicationStatus);

module.exports = router;
