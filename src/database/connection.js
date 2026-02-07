import { Sequelize } from "sequelize";
import {
  databaseName,
  databaseUser,
  databasePassword,
} from "../../config/env.service.js";

export const sequelize = new Sequelize(
  databaseUser,

  databaseName,
  databasePassword,
  {
    dialect: "mysql",
    dialectOptions: {
      socketPath: "/Applications/XAMPP/xamppfiles/var/mysql/mysql.sock",
    },
    logging: false,
  },
);

export const databaseConnection = async () => {
  try {
    await sequelize.authenticate();
    console.log("Database Connected");
  } catch (error) {
    console.log("unable to connect", error);
  }
};

export const databaseSync = async () => {
  try {
    const commentModel = await import("../database/model/comment.model.js");
    const postModel = await import("../database/model/post.model.js");
    const userModel = await import("./model/User.model.js");
    const relation = await import("../database/model/relation.js");
    await sequelize.sync();
    console.log("database synced");
  } catch (error) {
    console.log("unable to sync database", error);
  }
};
