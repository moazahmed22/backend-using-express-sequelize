import { Op } from "sequelize";
import userModel from "../../DB/models/user.model.js";

// API to get all users
const getAllUsers = async (req, res, next) => {
  try {
    const users = await userModel.findAll();
    return res.status(200).json({ message: "done", users });
  } catch (error) {
    return res
      .status(400)
      .json({ errorMessage: error.message, stack: error.stack });
  }
};

// API to add a user
const addUser = async (req, res, next) => {
  try {
    const { name, email, password, role } = req.body;
    const user = await userModel.build({ name, email, password, role });
    await user.save();
    return res
      .status(200)
      .json({ message: "user was created succefully", user });
  } catch (error) {
    return res.status(400).json({ errorMessages: error.errors, error });
  }
};

// API to create or update user by id
const updateOrCreateUser = async (req, res, next) => {
  try {
    const id = req.params.id;
    const { name, email, password, role } = req.body;

    if (!id) return res.status(400).json({ message: "id is required" });

    // method 1 (older)
    const user = await userModel.findByPk(id);

    if (user) {
      const user = await userModel.update(
        { name, email, password, role },
        { where: { id } },
      );
      return res
        .status(200)
        .json({ message: "user was updated succefully", user });
    } else {
      const user = await userModel.create({ name, email, password, role });
      return res
        .status(200)
        .json({ message: "user was created succefully", user });
    }
    // method 2 (newer)
    // const [user, created] = await userModel.upsert(
    //   {
    //     name,
    //     email,
    //     password,
    //     role,
    //   },
    //   { where: { id } },
    // );

    // return created
    //   ? res.status(200).json({ message: "user was created succefully", user })
    //   : res.status(200).json({ message: "user was updated succefully", user });
  } catch (error) {
    return res.status(400).json({ errorMessages: error.errors, error });
  }
};

// API to find a user by email
const findByEmail = async (req, res, next) => {
  try {
    const email = req.query.email;
    const user = await userModel.findAll({
      where: { email: { [Op.like]: `%${email}%` } },
      attributes: { exclude: ["password"] },
    });
    return user.length > 0
      ? res.status(200).json({ user })
      : res.status(404).json({ message: "no user found" });
  } catch (error) {
    return res.status(400).json({ errorMessages: error.errors, error });
  }
};

// API to find a user by id
const findByID = async (req, res, next) => {
  try {
    const id = req.params.id;
    const user = await userModel.findAll({
      where: { id },
      attributes: { exclude: ["role", "password"] },
    });
    return user.length > 0
      ? res.status(200).json({ user })
      : res.status(404).json({ message: "no user found" });
  } catch (error) {
    return res.status(400).json({ errorMessages: error.errors, error });
  }
};

export { getAllUsers, addUser, updateOrCreateUser, findByEmail, findByID };
