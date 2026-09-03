const express = require('express');
const router = express.Router();
const assessmentsController = require('../controllers/assessments.controller');
const { requireAuth } = require('../middleware/auth.middleware');

router.get('/', requireAuth, assessmentsController.getAssessmentsList);
router.get('/:id', requireAuth, assessmentsController.getAssessmentDetails);
router.post('/:id/submit', requireAuth, assessmentsController.submitAssessment);

module.exports = router;
