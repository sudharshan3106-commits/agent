const express = require('express');
const router = express.Router();
const chatbotController = require('../controllers/chatbot.controller');
const { requireAuth } = require('../middleware/auth.middleware');

router.post('/message', requireAuth, chatbotController.sendMessage);
router.get('/history', requireAuth, chatbotController.getChatHistory);

module.exports = router;
