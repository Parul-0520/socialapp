const Post = require('../models/Post');

exports.createPost = async (req, res) => {
  try {
    const { text, image } = req.body;
    if (!text && !image) return res.status(400).json({ message: 'Post content cannot be empty' });

    const newPost = new Post({
      userId: req.user.id,
      username: req.user.username,
      text,
      image
    });

    const post = await newPost.save();
    res.status(201).json(post);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
};

exports.getPosts = async (req, res) => {
  try {
    // Collect pagination configuration params from url query strings or assign standard fallbacks
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 5; 
    const skipIndex = (page - 1) * limit;

    // Process optimized chunk query fetch execution from MongoDB Atlas instance
    const posts = await Post.find()
      .sort({ createdAt: -1 })
      .skip(skipIndex)
      .limit(limit);

    res.json(posts);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
};

exports.likePost = async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);
    if (!post) return res.status(404).json({ message: 'Post not found' });

    const alreadyLiked = post.likes.find(like => like.userId.toString() === req.user.id);

    if (alreadyLiked) {
      post.likes = post.likes.filter(like => like.userId.toString() !== req.user.id);
    } else {
      post.likes.push({ userId: req.user.id, username: req.user.username });
    }

    await post.save();
    res.json(post);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
};

exports.commentPost = async (req, res) => {
  try {
    const { text } = req.body;
    if (!text) return res.status(400).json({ message: 'Comment text required' });

    const post = await Post.findById(req.params.id);
    if (!post) return res.status(404).json({ message: 'Post not found' });

    post.comments.push({
      userId: req.user.id,
      username: req.user.username,
      text
    });

    await post.save();
    res.json(post);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
};