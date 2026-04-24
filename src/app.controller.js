import express from "express";
import { syncDB, testConnectionDB } from "./DB/connectionDB.js";
import userRouter from "./modules/user/user.controller.js";
import postRouter from "./modules/post/post.controller.js";
import commentRouter from "./modules/comment/comment.controller.js";
const app = express();
const port = 3000;

const bootstrap = async () => {
  app.use(express.json());
  app.get("/", (req, res) => res.send("Hello World!"));
  await syncDB();

  // handle modules routing
  app.use("/users", userRouter);
  app.use("/posts", postRouter);
  app.use("/comments", commentRouter);

  // not found response
  app.use("/{*demo}", (req, res, next) => {
    return res.status(404).json({
      message: "the resource you are trying to access does not exist",
    });
  });
  // reserve port 3000 and start the server
  app.listen(port, "0.0.0.0", () =>
    console.log(`Example app listening on port ${port}!`),
  );
};

export default bootstrap;
