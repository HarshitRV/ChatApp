const express = require('express');
const router = express.Router();

// GET /app/chat/ -> Renders the join page
router.get('/', (req, res) => {
    res.render('chats/join');
});

// GET /app/chat/status -> Returns server status
router.get('/status', (req, res) => {
    res.status(200).json({
        message: "Server is up and running."
    });
});

// GET /app/chat/room -> Renders the main chat room
router.get('/room', (req, res) => {
    res.render('chats/chat');
});

module.exports = router;
