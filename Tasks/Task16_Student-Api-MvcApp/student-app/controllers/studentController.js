const Student = require("../models/studentModel");

exports.getAllStudents = (req, res) => {
  res.json(Student.getAll());
};

exports.addStudent = (req, res) => {
  const student = Student.add(req.body);
  res.json(student);
};

exports.updateMarks = (req, res) => {
  const { email, marks } = req.body;
  const student = Student.updateMarks(email, marks);

  if (!student) {
    return res.status(404).json({ message: "Student not found" });
  }

  res.json(student);
};

exports.deleteStudent = (req, res) => {
  const { email } = req.body;
  Student.delete(email);
  res.json({ message: "Student deleted" });
};