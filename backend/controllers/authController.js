const User = require('../models/User');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

// 1. SIGNUP CONTROLLER
exports.signup = async (req, res) => {
  try {
    const { username, email, password } = req.body;
    let user = await User.findOne({ email });
    if (user) return res.status(400).json({ message: 'User already exists' });

    user = await User.findOne({ username });
    if (user) return res.status(400).json({ message: 'Username taken' });

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // FIXED: Let the schema handle default arrays natively
    user = new User({ username, email, password: hashedPassword });
    await user.save();

    const token = jwt.sign({ id: user._id, username: user.username }, process.env.JWT_SECRET, { expiresIn: '7d' });
    res.status(201).json({ token, user: { id: user._id, username, email, following: [] } });
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
};

// 2. LOGIN CONTROLLER
exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ message: 'Invalid credentials' });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).json({ message: 'Invalid credentials' });

    const token = jwt.sign({ id: user._id, username: user.username }, process.env.JWT_SECRET, { expiresIn: '7d' });
    res.json({ token, user: { id: user._id, username: user.username, email, following: user.following || [] } });
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
};

// 3. GET CURRENT USER PROFILE
exports.getMe = async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select('-password');
    if (!user) {
      return res.status(404).json({ message: 'User profile not found' });
    }
    res.json(user);
  } catch (err) {
    res.status(500).json({ message: 'Server error retrieving profile' });
  }
};

// 4. TOGGLE FOLLOW/UNFOLLOW CONTROLLER
exports.toggleFollow = async (req, res) => {
  try {
    const userToFollow = await User.findOne({ username: req.params.username });
    const currentUser = await User.findById(req.user.id);

    if (!userToFollow) {
      return res.status(404).json({ message: 'Target profile user not found' });
    }
    if (userToFollow.username === currentUser.username) {
      return res.status(400).json({ message: 'You cannot follow your own profile' });
    }

    if (!currentUser.following) {
      currentUser.following = [];
    }

    const isFollowing = currentUser.following.includes(userToFollow.username);

    if (isFollowing) {
      currentUser.following = currentUser.following.filter((name) => name !== userToFollow.username);
    } else {
      currentUser.following.push(userToFollow.username);
    }

    await currentUser.save();
    res.json({ following: currentUser.following });
  } catch (err) {
    res.status(500).json({ message: 'Server error processing follow status' });
  }
};