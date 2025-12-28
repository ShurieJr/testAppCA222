const mongoose = require("mongoose");

const connect = async (mongouri) => {
  try {
    await mongoose.connect(mongouri);
    console.log("Connected to DB");
  } catch (err) {
    console.log("connection failed");
    process.exit(1);
  }
};

module.exports = connect;
