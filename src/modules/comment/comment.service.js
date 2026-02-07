import { commentModel } from "../../database/model/comment.model.js";
import { Op } from "sequelize";
import { postModel } from "../../database/model/post.model.js";
import { userModel } from "../../database/model/User.model.js";

export const createComments = async (bulkComments) => {
  const comments = await commentModel.bulkCreate(bulkComments);
  return comments;
};

export const updateCommentContent = async (commentId, userId, content) => {
  const comment = await commentModel.findByPk(commentId);
  if (!comment) return null;
  if (comment.userId !== userId) {
    return "not allowed";
  }
  comment.content = content;
  await comment.save();
  return comment;
};

export const findOrCreateComment = async (data) => {
  const { content, userId, postId } = data;
  const [comment, created] = await commentModel.findOrCreate({
    where: { content, userId, postId },
  });
  return { comment, created };
};

export const searchComments = async (word) => {
  const comment = await commentModel.findAndCountAll({
    where: {
      content: {
        [Op.like]: `%${word}%`,
      },
    },
  });
  return comment;
};

export const getNewestCommentsForPost = async (postId) => {
  const comments = await commentModel.findAll({
    where: { postId },
    order: [["createdAt", "DESC"]],
    limit: 3,
  });
  return comments;
};
export const getCommentWithDetails = async (id) => {
  const comment = await commentModel.findByPk(id, {
    include: [{ model: userModel, attributes: ["id", "name", "email"] },
    { model: postModel, attributes: ["id", "title"] },
  ],
  });
  return comment;
};
