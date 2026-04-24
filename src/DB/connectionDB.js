import { Sequelize } from "sequelize";

const sequelize = new Sequelize("assignment-7", "root", "root", {
  host: "localhost",
  dialect: "mysql",
});

// function to test connection to database
const testConnectionDB = async () => {
  try {
    await sequelize.authenticate();
    console.log("Connection has been established successfully.");
  } catch (error) {
    console.error("Unable to connect to the database:", error);
  }
};

// function to sync the database
const syncDB = async () => {
  try {
    await sequelize.sync({ alter: false, force: false });
    console.log("syncing to database has been applied successfully.");
  } catch (error) {
    console.error("Unable to sync the database:", error);
  }
};

export { sequelize, testConnectionDB, syncDB };
