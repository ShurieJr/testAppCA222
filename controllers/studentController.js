const Student = require("../models/student");

exports.createStudent = async (req, res, next) => {
  try {
    const student = await Student.create(req.body);
    res.status(201).json({ message: "saved seccessfully", data: student });
    console.log("created successfully....");
  } catch (err) {
    next(err);
  }
};
exports.getStudents = async (req, res, next) => {
  try {
    const students = await Student.find();

    if (!students)
      return res.status(404).json({ success: false, message: "NOT FOUND" });

    res.status(201).json({ message: "retrieved seccessfully", data: students });
    console.log("students: , ${students}");
  } catch (err) {
    next(err);
  }
};
exports.getStudent = async (req, res, next) => {
  try {
    const student = await Student.findById(req.params.id);

    if (!student)
      return res
        .status(404)
        .json({ success: false, message: "STUDENT NOT FOUND" });

    res.status(201).json({ message: "retrieved seccessfully", data: student });
    console.log(`student: , ${student}`);
  } catch (err) {
    next(err);
  }
};
