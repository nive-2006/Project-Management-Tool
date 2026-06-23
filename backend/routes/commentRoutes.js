const express = require('express');
const Comment = require('../models/Comment');
const Task = require('../models/Task');
const auth = require('../middleware/auth');
const router = express.Router();

// Get comments for a specific task
router.get('/task/:taskId', auth, async (req, res) => {
  try {
    const comments = await Comment.find({ task: req.params.taskId })
      .populate('user', 'name email');
    res.json(comments);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});

// Create a comment
router.post('/', auth, async (req, res) => {
  try {
    const { content, taskId } = req.body;
    
    // Verify task exists
    const task = await Task.findById(taskId);
    if (!task) {
      return res.status(404).json({ message: 'Task not found' });
    }

    const newComment = new Comment({
      content,
      task: taskId,
      user: req.user.id
    });

    const comment = await newComment.save();
    const populatedComment = await comment.populate('user', 'name email');
    
    // Broadcast creation specifically to the project room of the task
    req.io.to(task.project.toString()).emit('comment_created', populatedComment);

    res.status(201).json(populatedComment);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
