let students = [];

module.exports = {
  getAll: () => students,

  add: (student) => {
    students.push(student);
    return student;
  },

  updateMarks: (email, marks) => {
    const student = students.find(s => s.email === email);
    if (student) student.marks = marks;
    return student;
  },

  delete: (email) => {
    students = students.filter(s => s.email !== email);
  }
};