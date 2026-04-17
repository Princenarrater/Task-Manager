const Task = require('../models/Task');
const User = require('../models/User');
const { validationResult } = require('express-validator');

// Helper function to log activity
const logActivity = (action, userId, details) => ({
  action,
  user: userId,
  timestamp: new Date(),
  details,
});

// @desc    Get all tasks for a user with advanced filters
// @route   GET /api/tasks
exports.getTasks = async (req, res) => {
  try {
    const { status, priority, category, tags, search, sortBy, includeTemplates } = req.query;
    let filter = { user: req.user.id, isTemplate: includeTemplates === 'true' ? true : false };

    // Apply status filter
    if (status && (status === 'pending' || status === 'completed')) {
      filter.status = status;
    }

    // Apply priority filter
    if (priority && ['low', 'medium', 'high'].includes(priority)) {
      filter.priority = priority;
    }

    // Apply category filter
    if (category && ['work', 'personal', 'shopping', 'health', 'education', 'other'].includes(category)) {
      filter.category = category;
    }

    // Apply tags filter
    if (tags) {
      const tagArray = tags.split(',').map(tag => tag.trim());
      filter.tags = { $in: tagArray };
    }

    // Apply search filter
    if (search) {
      filter.$or = [
        { title: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } },
        { tags: { $in: [new RegExp(search, 'i')] } },
      ];
    }

    // Sort options
    let sortOptions = { createdAt: -1 };
    if (sortBy === 'deadline') {
      sortOptions = { deadline: 1 };
    } else if (sortBy === 'priority') {
      sortOptions = { priority: -1 };
    }

    const tasks = await Task.find(filter)
      .populate('user', 'name email')
      .populate('collaborators', 'name email')
      .populate('comments.user', 'name email')
      .sort(sortOptions);

    res.status(200).json({
      success: true,
      count: tasks.length,
      tasks,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error', error: error.message });
  }
};

// @desc    Get single task
// @route   GET /api/tasks/:id
exports.getTask = async (req, res) => {
  try {
    const task = await Task.findById(req.params.id)
      .populate('user', 'name email')
      .populate('collaborators', 'name email')
      .populate('comments.user', 'name email')
      .populate('templateId');

    if (!task) {
      return res.status(404).json({ success: false, message: 'Task not found' });
    }

    // Check if task belongs to user or user is collaborator
    const isOwner = task.user._id.toString() === req.user.id;
    const isCollaborator = task.collaborators.some(c => c._id.toString() === req.user.id);

    if (!isOwner && !isCollaborator) {
      return res.status(403).json({ success: false, message: 'Not authorized to access this task' });
    }

    res.status(200).json({
      success: true,
      task,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error', error: error.message });
  }
};

// @desc    Create task
// @route   POST /api/tasks
exports.createTask = async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ success: false, errors: errors.array() });
    }

    const { title, description, deadline, priority, category, tags, collaborators, reminders, recurrence, templateId } = req.body;

    const task = new Task({
      title,
      description,
      deadline,
      priority: priority || 'medium',
      category: category || 'personal',
      tags: tags || [],
      user: req.user.id,
      collaborators: collaborators || [],
      reminders: reminders || [],
      recurrence: recurrence || { isRecurring: false },
      templateId,
      activityLog: [logActivity('created', req.user.id, 'Task created')],
    });

    await task.save();
    await task.populate('user', 'name email');
    await task.populate('collaborators', 'name email');

    res.status(201).json({
      success: true,
      message: 'Task created successfully',
      task,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error', error: error.message });
  }
};

