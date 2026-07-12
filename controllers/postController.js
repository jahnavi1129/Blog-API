const posts = require("../data/posts");
// Create Blog
exports.createPost = (req, res) => {

    const { title, content, author, category } = req.body;

    const newPost = {
        id: Date.now(),
        title,
        content,
        author,
        category,
        createdDate: new Date().toLocaleDateString()
    };

    posts.push(newPost);

    res.status(201).json({
        success: true,
        message: "Blog post created successfully",
        post: newPost
    });
};

// Get All Blogs
exports.getAllPosts = (req, res) => {

    res.status(200).json({
        success: true,
        totalPosts: posts.length,
        posts
    });

};

// Get Single Blog
exports.getPostById = (req, res) => {

    const id = Number(req.params.id);

    const post = posts.find((item) => item.id === id);

    if (!post) {
        return res.status(404).json({
            success: false,
            message: "Post not found"
        });
    }

    res.status(200).json({
        success: true,
        post
    });

};
// Update Blog
exports.updatePost = (req, res) => {

    const id = Number(req.params.id);

    const post = posts.find((item) => item.id === id);

    if (!post) {
        return res.status(404).json({
            success: false,
            message: "Post not found"
        });
    }

    const { title, content, author, category } = req.body;

    if (title) post.title = title;
    if (content) post.content = content;
    if (author) post.author = author;
    if (category) post.category = category;

    res.status(200).json({
        success: true,
        message: "Blog updated successfully",
        post
    });

};
// Delete Blog
exports.deletePost = (req, res) => {
    const id = Number(req.params.id);
    const index = posts.findIndex((item) => item.id === id);
    if (index === -1) {
        return res.status(404).json({
            success: false,
            message: "Post not found"
        });
    }
    posts.splice(index, 1);

    res.status(200).json({
        success: true,
        message: "Blog deleted successfully"
    });

};