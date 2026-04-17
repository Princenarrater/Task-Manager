# 📚 Task Management System - API Documentation

## Enhanced Features API

This document describes all the new API endpoints added to support advanced task management features.

---

## 🔐 Authentication Endpoints

### Update User Profile
**Endpoint:** `PUT /api/auth/profile`

**Headers:**
```
Authorization: Bearer <token>
Content-Type: application/json
```

**Request Body:**
```json
{
  "name": "John Doe",
  "bio": "Software Developer",
  "phone": "+1-234-567-8900",
  "location": "San Francisco, CA",
  "avatar": "https://example.com/avatar.jpg"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Profile updated successfully",
  "user": {
    "_id": "...",
    "name": "John Doe",
    "email": "john@example.com",
    "profile": {
      "bio": "Software Developer",
      "phone": "+1-234-567-8900",
      "location": "San Francisco, CA",
      "avatar": "https://example.com/avatar.jpg"
    }
  }
}
```

---

### Update User Preferences
**Endpoint:** `PUT /api/auth/preferences`

**Headers:**
```
Authorization: Bearer <token>
Content-Type: application/json
```

**Request Body:**
```json
{
  "darkMode": true,
  "emailNotifications": true,
  "taskReminders": true,
  "defaultTaskCategory": "work",
  "defaultTaskPriority": "high",
  "defaultReminderTime": "1day"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Preferences updated successfully",
  "preferences": {
    "darkMode": true,
    "emailNotifications": true,
    "taskReminders": true,
    "defaultTaskCategory": "work",
    "defaultTaskPriority": "high",
    "defaultReminderTime": "1day"
  }
}
```

### Get User Preferences
**Endpoint:** `GET /api/auth/preferences`

**Headers:**
```
Authorization: Bearer <token>
```

**Response:**
```json
{
  "success": true,
  "preferences": { ... }
}
```

---

## 📋 Task Endpoints (Enhanced)

### Get All Tasks (with Advanced Filters)
**Endpoint:** `GET /api/tasks`

**Query Parameters:**
- `status` - "pending" or "completed"
- `priority` - "low", "medium", or "high"
- `category` - "work", "personal", "shopping", "health", "education", "other"
- `tags` - comma-separated tag names
- `search` - search in title, description, tags
- `sortBy` - "createdAt", "deadline", or "priority"
- `includeTemplates` - "true" or "false"

**Example:**
```
GET /api/tasks?category=work&priority=high&search=urgent&sortBy=deadline
```

**Response:**
```json
{
  "success": true,
  "count": 5,
  "tasks": [
    {
      "_id": "...",
      "title": "Complete Project",
      "description": "Finish the new feature",
      "category": "work",
      "priority": "high",
      "status": "pending",
      "deadline": "2026-04-25T00:00:00Z",
      "tags": ["urgent", "important"],
      "collaborators": [...],
      "comments": [...],
      "reminders": [...],
      "recurrence": {...},
      "activityLog": [...]
    }
  ]
}
```

---

## 💬 Comments Endpoints

### Add Comment to Task
**Endpoint:** `POST /api/tasks/:taskId/comments`

**Headers:**
```
Authorization: Bearer <token>
Content-Type: application/json
```

**Request Body:**
```json
{
  "text": "Great progress on this task! Let's review it tomorrow."
}
```

**Response:**
```json
{
  "success": true,
  "message": "Comment added successfully",
  "task": { ... }
}
```

### Delete Comment
**Endpoint:** `DELETE /api/tasks/:taskId/comments/:commentId`

**Headers:**
```
Authorization: Bearer <token>
```

**Response:**
```json
{
  "success": true,
  "message": "Comment deleted successfully",
  "task": { ... }
}
```

---

## 👥 Collaborator Endpoints

### Add Collaborator to Task
**Endpoint:** `POST /api/tasks/:taskId/collaborators`

**Headers:**
```
Authorization: Bearer <token>
Content-Type: application/json
```

**Request Body:**
```json
{
  "collaboratorEmail": "colleague@example.com"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Collaborator added successfully",
  "task": {
    ...,
    "collaborators": [
      {
        "_id": "...",
        "name": "Jane Smith",
        "email": "colleague@example.com"
      }
    ]
  }
}
```

### Remove Collaborator
**Endpoint:** `DELETE /api/tasks/:taskId/collaborators/:collaboratorId`

**Headers:**
```
Authorization: Bearer <token>
```

**Response:**
```json
{
  "success": true,
  "message": "Collaborator removed successfully",
  "task": { ... }
}
```

---

## 📋 Template Endpoints

### Get All Task Templates
**Endpoint:** `GET /api/tasks/templates`

**Headers:**
```
Authorization: Bearer <token>
```

**Response:**
```json
{
  "success": true,
  "count": 3,
  "templates": [
    {
      "_id": "...",
      "title": "Weekly Report",
      "description": "Template for weekly status reports",
      "category": "work",
      "priority": "medium",
      "tags": ["report", "weekly"],
      "reminders": [...],
      "recurrence": {...},
      "isTemplate": true
    }
  ]
}
```

### Create Template from Task
**Endpoint:** `POST /api/tasks/:taskId/create-template`

