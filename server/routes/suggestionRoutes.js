const express = require('express');
const router = express.Router();
const Suggestion = require('../models/Suggestion');
const { protect } = require('../middleware/authMiddleware');

// @desc    Create a suggestion
// @route   POST /api/suggestions
// @access  Public
router.post('/', async (req, res) => {
    try {
        const { title, message, userId } = req.body;
        const suggestion = new Suggestion({
            title,
            message,
            user: userId || null
        });
        const savedSuggestion = await suggestion.save();
        res.status(201).json(savedSuggestion);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

module.exports = router;