// @desc    Update task
// @route   PUT /api/tasks/:id
exports.updateTask = async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ success: false, errors: errors.array() });
    }

    let task = await Task.findById(req.params.id);

    if (!task) {
      return res.status(404).json({ success: false, message: 'Task not found' });
    }

    // Check if task belongs to user
    if (task.user.toString() !== req.user.id) {
      return res.status(403).json({ success: false, message: 'Not authorized to update this task' });
    }

    // Build update object with only provided fields
    const updateData = {};
    const allowedFields = ['title', 'description', 'status', 'deadline', 'priority', 'category', 'tags', 'collaborators', 'reminders', 'recurrence'];
    
    allowedFields.forEach(field => {
      if (req.body.hasOwnProperty(field)) {
        updateData[field] = req.body[field];
      }
    });

    task = await Task.findByIdAndUpdate(
      req.params.id,
      {
        $set: updateData,
        $push: { activityLog: logActivity('updated', req.user.id, 'Task updated') },
      },
      { new: true, runValidators: true }
    ).populate('user', 'name email').populate('collaborators', 'name email');

    res.status(200).json({
      success: true,
      message: 'Task updated successfully',
      task,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error', error: error.message });
  }
};

// @desc    Delete task
// @route   DELETE /api/tasks/:id
exports.deleteTask = async (req, res) => {
  try {
    const task = await Task.findById(req.params.id);

    if (!task) {
      return res.status(404).json({ success: false, message: 'Task not found' });
    }

    // Check if task belongs to user
    if (task.user.toString() !== req.user.id) {
      return res.status(403).json({ success: false, message: 'Not authorized to delete this task' });
    }

    await Task.findByIdAndDelete(req.params.id);

    res.status(200).json({
      success: true,
      message: 'Task deleted successfully',
    });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error', error: error.message });
  }
};

