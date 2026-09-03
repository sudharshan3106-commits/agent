const express = require('express');
const router = express.Router();
const profileController = require('../controllers/profile.controller');
const { requireAuth } = require('../middleware/auth.middleware');

// All profile routes require authenticated user context
router.use(requireAuth);

router.get('/', profileController.getProfile);
router.put('/', profileController.updateProfile);
router.put('/resume', profileController.updateResume);
router.delete('/resume', profileController.deleteResume);

module.exports = router;
