const express = require('express');
const router = express.Router();
const Message = require('../models/Message');
const { protect } = require('../middleware/authMiddleware');

// @desc    Get messages between two users
// @route   GET /api/messages/:userId
// @access  Private
router.get('/:userId', protect, async (req, res) => {
    try {
        const messages = await Message.find({
            $or: [
                { sender: req.user._id, recipient: req.params.userId },
                { sender: req.params.userId, recipient: req.user._id }
            ]
        }).sort({ createdAt: 1 });
        res.json(messages);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// @desc    Send a message
// @route   POST /api/messages
// @access  Private
router.post('/', protect, async (req, res) => {
    const { recipient, content, jobId } = req.body;
    try {
        const message = new Message({
            sender: req.user._id,
            recipient,
            content,
            job: jobId
        });
        const savedMessage = await message.save();
        
        // Emit via socket io (handled in index.js via app.get('socketio'))
        const io = req.app.get('socketio');
        io.to(recipient).emit('new_message', savedMessage);
        
        res.status(201).json(savedMessage);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

module.exports = router;
