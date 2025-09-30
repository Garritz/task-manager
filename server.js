const express = require('express');
const { createTask, getAllTasks, updateTask, deleteTask } = require('./fileUtils');

const app = express();
const PORT = 3000;

app.use(express.json());

app.post('/tasks', (req, res) => {
  const { id, title, completed } = req.body;
  
  if (!id || !title || completed === undefined) {
    return res.status(400).json({ error: 'Faltan datos requeridos' });
  }
  
  const task = createTask({ id, title, completed });
  res.status(201).json(task);
});

app.get('/tasks', (req, res) => {
  const tasks = getAllTasks();
  res.json(tasks);
});

app.put('/tasks/:id', (req, res) => {
  const { id } = req.params;
  const updates = req.body;
  
  const updatedTask = updateTask(id, updates);
  
  if (!updatedTask) {
    return res.status(404).json({ error: 'Tarea no encontrada' });
  }
  
  res.json(updatedTask);
});

app.delete('/tasks/:id', (req, res) => {
  const { id } = req.params;
  
  const deletedTask = deleteTask(id);
  
  if (!deletedTask) {
    return res.status(404).json({ error: 'Tarea no encontrada' });
  }
  
  res.json(deletedTask);
});

app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});