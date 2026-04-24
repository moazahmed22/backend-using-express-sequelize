import { DataTypes, Model } from "sequelize";
import { sequelize } from "./../connectionDB.js";
import userModel from "./user.model.js";

class postModel extends Model {}

postModel.init(
  {
    title: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: { notNull: "Title can not be empty" },
    },
    content: {
      type: DataTypes.TEXT,
      allowNull: false,
      validate: { notNull: "Content can not be empty" },
    },
    userId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      validate: { notNull: "userId can not be empty" },
    },
  },
  { sequelize, paranoid: true, modelName: "Post" },
);

// Association User ↔ Post
userModel.hasMany(postModel, { foreignKey: "userId" });
postModel.belongsTo(userModel, { foreignKey: "userId" });

export default postModel;
