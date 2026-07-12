const express = require("express");
const router = express.Router();
const {
    createPost,
    getAllPosts,
    getPostById,
    updatePost,
    deletePost
} = require("../controllers/postController");
const validatePost = require("../middleware/validatePost");
// Create Blog
router.post("/", validatePost, createPost);
// Get All Blogs
router.get("/", getAllPosts);
// Get Single Blog
router.get("/:id", getPostById);
// Update Blog
router.put("/:id", updatePost);
// Delete Blog
router.delete("/:id", deletePost);
module.exports = router;