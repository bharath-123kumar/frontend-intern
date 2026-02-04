const asyncHandler = require('express-async-handler');
const User = require('../models/User');

// @desc    Get user data
// @route   GET /api/v1/me
// @access  Private
const getMe = asyncHandler(async (req, res) => {
    res.status(200).json(req.user);
});

// @desc    Update user data
// @route   PUT /api/v1/me
// @access  Private
const updateMe = asyncHandler(async (req, res) => {
    const user = await User.findById(req.user.id);

    if (!user) {
        res.status(401);
        throw new Error('User not found');
    }

    const updatedUser = await User.findByIdAndUpdate(req.user.id, req.body, {
        new: true,
    }).select('-password');

    res.status(200).json(updatedUser);
});

module.exports = {
    getMe,
    updateMe,
};
