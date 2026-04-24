import { col, fn } from "sequelize";
import commentModel from "../../DB/models/comment.model.js";
import postModel from "../../DB/models/post.model.js";
import userModel from "../../DB/models/user.model.js";

// API to create a post
const createPost = async (req, res, next) => {
  try {
    const { title, content, userId } = req.body;
    const post = new postModel({ title, content, userId });
    await post.save();
    return res.status(200).json({ message: "Post created succefully", post });
  } catch (error) {
    if (error.parent.errno == 1452) {
      return res.status(404).json({ errorMessages: "user does not exit" });
    } else {
      return res.status(400).json({ errorMessages: error.errors, error });
    }
  }
};

// API to delete a post by id
const deletePostByID = async (req, res, next) => {
  try {
    const id = req.params.postId;
    const { userId } = req.body;
    const post = await postModel.findByPk(id);
    if (post) {
      if (post.userId == userId) {
        await post.destroy();
        return res.status(200).json({ message: "Post deleted." });
      } else {
        return res
          .status(400)
          .json({ message: "You are not authorized to delete this post." });
      }
    } else {
      res.status(404).json({ message: "post not found" });
    }
  } catch (error) {
    return res.status(400).json({ errorMessages: error.errors, error });
  }
};

// API to get all post with user details and associated comments
const getAllPosts = async (req, res, next) => {
  try {
    const posts = await postModel.findAll({
      attributes: ["id", "title", "content"],
      include: [
        { model: userModel, attributes: [["id", "userId"], "name"] },
        { model: commentModel, attributes: ["id", "content"] },
      ],
    });
    return res.status(200).json({ message: "done", posts });
  } catch (error) {
    return res
      .status(400)
      .json({ errorMessage: error.message, stack: error.stack });
  }
};

const getCommentsCount = async (req, res, next) => {
  try {
    const posts = await postModel.findAll({
      attributes: [
        "id",
        "title",
        [fn("COUNT", col("comments.id")), "commentsCount"],
      ],
      include: [{ model: commentModel, attributes: [] }],
      group: ["Post.id"],
    });
    return res.status(200).json({ message: "done", posts });
  } catch (error) {
    return res
      .status(400)
      .json({ errorMessage: error.message, stack: error.stack });
  }
};

export { createPost, deletePostByID, getAllPosts, getCommentsCount };
