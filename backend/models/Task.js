const mongoose = require('mongoose');

const commentSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  text: {
    type: String,
    required: true,
    maxlength: [1000, 'Comment cannot exceed 1000 characters'],
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

const reminderSchema = new mongoose.Schema({
  type: {
    type: String,
    enum: ['email', 'notification', 'popup'],
    default: 'notification',
  },
  time: {
    type: String,
    enum: ['5min', '15min', '1hour', '1day', 'custom'],
    default: '1day',
  },
  customMinutes: {
    type: Number,
  },
  isActive: {
    type: Boolean,
    default: true,
  },
});

const recurrenceSchema = new mongoose.Schema({
  isRecurring: {
    type: Boolean,
    default: false,
  },
  frequency: {
    type: String,
    enum: ['daily', 'weekly', 'monthly', 'yearly'],
  },
  endDate: {
    type: Date,
  },
  daysOfWeek: [Number], // 0-6 for weekly
  dayOfMonth: Number, // for monthly
});

const taskSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Please provide a task title'],
      trim: true,
      maxlength: [100, 'Title cannot be more than 100 characters'],
    },
    description: {
      type: String,
      trim: true,
      maxlength: [500, 'Description cannot be more than 500 characters'],
    },
    status: {
      type: String,
      enum: ['pending', 'completed'],
      default: 'pending',
    },
    priority: {
      type: String,
      enum: ['low', 'medium', 'high'],
      default: 'medium',
    },
    deadline: {
      type: Date,
    },
    category: {
      type: String,
      enum: ['work', 'personal', 'shopping', 'health', 'education', 'other'],
      default: 'personal',
    },
    tags: [
      {
        type: String,
        trim: true,
        maxlength: [20, 'Tag cannot exceed 20 characters'],
      },
    ],
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    collaborators: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
      },
    ],
    comments: [commentSchema],
    reminders: [reminderSchema],
    recurrence: recurrenceSchema,
    isTemplate: {
      type: Boolean,
      default: false,
    },
    templateId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Task',
    },
    activityLog: [
      {
        action: String,
        user: {
          type: mongoose.Schema.Types.ObjectId,
          ref: 'User',
        },
        timestamp: {
          type: Date,
          default: Date.now,
        },
        details: String,
      },
    ],
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model('Task', taskSchema);
