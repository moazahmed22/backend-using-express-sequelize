import { DataTypes, Model } from "sequelize";
import { sequelize } from "./../connectionDB.js";
import userModel from "./user.model.js";
import postModel from "./post.model.js";

class commentModel extends Model {}

commentModel.init(
  {
    content: { type: DataTypes.TEXT, allowNull: false },
    userId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      validate: { notNull: { msg: "userId can not be empty" } },
    },
    postId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      validate: { notNull: { msg: "postId can not be empty" } },
    },
  },
  { sequelize, modelName: "Comment" },
);

// Association Post ↔ Comment
postModel.hasMany(commentModel, { foreignKey: "postId" });
commentModel.belongsTo(postModel, { foreignKey: "postId" });

// Association User ↔ Comment
userModel.hasMany(commentModel, { foreignKey: "userId" });
commentModel.belongsTo(userModel, { foreignKey: "userId" });

export default commentModel;
