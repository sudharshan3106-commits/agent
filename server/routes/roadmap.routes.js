const express = require('express');
const router = express.Router();
const roadmapController = require('../controllers/roadmap.controller');
const { requireAuth } = require('../middleware/auth.middleware');

router.get('/', requireAuth, roadmapController.getRoadmap);
router.post('/generate', requireAuth, roadmapController.generateRoadmap);
router.put('/milestones/:id', requireAuth, roadmapController.updateMilestone);

module.exports = router;
