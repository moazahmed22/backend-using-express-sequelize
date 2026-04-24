import { Op } from "sequelize";
import commentModel from "../../DB/models/comment.model.js";
import userModel from "../../DB/models/user.model.js";
import postModel from "../../DB/models/post.model.js";

// API to get all comments
const getAllcomments = async (req, res, next) => {
  try {
    const comments = await commentModel.findAll();
    return res.status(200).json({ message: "success", comments });
  } catch (error) {
    return res
      .status(400)
      .json({ errorMessage: error.message, stack: error.stack });
  }
};

// create bulk of comment
const createComments = async (req, res, next) => {
  const { comments } = req.body;
  try {
    const result = await commentModel.bulkCreate(comments);
    return res.status(200).json({ message: "comments created.", result });
  } catch (error) {
    return res
      .status(400)
      .json({ errorMessage: error.message, stack: error.stack });
  }
};

// update a comment using the commentId and check for userId
const updateComment = async (req, res, next) => {
  const commentId = req.params.commentId;
  const { userId, content } = req.body;
  try {
    const foundComment = await commentModel.findByPk(commentId);
    if (!foundComment) {
      return res.status(404).json({ message: "comment not found" });
    } else {
      if (foundComment.userId !== userId) {
        return res
          .status(400)
          .json({ message: "You are not authorized to update this comment." });
      }
    }
    const result = await commentModel.update(
      { content },
      { where: { id: commentId } },
    );
    return res.status(200).json({ message: "comment updated." });
  } catch (error) {
    return res
      .status(400)
      .json({ errorMessage: error.message, stack: error.stack });
  }
};

// API to create or update user by id
const findOrCreateComment = async (req, res, next) => {
  try {
    const { content, postId, userId } = req.body;
    const [comment, created] = await commentModel.findOrCreate({
      where: { content, postId, userId },
    });

    if (created) {
      return res.status(200).json({ comment, created });
    } else {
      return res.status(200).json({ comment, created });
    }
  } catch (error) {
    return res
      .status(400)
      .json({ errorMessage: error.message, stack: error.stack });
  }
};

// API to get comments that contains a search param and return count
const searchComment = async (req, res, next) => {
  try {
    const searchParams = req.query.word;

    if (!searchParams || searchParams.trim() === "") {
      return res.status(400).json({ message: "Search term is required" });
    }

    const comments = await commentModel.findAll({
      where: {
        content: {
          [Op.like]: `%${searchParams}%`,
        },
      },
    });
    return comments.length > 0
      ? res.status(200).json({
          message: "success",
          comments,
          count: comments.length,
        })
      : res.status(404).json({ message: "no comment found", comments });
  } catch (error) {
    return res
      .status(400)
      .json({ errorMessage: error.message, stack: error.stack });
  }
};

// API to get the 3 most recent comments for a specific post, ordered by creation date.
const getRecentComments = async (req, res, next) => {
  try {
    const postId = req.params.postId;

    if (!postId || postId.trim() === "") {
      return res.status(400).json({ message: "Post ID is required" });
    }

    const comments = await commentModel.findAll({
      where: {
        postId,
      },
      order: [["createdAt", "DESC"]],
      limit: 3,
      attributes: ["id", "content", "createdAt"],
    });
    return res.status(200).json({
      message: "success",
      comments,
    });
  } catch (error) {
    return res
      .status(400)
      .json({ errorMessage: error.message, stack: error.stack });
  }
};

// API to get a specific comment by its primary key with associated user and post information
const getCommentById = async (req, res, next) => {
  try {
    const commentId = req.params.commentId;

    if (!commentId || commentId.trim() === "") {
      return res.status(400).json({ message: "Comment ID is required" });
    }

    const comment = await commentModel.findByPk(commentId, {
      attributes: ["id", "content"],
      include: [
        { model: userModel, attributes: ["id", "name", "email"] },
        { model: postModel, attributes: ["id", "title", "content"] },
      ],
    });

    return comment
      ? res.status(200).json({ message: "success", comment })
      : res.status(404).json({ message: "no comment found", comment });
  } catch (error) {
    return res
      .status(400)
      .json({ errorMessage: error.message, stack: error.stack });
  }
};

export {
  getAllcomments,
  createComments,
  updateComment,
  findOrCreateComment,
  searchComment,
  getRecentComments,
  getCommentById,
};
