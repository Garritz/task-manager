const fs = require('fs');
const path = require('path');

const tasksFilePath = path.join(__dirname, 'tasks.json');

function readTasks() {
  try {
    const data = fs.readFileSync(tasksFilePath, 'utf8');
    return JSON.parse(data);
  } catch (error) {
    return [];
  }
}

function writeTasks(tasks) {
  fs.writeFileSync(tasksFilePath, JSON.stringify(tasks, null, 2), 'utf8');
}

function createTask(task) {
  const tasks = readTasks();
  tasks.push(task);
  writeTasks(tasks);
  return task;
}

function getAllTasks() {
  return readTasks();
}

function updateTask(id, updates) {
  const tasks = readTasks();
  const index = tasks.findIndex(task => task.id === id);
  
  if (index === -1) {
    return null;
  }
  
  tasks[index] = { ...tasks[index], ...updates };
  writeTasks(tasks);
  return tasks[index];
}

function deleteTask(id) {
  const tasks = readTasks();
  const index = tasks.findIndex(task => task.id === id);
  
  if (index === -1) {
    return null;
  }
  
  const deletedTask = tasks.splice(index, 1)[0];
  writeTasks(tasks);
  return deletedTask;
}

module.exports = {
  createTask,
  getAllTasks,
  updateTask,
  deleteTask
};