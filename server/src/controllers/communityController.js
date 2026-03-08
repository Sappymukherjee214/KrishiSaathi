const Post = require('../models/Post');

exports.getPosts = async (req, res) => {
    try {
        const posts = await Post.find().sort({ createdAt: -1 }).limit(20);
        res.json(posts);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

exports.createPost = async (req, res) => {
    try {
        const { author, title, content, tags } = req.body;
        if (!author || !title || !content) {
            return res.status(400).json({ error: "author, title, and content are required" });
        }
        const post = new Post({ author, title, content, tags: tags || [] });
        await post.save();
        res.status(201).json(post);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};
