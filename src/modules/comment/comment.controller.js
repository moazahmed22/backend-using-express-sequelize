import { Router } from "express";
import * as commentService from "./comment.service.js";

const commentRouter = Router();

// create bulk of comments
commentRouter.post("/", commentService.createComments);

// update a comment using the commentId and check for userId
commentRouter.patch("/:commentId", commentService.updateComment);

// create a comment if not exists
commentRouter.post("/find-or-create", commentService.findOrCreateComment);

// search for a comment by content
commentRouter.get("/search", commentService.searchComment);

//  Retrieve the 3 most recent comments for a specific post, ordered by creation date.
commentRouter.get("/newest/:postId", commentService.getRecentComments);

// Get a specific comment by its primary key with associated user and post information
commentRouter.get("/details/:commentId", commentService.getCommentById);

export default commentRouter;
