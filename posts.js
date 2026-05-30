const router = require("express").Router();
const Post = require("../models/Post");

// CREATE POST
router.post("/", async (req, res) => {
  const post = new Post(req.body);

  await post.save();

  res.json(post);
});

// GET ALL POSTS
router.get("/", async (req, res) => {
  const posts = await Post.find();

  res.json(posts);
});

// UPDATE POST
router.put("/:id", async (req, res) => {
  await Post.findByIdAndUpdate(
    req.params.id,
    req.body
  );

  res.send("Post Updated");
});

// DELETE POST
router.delete("/:id", async (req, res) => {
  await Post.findByIdAndDelete(req.params.id);

  res.send("Post Deleted");
});

module.exports = router;