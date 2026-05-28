const taskModel = require("../models/taskModel");

exports.getAllTasks = (req, res) => {
  res.json(taskModel.getTasks());
};

exports.getTaskById = (req, res) => {
  const task = taskModel.getTaskById(req.params.id);
  if (!task) return res.status(404).send("Task not found");
  res.json(task);
};

exports.createTask = (req, res) => {
  const newTask = {
    id: Date.now(),
    title: req.body.title,
    completed: req.body.completed || false
  };

  const task = taskModel.addTask(newTask);
  res.status(201).json(task);
};

exports.updateTask = (req, res) => {
  const updated = taskModel.updateTask(req.params.id, req.body);
  if (!updated) return res.status(404).send("Task not found");

  res.json(updated);
};

exports.deleteTask = (req, res) => {
  taskModel.deleteTask(req.params.id);
  res.send("Task deleted");
};