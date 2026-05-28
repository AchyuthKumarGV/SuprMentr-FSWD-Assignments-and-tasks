let tasks = [
  { id: 1, title: "Learn Express", completed: false },
  { id: 2, title: "Build API", completed: true }
];

exports.getAllTasks = (req, res) => {
  res.json(tasks);
};

exports.getTaskById = (req, res) => {
  const task = tasks.find(t => t.id == req.params.id);
  if (!task) return res.status(404).send("Task not found");
  res.json(task);
};

exports.createTask = (req, res) => {
  const newTask = {
    id: tasks.length + 1,
    title: req.body.title,
    completed: req.body.completed || false
  };
  tasks.push(newTask);
  res.status(201).json(newTask);
};

exports.updateTask = (req, res) => {
  const task = tasks.find(t => t.id == req.params.id);
  if (!task) return res.status(404).send("Task not found");

  task.title = req.body.title || task.title;
  task.completed = req.body.completed ?? task.completed;

  res.json(task);
};

exports.deleteTask = (req, res) => {
  tasks = tasks.filter(t => t.id != req.params.id);
  res.send("Task deleted");
};