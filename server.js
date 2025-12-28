require("dotenv").config();

const app = require("./app");
const connect = require("./config/db");

const start = async () => {
  await connect(process.env.MONGO_URI);
  app.listen(process.env.PORT);
};

start();
