import { Router } from "express";
import * as postService from "./post.service.js";

const postRouter = Router();

// create a new post
postRouter.post("/", postService.createPost);

// delete post by id
postRouter.delete("/:postId", postService.deletePostByID);

// get all posts with user details and associated comments
postRouter.get("/details", postService.getAllPosts);

// get all posts with associated comments count
postRouter.get("/comment-count", postService.getCommentsCount);

export default postRouter;
