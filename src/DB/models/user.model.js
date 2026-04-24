import { DataTypes } from "sequelize";
import { sequelize } from "../connectionDB.js";

const userModel = sequelize.define("User", {
  name: {
    type: DataTypes.STRING,
    validate: {
      notNull: { msg: "name can not be empty" },
      checkNameLength: (value) => {
        if (value.length <= 2) {
          throw new Error("name has to be greater than 2 characters");
        }
      },
    },
    allowNull: false,
  },
  email: {
    type: DataTypes.STRING,
    unique: { msg: "Email already exits" },
    validate: {
      notNull: { msg: "email can not be empty" },
      isEmail: { msg: "Please enter a valid email address" },
    },
    allowNull: false,
  },
  password: {
    type: DataTypes.STRING,
    validate: {
      notNull: { msg: "password can not be empty" },
      checkPasswordLength: (password) => {
        if (password.length <= 6) {
          throw new Error("password has to be greater than 6 characters");
        }
      },
    },
    allowNull: false,
  },
  role: {
    type: DataTypes.ENUM(["user", "admin"]),
    validate: { notNull: { msg: "role can not be empty" } },
    allowNull: false,
  },
});

export default userModel;
