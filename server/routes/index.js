const express = require('express');
const router = express.Router();

const healthRoutes = require('./health.routes');
const authRoutes = require('./auth.routes');
const profileRoutes = require('./profile.routes');
const skillsRoutes = require('./skills.routes');
const roadmapRoutes = require('./roadmap.routes');
const aptitudeRoutes = require('./aptitude.routes');
const assessmentsRoutes = require('./assessments.routes');
const jobsRoutes = require('./jobs.routes');
const interviewRoutes = require('./interview.routes');
const chatbotRoutes = require('./chatbot.routes');

// Route Registrations
router.use('/health', healthRoutes);
router.use('/auth', authRoutes);
router.use('/profile', profileRoutes);
router.use('/skills', skillsRoutes);
router.use('/roadmap', roadmapRoutes);
router.use('/aptitude', aptitudeRoutes);
router.use('/assessments', assessmentsRoutes);
router.use('/jobs', jobsRoutes);
router.use('/interview', interviewRoutes);
router.use('/chatbot', chatbotRoutes);

module.exports = router;
