import { Router } from "express";
import {
  createComments,
  updateCommentContent,
  findOrCreateComment,
  searchComments,
  getNewestCommentsForPost,
  getCommentWithDetails,
} from "./comment.service.js";

const router = Router();

router.post("/", async (req, res) => {
  const comments = await createComments(req.body);
  res.json({ message: "Comments created successfully", comments });
});

router.patch("/:commentId", async (req, res) => {
  const { userId, content } = req.body;
  const result = await updateCommentContent(
    req.params.commentId,
    userId,
    content,
  );
  if (result === null) {
    return res.json({ message: "Comment not found" });
  }
  if (result === "not allowed") {
    return res.status(403).json({ message: "Not allowed" });
  }
  res.json({ message: "Comment updated successfully", result });
});

router.post("/find-or-create", async (req, res) => {
  const result = await findOrCreateComment(req.body);
  res.json(result);
});

router.get("/search", async (req, res) => {
  const { word } = req.query;
  const result = await searchComments(word);
  res.json(result);
});

router.get("/newest/:postId", async (req, res) => {
  const comments = await getNewestCommentsForPost(req.params.postId);
  res.json({ comments });
});

router.get("/details/:id", async (req, res) => {
  const comment = await getCommentWithDetails(req.params.id);
  if (!comment) {
    return res.json({ message: "Comment not found" });
  }
  res.json(comment);
});

export default router;
