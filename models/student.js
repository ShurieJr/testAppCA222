const mongoose = require("mongoose");

const studentSchema = mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      minlength: [3, "name must be more than 2"],
      maxlength: [10, "name must be less than 11"],
      trim: true,
    },
    age: {
      type: Number,
      min: [15, "age must be greater than 14"],
      max: [40, "age must be less than 41"],
    },
    course: {
      type: String,
      required: true,
      enum: ["C++", "Nodejs", "PHP"],
    },
  },
  {
    timestamps: true,
    versionKey: false,
  }
);

module.exports = mongoose.model("Student", studentSchema);
