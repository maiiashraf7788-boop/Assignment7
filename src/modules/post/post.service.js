import { Sequelize } from "sequelize";
import { commentModel } from "../../database/model/comment.model.js";
import { postModel } from "../../database/model/post.model.js";
import { userModel } from "../../database/model/User.model.js";

export const createPost = async (data) => {
  const { title, content, userId } = data;
  const post = new postModel({
    title,
    content,
    userId,
  });
  await post.save();
  return post;
};

export const deletePost = async (postId, userId) => {
  const post = await postModel.findByPk(postId);
  if (!post) return null;
  if (post.userId !== userId) {
    return "not allowed";
  }

  await post.destroy();
  return true;
};

export const getPosts = async () => {
  const posts = await postModel.findAll({
    attributes: ["id", "title"],
    include: [
      { model: userModel, attributes: ["id", "name"] },
      {
        model: commentModel,
        attributes: ["id", "content"],
      },
    ],
  });

  return posts;
};

export const getPostsWithCC = async () => {
  const posts = await postModel.findAll({
    attributes: [
      "id",
      "title",
      [Sequelize.fn("COUNT", Sequelize.col("comments.id")), "commentsCount"],
    ],
    include: [
      {
        model: commentModel,
        attributes: [],
      },
    ],
    group: ["post.id", "post.title"],
  });
};