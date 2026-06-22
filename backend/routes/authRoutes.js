const express = require('express');
const router = express.Router();
const { signup, login, getMe, toggleFollow } = require('../controllers/authController');
const auth = require('../middleware/auth');

// Post entry parameters
router.post('/signup', signup);
router.post('/login', login);

// Move the profile matching route here
router.get('/me', auth, getMe);
router.put('/:username/follow', auth, toggleFollow);

module.exports = router;