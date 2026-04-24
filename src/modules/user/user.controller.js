import { Router } from "express";
import * as userService from "./user.service.js";

const userRouter = Router();

// get all users
userRouter.get("/", userService.getAllUsers);

// add a new user
userRouter.post("/signup", userService.addUser);

// update or create a new user
userRouter.put("/:id", userService.updateOrCreateUser);

// find by email address
userRouter.get("/by-email", userService.findByEmail);

// find by id
userRouter.get("/:id", userService.findByID);

export default userRouter;
