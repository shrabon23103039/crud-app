const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// In-memory data store
let tasks = [
  { id: 1, title: 'Design the UI layout', description: 'Create wireframes and mockups', priority: 'high', status: 'done', createdAt: new Date('2024-01-10').toISOString() },
  { id: 2, title: 'Set up Express server', description: 'Initialize Node.js backend with REST API', priority: 'high', status: 'done', createdAt: new Date('2024-01-11').toISOString() },
  { id: 3, title: 'Write unit tests', description: 'Cover all CRUD endpoints', priority: 'medium', status: 'in-progress', createdAt: new Date('2024-01-12').toISOString() },
  { id: 4, title: 'Deploy to production', description: 'Push to cloud hosting platform', priority: 'low', status: 'pending', createdAt: new Date('2024-01-13').toISOString() },
];
let nextId = 5;

// ── READ ALL ──────────────────────────────────────────────────────────────────
app.get('/api/tasks', (req, res) => {
  res.json({ success: true, count: tasks.length, data: tasks });
});

// ── READ ONE ──────────────────────────────────────────────────────────────────
app.get('/api/tasks/:id', (req, res) => {
  const task = tasks.find(t => t.id === parseInt(req.params.id));
  if (!task) return res.status(404).json({ success: false, message: 'Task not found' });
  res.json({ success: true, data: task });
});

// ── CREATE ────────────────────────────────────────────────────────────────────
app.post('/api/tasks', (req, res) => {
  const { title, description, priority = 'medium', status = 'pending' } = req.body;
  if (!title || title.trim() === '') {
    return res.status(400).json({ success: false, message: 'Title is required' });
  }
  const task = {
    id: nextId++,
    title: title.trim(),
    description: description?.trim() || '',
    priority,
    status,
    createdAt: new Date().toISOString(),
  };
  tasks.push(task);
  res.status(201).json({ success: true, data: task });
});

// ── UPDATE ────────────────────────────────────────────────────────────────────
app.put('/api/tasks/:id', (req, res) => {
  const idx = tasks.findIndex(t => t.id === parseInt(req.params.id));
  if (idx === -1) return res.status(404).json({ success: false, message: 'Task not found' });
  const { title, description, priority, status } = req.body;
  tasks[idx] = {
    ...tasks[idx],
    ...(title !== undefined && { title: title.trim() }),
    ...(description !== undefined && { description: description.trim() }),
    ...(priority !== undefined && { priority }),
    ...(status !== undefined && { status }),
    updatedAt: new Date().toISOString(),
  };
  res.json({ success: true, data: tasks[idx] });
});

// ── DELETE ────────────────────────────────────────────────────────────────────
app.delete('/api/tasks/:id', (req, res) => {
  const idx = tasks.findIndex(t => t.id === parseInt(req.params.id));
  if (idx === -1) return res.status(404).json({ success: false, message: 'Task not found' });
  const deleted = tasks.splice(idx, 1)[0];
  res.json({ success: true, data: deleted });
});

// Serve frontend for any other route
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.listen(PORT, () => {
  console.log(`\n  🚀  CRUD Task Manager running at http://localhost:${PORT}\n`);
});
