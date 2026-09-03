const express = require('express');
const router = express.Router();
const aptitudeController = require('../controllers/aptitude.controller');
const { requireAuth } = require('../middleware/auth.middleware');

router.get('/overview', requireAuth, aptitudeController.getAptitudeOverview);
router.get('/adaptive-test', requireAuth, aptitudeController.getAdaptiveTest);
router.post('/submit-test', requireAuth, aptitudeController.submitTest);

module.exports = router;