// @desc    Add comment to task
// @route   POST /api/tasks/:id/comments
exports.addComment = async (req, res) => {
  try {
    const { text } = req.body;

    if (!text || text.trim() === '') {
      return res.status(400).json({ success: false, message: 'Comment text is required' });
    }

    const task = await Task.findById(req.params.id);

    if (!task) {
      return res.status(404).json({ success: false, message: 'Task not found' });
    }

    // Check authorization
    const isOwner = task.user.toString() === req.user.id;
    const isCollaborator = task.collaborators.some(c => c.toString() === req.user.id);

    if (!isOwner && !isCollaborator) {
      return res.status(403).json({ success: false, message: 'Not authorized' });
    }

    task.comments.push({
      user: req.user.id,
      text,
    });

    task.activityLog.push(logActivity('commented', req.user.id, `Added comment: ${text.substring(0, 50)}...`));

    await task.save();
    await task.populate('comments.user', 'name email');

    res.status(201).json({
      success: true,
      message: 'Comment added successfully',
      task,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error', error: error.message });
  }
};

// @desc    Delete comment from task
// @route   DELETE /api/tasks/:id/comments/:commentId
exports.deleteComment = async (req, res) => {
  try {
    const task = await Task.findById(req.params.id);

    if (!task) {
      return res.status(404).json({ success: false, message: 'Task not found' });
    }

    const comment = task.comments.id(req.params.commentId);

    if (!comment) {
      return res.status(404).json({ success: false, message: 'Comment not found' });
    }

    // Check if user is comment owner or task owner
    if (comment.user.toString() !== req.user.id && task.user.toString() !== req.user.id) {
      return res.status(403).json({ success: false, message: 'Not authorized' });
    }

    task.comments.id(req.params.commentId).deleteOne();
    task.activityLog.push(logActivity('deleted comment', req.user.id, 'Comment deleted'));

    await task.save();

    res.status(200).json({
      success: true,
      message: 'Comment deleted successfully',
      task,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error', error: error.message });
  }
};

// @desc    Add collaborator to task
// @route   POST /api/tasks/:id/collaborators
exports.addCollaborator = async (req, res) => {
  try {
    const { collaboratorEmail } = req.body;

    if (!collaboratorEmail) {
      return res.status(400).json({ success: false, message: 'Collaborator email is required' });
    }

    const task = await Task.findById(req.params.id);

    if (!task) {
      return res.status(404).json({ success: false, message: 'Task not found' });
    }

    // Check if user is task owner
    if (task.user.toString() !== req.user.id) {
      return res.status(403).json({ success: false, message: 'Not authorized' });
    }

    // Find user by email
    const collaborator = await User.findOne({ email: collaboratorEmail });

    if (!collaborator) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }

    if (task.collaborators.includes(collaborator._id)) {
      return res.status(400).json({ success: false, message: 'User is already a collaborator' });
    }

    task.collaborators.push(collaborator._id);
    task.activityLog.push(logActivity('added collaborator', req.user.id, `Added ${collaborator.name} as collaborator`));

    await task.save();
    await task.populate('collaborators', 'name email');

    res.status(200).json({
      success: true,
      message: 'Collaborator added successfully',
      task,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error', error: error.message });
  }
};

// @desc    Remove collaborator from task
// @route   DELETE /api/tasks/:id/collaborators/:collaboratorId
exports.removeCollaborator = async (req, res) => {
  try {
    const task = await Task.findById(req.params.id);

    if (!task) {
      return res.status(404).json({ success: false, message: 'Task not found' });
    }

    // Check if user is task owner
    if (task.user.toString() !== req.user.id) {
      return res.status(403).json({ success: false, message: 'Not authorized' });
    }

    task.collaborators = task.collaborators.filter(
      c => c.toString() !== req.params.collaboratorId
    );

    task.activityLog.push(logActivity('removed collaborator', req.user.id, 'Removed collaborator'));

    await task.save();
    await task.populate('collaborators', 'name email');

    res.status(200).json({
      success: true,
      message: 'Collaborator removed successfully',
      task,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error', error: error.message });
  }
};

// @desc    Create task template
// @route   POST /api/tasks/:id/create-template
exports.createTemplate = async (req, res) => {
  try {
    const task = await Task.findById(req.params.id);

    if (!task) {
      return res.status(404).json({ success: false, message: 'Task not found' });
    }

    if (task.user.toString() !== req.user.id) {
      return res.status(403).json({ success: false, message: 'Not authorized' });
    }

    // Create template from task
    const templateTask = new Task({
      title: task.title,
      description: task.description,
      category: task.category,
      priority: task.priority,
      tags: task.tags,
      reminders: task.reminders,
      recurrence: task.recurrence,
      user: req.user.id,
      isTemplate: true,
      activityLog: [logActivity('created template', req.user.id, 'Task template created')],
    });

    await templateTask.save();

    // Add to user's templates
    await User.findByIdAndUpdate(req.user.id, {
      $push: { taskTemplates: templateTask._id },
    });

    res.status(201).json({
      success: true,
      message: 'Template created successfully',
      template: templateTask,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error', error: error.message });
  }
};

// @desc    Get task templates
// @route   GET /api/tasks/templates
exports.getTemplates = async (req, res) => {
  try {
    const templates = await Task.find({
      user: req.user.id,
      isTemplate: true,
    }).sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: templates.length,
      templates,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error', error: error.message });
  }
};

// @desc    Create task from template
// @route   POST /api/tasks/from-template/:templateId
exports.createFromTemplate = async (req, res) => {
  try {
    const template = await Task.findById(req.params.templateId);

    if (!template || !template.isTemplate) {
      return res.status(404).json({ success: false, message: 'Template not found' });
    }

    if (template.user.toString() !== req.user.id) {
      return res.status(403).json({ success: false, message: 'Not authorized' });
    }

    const newTask = new Task({
      title: template.title,
      description: template.description,
      category: template.category,
      priority: template.priority,
      tags: template.tags,
      reminders: template.reminders,
      recurrence: template.recurrence,
      user: req.user.id,
      templateId: template._id,
      activityLog: [logActivity('created from template', req.user.id, `Created from template: ${template.title}`)],
    });

    await newTask.save();
    await newTask.populate('user', 'name email');

    res.status(201).json({
      success: true,
      message: 'Task created from template successfully',
      task: newTask,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error', error: error.message });
  }
};

// @desc    Get activity log for task
// @route   GET /api/tasks/:id/activity
exports.getActivityLog = async (req, res) => {
  try {
    const task = await Task.findById(req.params.id)
      .select('activityLog')
      .populate('activityLog.user', 'name email');

    if (!task) {
      return res.status(404).json({ success: false, message: 'Task not found' });
    }

    res.status(200).json({
      success: true,
      activityLog: task.activityLog,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error', error: error.message });
  }
};
