const express = require('express');
const Task = require('../models/Task');
const auth = require('../middleware/auth');
const router = express.Router();

// Get tasks for a project
router.get('/project/:projectId', auth, async (req, res) => {
  try {
    const tasks = await Task.find({ project: req.params.projectId })
      .populate('assignee', 'name email');
    res.json(tasks);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});

// Create a task
router.post('/', auth, async (req, res) => {
  try {
    const { title, description, status, dueDate, projectId, assigneeId } = req.body;
    
    const newTask = new Task({
      title,
      description,
      status,
      dueDate,
      project: projectId,
      assignee: assigneeId || null
    });

    const task = await newTask.save();
    const populatedTask = await task.populate('assignee', 'name email');
    
    // Broadcast creation specifically to this project room
    req.io.to(projectId).emit('task_created', populatedTask);

    res.status(201).json(populatedTask);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});

// Update a task (e.g., status/drag-and-drop)
router.put('/:id', auth, async (req, res) => {
  try {
    const { title, description, status, dueDate, assigneeId } = req.body;
    
    const task = await Task.findById(req.params.id);
    if (!task) return res.status(404).json({ message: 'Task not found' });

    if (title) task.title = title;
    if (description) task.description = description;
    if (status) task.status = status;
    if (dueDate) task.dueDate = dueDate;
    if (assigneeId !== undefined) task.assignee = assigneeId;

    await task.save();
    const populatedTask = await task.populate('assignee', 'name email');
    
    // Broadcast update to the project room
    req.io.to(task.project.toString()).emit('task_updated', populatedTask);

    res.json(populatedTask);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
