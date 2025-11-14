import asyncHandler from 'express-async-handler';
import Task from '../models/taskModel.js';

// @desc    Create a new task
// @route   POST /api/tasks
// @access  Private
export const createTask = asyncHandler(async (req, res) => {
  const { title, description, category, priority, dueDate } = req.body;

  const task = new Task({
    user: req.user._id,
    title,
    description,
    category,
    priority,
    dueDate,
  });

  const createdTask = await task.save();
  res.status(201).json(createdTask);
});

// @desc    Get user tasks
// @route   GET /api/tasks
// @access  Private
export const getTasks = asyncHandler(async (req, res) => {
  const { category, isCompleted, sortBy, sortOrder = 'asc' } = req.query;
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 10;
  const skip = (page - 1) * limit;

  // Build query
  const query = { user: req.user._id };

  if (category) {
    query.category = category;
  }

  if (isCompleted !== undefined) {
    query.isCompleted = isCompleted === 'true';
  }

  // Build sort
  let sort = {};
  if (sortBy) {
    sort[sortBy] = sortOrder === 'desc' ? -1 : 1;
  } else {
    sort = { createdAt: -1 }; // Default sort by newest
  }

  const tasks = await Task.find(query)
    .sort(sort)
    .limit(limit)
    .skip(skip);

  const total = await Task.countDocuments(query);

  res.json({
    tasks,
    page,
    pages: Math.ceil(total / limit),
    total,
  });
});

// @desc    Get task by ID
// @route   GET /api/tasks/:id
// @access  Private
export const getTaskById = asyncHandler(async (req, res) => {
  const task = await Task.findById(req.params.id);

  if (task && (task.user.toString() === req.user._id.toString() || req.user.isAdmin)) {
    res.json(task);
  } else {
    res.status(404);
    throw new Error('Task not found');
  }
});

// @desc    Update a task
// @route   PUT /api/tasks/:id
// @access  Private
export const updateTask = asyncHandler(async (req, res) => {
  const { title, description, category, priority, dueDate, isCompleted } = req.body;

  const task = await Task.findById(req.params.id);

  if (task && task.user.toString() === req.user._id.toString()) {
    task.title = title || task.title;
    task.description = description || task.description;
    task.category = category || task.category;
    task.priority = priority || task.priority;
    task.dueDate = dueDate || task.dueDate;
    
    if (isCompleted !== undefined) {
      task.isCompleted = isCompleted;
      if (isCompleted) {
        task.completedAt = Date.now();
      } else {
        task.completedAt = null;
      }
    }

    const updatedTask = await task.save();
    res.json(updatedTask);
  } else {
    res.status(404);
    throw new Error('Task not found');
  }
});

// @desc    Delete a task
// @route   DELETE /api/tasks/:id
// @access  Private
export const deleteTask = asyncHandler(async (req, res) => {
  const task = await Task.findById(req.params.id);

  if (task && task.user.toString() === req.user._id.toString()) {
    await task.remove();
    res.json({ message: 'Task removed' });
  } else {
    res.status(404);
    throw new Error('Task not found');
  }
});

// @desc    Get task statistics
// @route   GET /api/tasks/stats
// @access  Private
export const getTaskStats = asyncHandler(async (req, res) => {
  const stats = await Task.aggregate([
    {
      $match: { user: req.user._id },
    },
    {
      $group: {
        _id: '$category',
        total: { $sum: 1 },
        completed: {
          $sum: { $cond: [{ $eq: ['$isCompleted', true] }, 1, 0] },
        },
      },
    },
    {
      $addFields: {
        category: '$_id',
        pending: { $subtract: ['$total', '$completed'] },
      },
    },
    {
      $project: {
        _id: 0,
      },
    },
  ]);

  // Get total tasks and completed tasks
  const totalTasks = await Task.countDocuments({ user: req.user._id });
  const completedTasks = await Task.countDocuments({
    user: req.user._id,
    isCompleted: true,
  });
  const pendingTasks = totalTasks - completedTasks;

  res.json({
    stats,
    summary: {
      total: totalTasks,
      completed: completedTasks,
      pending: pendingTasks,
    },
  });
});
