const express = require("express");
const morgan = require("morgan");
const app = express();

app.use(express.json());
app.use(express.urlencoded());

app.use(morgan("dev"));

const studentRoutes = require("./routes/studentRoutes");
app.use("/students", studentRoutes);

//error middlewares

module.exports = app;
