const express = require('express');
const router = express.Router();
const User = require('../models/User');
const { protect } = require('../middleware/authMiddleware');
const { uploadResume, uploadProfilePhoto } = require('../middleware/uploadMiddleware');

// @desc    Get user profile
// @route   GET /api/users/profile
// @access  Private
router.get('/profile', protect, async (req, res) => {
    try {
        const user = await User.findById(req.user._id).select('-password');
        if (user) {
            res.json(user);
        } else {
            res.status(404).json({ message: 'User not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// @desc    Update profile
// @route   PUT /api/users/profile
// @access  Private
router.put('/profile', protect, async (req, res) => {
    try {
        const user = await User.findById(req.user._id);
        if (user) {
            user.name = req.body.name || user.name;
            user.bio = req.body.bio || user.bio;
            if (req.body.skills) {
                user.skills = Array.isArray(req.body.skills) ? req.body.skills : req.body.skills.split(',').map(s => s.trim());
            }
            if (req.body.education) user.education = req.body.education;
            if (req.body.portfolio) user.portfolio = req.body.portfolio;
            
            const updatedUser = await user.save();
            res.json(updatedUser);
        } else {
            res.status(404).json({ message: 'User not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// @desc    Upload Resume
// @route   POST /api/users/resume
// @access  Private
router.post('/resume', protect, (req, res) => {
    uploadResume(req, res, async (err) => {
        if (err) {
            return res.status(400).json({ message: err.message });
        }
        if (!req.file) {
            return res.status(400).json({ message: 'Please upload a file' });
        }

        try {
            const user = await User.findById(req.user._id);
            user.resume = `/uploads/resumes/${req.file.filename}`;
            await user.save();
            res.json({ message: 'Resume uploaded successfully', resume: user.resume });
        } catch (error) {
            res.status(500).json({ message: error.message });
        }
    });
});

// @desc    Upload Profile Photo
// @route   POST /api/users/profile-photo
// @access  Private
router.post('/profile-photo', protect, (req, res) => {
    uploadProfilePhoto(req, res, async (err) => {
        if (err) {
            return res.status(400).json({ message: err.message });
        }
        if (!req.file) {
            return res.status(400).json({ message: 'Please upload an image file' });
        }

        try {
            const user = await User.findById(req.user._id);
            user.profilePhoto = `/uploads/profiles/${req.file.filename}`;
            await user.save();
            res.json({ message: 'Profile photo uploaded successfully', profilePhoto: user.profilePhoto });
        } catch (error) {
            res.status(500).json({ message: error.message });
        }
    });
});

module.exports = router;