**Headers:**
```
Authorization: Bearer <token>
```

**Response:**
```json
{
  "success": true,
  "message": "Template created successfully",
  "template": { ... }
}
```

### Create Task from Template
**Endpoint:** `POST /api/tasks/from-template/:templateId`

**Headers:**
```
Authorization: Bearer <token>
```

**Response:**
```json
{
  "success": true,
  "message": "Task created from template successfully",
  "task": { ... }
}
```

---

## 📊 Activity Log Endpoints

### Get Activity Log for Task
**Endpoint:** `GET /api/tasks/:taskId/activity`

**Headers:**
```
Authorization: Bearer <token>
```

**Response:**
```json
{
  "success": true,
  "activityLog": [
    {
      "action": "created",
      "user": {
        "_id": "...",
        "name": "John Doe"
      },
      "timestamp": "2026-04-18T10:00:00Z",
      "details": "Task created"
    },
    {
      "action": "commented",
      "user": {
        "_id": "...",
        "name": "Jane Smith"
      },
      "timestamp": "2026-04-18T11:30:00Z",
      "details": "Added comment: Looking good..."
    },
    {
      "action": "updated",
      "user": {
        "_id": "...",
        "name": "John Doe"
      },
      "timestamp": "2026-04-18T14:00:00Z",
      "details": "Task updated"
    }
  ]
}
```

---

## 📝 Task Creation with All Features

When creating a task, you can now include:

```json
{
  "title": "Complete Project Milestone",
  "description": "Finish implementing the new dashboard",
  "category": "work",
  "priority": "high",
  "deadline": "2026-04-25T17:00:00Z",
  "tags": ["urgent", "important", "dashboard"],
  "collaborators": ["email1@example.com", "email2@example.com"],
  "reminders": [
    {
      "type": "notification",
      "time": "1day"
    },
    {
      "type": "email",
      "time": "1hour"
    }
  ],
  "recurrence": {
    "isRecurring": true,
    "frequency": "weekly",
    "endDate": "2026-12-31T23:59:59Z",
    "daysOfWeek": [1, 3, 5]
  }
}
```

---

## 🔄 Task Update with All Features

When updating a task, you can modify any fields:

```json
{
  "title": "Updated Title",
  "description": "Updated description",
  "category": "personal",
  "priority": "medium",
  "status": "completed",
  "deadline": "2026-04-30T00:00:00Z",
  "tags": ["updated", "new"],
  "collaborators": ["newuser@example.com"],
  "reminders": [...],
  "recurrence": {...}
}
```

---

## ⚠️ Error Responses

All endpoints return error responses in this format:

```json
{
  "success": false,
  "message": "Error description",
  "errors": [
    {
      "msg": "Validation error message"
    }
  ]
}
```

**Common Error Status Codes:**
- `400` - Bad Request (validation error)
- `401` - Unauthorized (invalid token)
- `403` - Forbidden (not authorized to access resource)
- `404` - Not Found (resource doesn't exist)
- `500` - Server Error

---

## 📦 Feature Summary

✅ **Task Categories** - Organize tasks by type
✅ **Tags** - Label tasks with custom tags
✅ **Recurring Tasks** - Set up repeating tasks
✅ **Comments/Notes** - Collaborate with comments
✅ **Collaborators** - Share tasks with team members
✅ **Reminders** - Get notifications before deadlines
✅ **Task Templates** - Reuse common task structures
✅ **Activity History** - Track all task changes
✅ **Dark Mode** - User preference support
✅ **Search** - Find tasks easily
✅ **Advanced Filtering** - Filter by multiple criteria
✅ **User Profile** - Manage user information
✅ **Export** - Export tasks to PDF/CSV
✅ **Calendar View** - Visualize tasks on calendar

---

## 🚀 Frontend Integration

The frontend provides React components for all features:

- `SearchBar` - Advanced search and filtering
- `UserProfile` - Profile management
- `Preferences` - Settings and preferences
- `TaskComments` - Comments management
- `TaskTemplates` - Template management
- `CalendarView` - Calendar visualization
- `ActivityHistory` - Activity tracking
- Enhanced `TaskForm` - All new fields
- Enhanced `TaskItem` - Display new information

---

## 📱 Usage Examples

### Search and Filter Tasks
```javascript
const filters = {
  category: 'work',
  priority: 'high',
  search: 'urgent',
  sortBy: 'deadline'
};
const response = await taskAPI.getTasks(filters);
```

### Create Task with All Features
```javascript
const taskData = {
  title: 'Project Kickoff',
  category: 'work',
  tags: ['sprint1', 'planning'],
  collaborators: ['team@example.com'],
  reminders: [{ type: 'notification', time: '1day' }],
  recurrence: { isRecurring: true, frequency: 'weekly' }
};
const response = await taskAPI.createTask(taskData);
```

### Export Tasks
```javascript
import { exportTasksToPDF, exportTasksToCSV } from '../utils/export';

exportTasksToPDF(tasks, userName);
exportTasksToCSV(tasks, 'my_tasks.csv');
```

---

**Version:** 2.0
**Last Updated:** April 2026
**Status:** Fully Functional
