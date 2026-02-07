import express from "express";
import { databaseConnection, databaseSync } from "./database/connection.js";
import userRouter from "./modules/user/user.controller.js";
import postRouter from "./modules/post/post.controller.js";
import commentRouter from "./modules/comment/comment.controller.js";

export const bootStrap = async () => {
  const app = express();
  await databaseConnection();
  await databaseSync();
  app.use(express.json());

  app.use("/users", userRouter);

  app.use("/posts", postRouter);
  app.use("/comments", commentRouter);

  app.use((error, req, res, next) => {
    res.json({ message: "server error", error });
  });
  app.listen(3000, () => {
    console.log("Running in port 3000");
  });
};
