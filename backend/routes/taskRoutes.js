const express = require('express');
const { body } = require('express-validator');
const {
  getTasks,
  getTask,
  createTask,
  updateTask,
  deleteTask,
  addComment,
  deleteComment,
  addCollaborator,
  removeCollaborator,
  createTemplate,
  getTemplates,
  createFromTemplate,
  getActivityLog,
} = require('../controllers/taskController');
const authMiddleware = require('../middleware/auth');

const router = express.Router();

// Protect all routes with auth middleware
router.use(authMiddleware);

// @route   GET /api/tasks
// @desc    Get all tasks
router.get('/', getTasks);

// @route   GET /api/tasks/templates
// @desc    Get all task templates
router.get('/templates', getTemplates);

// @route   GET /api/tasks/:id
// @desc    Get single task
router.get('/:id', getTask);

// @route   POST /api/tasks
// @desc    Create task
router.post(
  '/',
  [body('title', 'Title is required').notEmpty()],
  createTask
);

// @route   PUT /api/tasks/:id
// @desc    Update task
router.put('/:id', updateTask);

// @route   DELETE /api/tasks/:id
// @desc    Delete task
router.delete('/:id', deleteTask);

// Comment routes
// @route   POST /api/tasks/:id/comments
// @desc    Add comment to task
router.post(
  '/:id/comments',
  [body('text', 'Comment text is required').notEmpty()],
  addComment
);

// @route   DELETE /api/tasks/:id/comments/:commentId
// @desc    Delete comment from task
router.delete('/:id/comments/:commentId', deleteComment);

// Collaborator routes
// @route   POST /api/tasks/:id/collaborators
// @desc    Add collaborator to task
router.post(
  '/:id/collaborators',
  [body('collaboratorEmail', 'Email is required').isEmail()],
  addCollaborator
);

// @route   DELETE /api/tasks/:id/collaborators/:collaboratorId
// @desc    Remove collaborator from task
router.delete('/:id/collaborators/:collaboratorId', removeCollaborator);

// Template routes
// @route   POST /api/tasks/:id/create-template
// @desc    Create template from task
router.post('/:id/create-template', createTemplate);

// @route   POST /api/tasks/from-template/:templateId
// @desc    Create task from template
router.post('/from-template/:templateId', createFromTemplate);

// Activity log route
// @route   GET /api/tasks/:id/activity
// @desc    Get activity log for task
router.get('/:id/activity', getActivityLog);

module.exports = router;
