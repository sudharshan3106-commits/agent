const express = require('express');
const router = express.Router();
const interviewController = require('../controllers/interview.controller');
const { requireAuth } = require('../middleware/auth.middleware');

router.get('/sessions', requireAuth, interviewController.getInterviewSessions);
router.post('/start', requireAuth, interviewController.startInterviewSession);
router.post('/submit-answer', requireAuth, interviewController.submitInterviewAnswer);

module.exports = router;
