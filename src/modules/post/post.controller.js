import { Router } from "express";
import { createPost, deletePost, getPosts,getPostsWithCC } from "./post.service.js";

const router = Router();
router.post("/", async (req, res) => {
  const post = await createPost(req.body);
  res.json({ message: "post created successfully" });
});

router.delete("/:id", async (req, res) => {
  const result = await deletePost(req.params.id, req.body.userId);
  if (result === null) {
    return res.json({ message: "Post not found" });
  }

  if (result === "not allowed") {
    return res.status(403).json({ message: "Not allowed" });
  }

  res.json({ message: "Post deleted successfully" });
});

router.get("/", async (req, res) => {
  const posts = await getPosts();
  res.json({ posts });
});

router.get("/comments-count", async (req, res) => {
  const posts = await getPostsWithCC();
  res.json({ posts });
});
export default router;
