const express = require('express');
const { body, param, validationResult } = require('express-validator');
const auth = require('../middleware/auth');
const Task = require('../models/Task');

const router = express.Router();

router.get('/', auth, async (req, res) => {
  try {
    const filter = req.user.role === 'admin' ? {} : { owner: req.user.id };
    const tasks = await Task.find(filter).populate('owner', 'name email role');
    res.json(tasks);
  } catch (error) {
    res.status(500).json({ error: 'Unable to fetch tasks' });
  }
});

router.post(
  '/',
  auth,
  [body('title').trim().notEmpty().withMessage('Title is required')],
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    try {
      const task = new Task({
        title: req.body.title,
        description: req.body.description || '',
        owner: req.user.id,
      });
      await task.save();
      res.status(201).json(task);
    } catch (error) {
      res.status(500).json({ error: 'Unable to create task' });
    }
  }
);

router.get(
  '/:id',
  auth,
  [param('id').isMongoId().withMessage('Valid task ID is required')],
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    try {
      const task = await Task.findById(req.params.id).populate('owner', 'name email role');
      if (!task) {
        return res.status(404).json({ error: 'Task not found' });
      }
      if (req.user.role !== 'admin' && task.owner._id.toString() !== req.user.id) {
        return res.status(403).json({ error: 'Access denied' });
      }
      res.json(task);
    } catch (error) {
      res.status(500).json({ error: 'Unable to fetch task' });
    }
  }
);

router.put(
  '/:id',
  auth,
  [
    param('id').isMongoId().withMessage('Valid task ID is required'),
    body('title').optional().trim().notEmpty().withMessage('Title cannot be empty'),
  ],
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    try {
      const task = await Task.findById(req.params.id);
      if (!task) {
        return res.status(404).json({ error: 'Task not found' });
      }
      if (req.user.role !== 'admin' && task.owner.toString() !== req.user.id) {
        return res.status(403).json({ error: 'Access denied' });
      }

      task.title = req.body.title ?? task.title;
      task.description = req.body.description ?? task.description;
      if (typeof req.body.completed === 'boolean') {
        task.completed = req.body.completed;
      }

      await task.save();
      res.json(task);
    } catch (error) {
      res.status(500).json({ error: 'Unable to update task' });
    }
  }
);

router.delete(
  '/:id',
  auth,
  [param('id').isMongoId().withMessage('Valid task ID is required')],
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    try {
      const task = await Task.findById(req.params.id);
      if (!task) {
        return res.status(404).json({ error: 'Task not found' });
      }
      if (req.user.role !== 'admin' && task.owner.toString() !== req.user.id) {
        return res.status(403).json({ error: 'Access denied' });
      }

      await task.deleteOne();
      res.json({ message: 'Task removed' });
    } catch (error) {
      res.status(500).json({ error: 'Unable to delete task' });
    }
  }
);

module.exports = router;
