const express = require('express');
const router = express.Router();
const skillsController = require('../controllers/skills.controller');
const { requireAuth } = require('../middleware/auth.middleware');

router.get('/twin', requireAuth, skillsController.getSkillTwin);
router.get('/gaps', requireAuth, skillsController.getSkillGaps);
router.put('/', requireAuth, skillsController.updateSkills);
router.get('/job-readiness', requireAuth, skillsController.getJobReadiness);

module.exports = router;
