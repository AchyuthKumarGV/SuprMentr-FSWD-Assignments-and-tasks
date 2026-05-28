let tasks = [
  { id: 1, title: "Learn MVC", completed: false },
  { id: 2, title: "Build API", completed: true }
];

const getTasks = () => tasks;

const getTaskById = (id) => tasks.find(t => t.id == id);

const addTask = (task) => {
  tasks.push(task);
  return task;
};

const updateTask = (id, data) => {
  const task = tasks.find(t => t.id == id);
  if (!task) return null;

  task.title = data.title || task.title;
  task.completed = data.completed ?? task.completed;

  return task;
};

const deleteTask = (id) => {
  tasks = tasks.filter(t => t.id != id);
};

module.exports = {
  getTasks,
  getTaskById,
  addTask,
  updateTask,
  deleteTask
};