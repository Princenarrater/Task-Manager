# 🚀 Implementation Guide - Enhanced Task Management Features

This guide explains how to use all the new features that have been implemented in the Task Management System.

---

## 📋 Table of Contents

1. [Task Categories/Tags](#task-categoriestags)
2. [Recurring Tasks](#recurring-tasks)
3. [Comments/Notes](#commentsnotes)
4. [Collaborative Tasks](#collaborative-tasks)
5. [Reminders](#reminders)
6. [Export to PDF](#export-to-pdf)
7. [Dark Mode](#dark-mode)
8. [Search Functionality](#search-functionality)
9. [Activity History](#activity-history)
10. [User Profile Settings](#user-profile-settings)
11. [Task Templates](#task-templates)
12. [Calendar View](#calendar-view)

---

## Task Categories/Tags

### What's New
Tasks can now be organized into 6 categories:
- 💼 Work
- 👤 Personal
- 🛒 Shopping
- 🏥 Health
- 📚 Education
- 📌 Other

You can also add multiple custom tags to each task.

### How to Use

**In TaskForm Component:**
```javascript
// Category is selected from dropdown
<select name="category" value={formData.category} onChange={handleChange}>
  <option value="work">Work</option>
  <option value="personal">Personal</option>
  {/* ... other options ... */}
</select>

// Tags are comma-separated
<input 
  value={formData.tags}
  placeholder="e.g., urgent, important, review"
/>
```

**In TaskItem Display:**
- Category badge shows with emoji icon
- Tags displayed as blue badges below task description
- Filter by category in SearchBar

**API Usage:**
```javascript
// Create task with category and tags
await taskAPI.createTask({
  title: 'Project Setup',
  category: 'work',
  tags: ['sprint1', 'planning']
});

// Filter tasks by category
const workTasks = await taskAPI.getTasks({ category: 'work' });

// Filter tasks by tags
const urgentTasks = await taskAPI.getTasks({ tags: 'urgent,important' });
```

---

## Recurring Tasks

### What's New
Tasks can now be set to repeat automatically:
- Daily
- Weekly (with specific days)
- Monthly
- Yearly

### How to Use

**In TaskForm Component:**
```javascript
// Enable recurring
<label>
  <input type="checkbox" 
    checked={formData.recurrence.isRecurring}
    onChange={(e) => handleRecurrenceChange('isRecurring', e.target.checked)}
  />
  Make this task recurring
</label>

// Select frequency
<select value={formData.recurrence.frequency}>
  <option value="daily">Daily</option>
  <option value="weekly">Weekly</option>
  <option value="monthly">Monthly</option>
  <option value="yearly">Yearly</option>
</select>

// Optional: Set end date
<input type="date" 
  value={formData.recurrence.endDate}
  onChange={(e) => handleRecurrenceChange('endDate', e.target.value)}
/>
```

**API Usage:**
```javascript
await taskAPI.createTask({
  title: 'Weekly Team Meeting',
  recurrence: {
    isRecurring: true,
    frequency: 'weekly',
    daysOfWeek: [1, 3, 5], // Monday, Wednesday, Friday
    endDate: '2026-12-31'
  }
});
```

**Database Schema:**
```javascript
{
  isRecurring: Boolean,
  frequency: 'daily'|'weekly'|'monthly'|'yearly',
  endDate: Date,
  daysOfWeek: [Number], // 0-6 for weekly
  dayOfMonth: Number // for monthly
}
```

---

## Comments/Notes

### What's New
Tasks now support threaded comments for collaboration:
- Add comments to any task
- See who commented and when
- Delete your own comments

### How to Use

**TaskComments Component:**
```javascript
<TaskComments 
  taskId={task._id}
  comments={task.comments}
  currentUserId={userId}
  onCommentAdded={refreshTask}
/>
```

**Adding Comments:**
```javascript
// In TaskForm or task detail view
const handleAddComment = async (text) => {
  await taskAPI.addComment(taskId, { text });
  // UI updates via onCommentAdded callback
};
```

**API Usage:**
```javascript
// Add comment
await taskAPI.addComment(taskId, {
  text: 'This looks great! Ready for review.'
});

// Delete comment
await taskAPI.deleteComment(taskId, commentId);
```

**Comment Display:**
- Shows author name and timestamp
- Delete button for comment owner or task owner
- Formatted nicely in ActivityHistory

---

## Collaborative Tasks

### What's New
Tasks can now be shared with team members:
- Add collaborators by email
- Collaborators can view and comment on tasks
- Manage collaborator list

### How to Use

**In TaskForm:**
```javascript
// Comma-separated email addresses
<input 
  placeholder="user1@example.com, user2@example.com"
  value={formData.collaborators}
  onChange={(e) => setFormData({...formData, collaborators: e.target.value})}
/>
```

**Adding Collaborators:**
```javascript
// Via API
await taskAPI.addCollaborator(taskId, {
  collaboratorEmail: 'colleague@example.com'
});
```

**TaskItem Display:**
- Shows collaborator count (👥 2 collaborators)
- Collaborators can see tasks shared with them

**Database:**
```javascript
collaborators: [
  {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  }
]
```

---

## Reminders

### What's New
Multiple reminders can be set for each task:
- Notification reminders
- Email reminders
- Popup reminders
- Flexible timing (5min to 1day before deadline)

### How to Use

**In TaskForm:**
```javascript
// Add multiple reminders
{formData.reminders.map((reminder, index) => (
  <div key={index}>
    <select value={reminder.type} onChange={(e) => handleReminderChange(index, 'type', e.target.value)}>
      <option value="notification">Notification</option>
      <option value="email">Email</option>
      <option value="popup">Popup</option>
    </select>
    
    <select value={reminder.time} onChange={(e) => handleReminderChange(index, 'time', e.target.value)}>
      <option value="5min">5 minutes</option>
      <option value="15min">15 minutes</option>
      <option value="1hour">1 hour</option>
      <option value="1day">1 day</option>
    </select>
  </div>
))}

// Add another reminder button
<button onClick={() => addReminder()}>+ Add Another Reminder</button>
```

**API Usage:**
```javascript
await taskAPI.createTask({
  title: 'Project Deadline',
  deadline: '2026-04-25T17:00:00Z',
  reminders: [
    { type: 'notification', time: '1day' },
    { type: 'email', time: '1hour' },
    { type: 'popup', time: '5min' }
  ]
});
```

**Reminder Schema:**
```javascript
{
  type: 'email'|'notification'|'popup',
  time: '5min'|'15min'|'1hour'|'1day'|'custom',
  customMinutes: Number, // if custom
  isActive: Boolean
}
```

---

## Export to PDF

### What's New
Export tasks to HTML/PDF or CSV format:
- Individual task export
- Bulk export all tasks
- Summary statistics
- Formatted for printing

### How to Use

**Utility Functions:**
```javascript
import { 
  exportTasksToPDF, 
  exportSingleTaskToPDF,
  exportTasksToCSV 
} from '../utils/export';

// Export all tasks
exportTasksToPDF(tasks, 'John Doe');

// Export single task
exportSingleTaskToPDF(task, 'John Doe');

// Export as CSV
exportTasksToCSV(tasks, 'my_tasks.csv');
```

**In Components:**
```javascript
<button onClick={() => exportTasksToPDF(tasks, userName)}>
  📥 Export to PDF
</button>

<button onClick={() => exportTasksToCSV(tasks)}>
  📊 Export to CSV
</button>
```

**What's Included in Export:**
- Task title, description, category
- Priority, status, deadline
- Tags, collaborators count
- Comments (in single task export)
- Statistics summary

---

## Dark Mode

### What's New
Users can enable dark mode from preferences:
- Toggle in Settings
- Persisted to user preferences
- Applied across entire application
- Respects system theme preference

### How to Use

**In Preferences Component:**
```javascript
<label>
  <input
    type="checkbox"
    name="darkMode"
    checked={preferences.darkMode}
    onChange={handleChange}
  />
  Dark Mode
</label>
```

**Activation:**
```javascript
// When user toggles dark mode
if (preferences.darkMode) {
  document.body.classList.add('dark-mode');
  localStorage.setItem('darkMode', 'true');
} else {
  document.body.classList.remove('dark-mode');
  localStorage.setItem('darkMode', 'false');
}
```

**CSS Support:**
```css
body.dark-mode {
  background-color: #1a1a1a;
  color: #e0e0e0;
}

body.dark-mode .task-item {
  background-color: #2d2d2d;
  color: #e0e0e0;
}
```

---

## Search Functionality

### What's New
Advanced search with:
- Full-text search across title, description, tags
- Filter by category, priority
- Sort by date, deadline, priority
- Real-time search results

### How to Use

**SearchBar Component:**
```javascript
<SearchBar 
  onSearch={(query) => handleSearch(query)}
  onFilterChange={(filters) => handleFilterChange(filters)}
/>
```

**Search API:**
```javascript
// Search with query
const results = await taskAPI.getTasks({ search: 'urgent' });

// Multi-criteria search
const results = await taskAPI.getTasks({
  category: 'work',
  priority: 'high',
  search: 'project',
  sortBy: 'deadline'
});
```

**Query Parameters:**
- `search` - Search in title, description, tags
- `category` - Filter by category
- `priority` - Filter by priority
- `tags` - Filter by specific tags
- `sortBy` - Sort by 'createdAt', 'deadline', 'priority'

---

## Activity History

### What's New
Track all changes to a task:
- Task creation and updates
- Comments added/deleted
- Collaborators added/removed
- Status changes
- Timestamps and user info

### How to Use

**ActivityHistory Component:**
```javascript
<ActivityHistory taskId={taskId} />
```

**API Usage:**
```javascript
// Get activity log
const response = await taskAPI.getActivityLog(taskId);
const activities = response.data.activityLog;
```

**Activity Log Entry:**
```javascript
{
  action: 'created'|'updated'|'commented'|'deleted',
  user: { _id, name },
  timestamp: Date,
  details: String
}
```

**Display Format:**
- Timeline view
- Action icon and name
- User who made the change
- Timestamp
- Additional details

---

## User Profile Settings

### What's New
Manage user profile and preferences:
- Update name, bio, phone, location
- Add profile avatar
- Customize default task settings
- Enable/disable notifications

### How to Use

**UserProfile Component:**
```javascript
<UserProfile user={currentUser} onProfileUpdate={handleProfileUpdate} />
```

**Edit Profile Form:**
```javascript
// User can edit:
- Name
- Bio (max 200 characters)
- Phone number
- Location
- Avatar URL
```

**API Usage:**
```javascript
await authAPI.updateProfile({
  name: 'John Doe',
  bio: 'Software Engineer',
  phone: '+1-234-567-8900',
  location: 'San Francisco, CA',
  avatar: 'https://example.com/avatar.jpg'
});
```

**Preferences Component:**
```javascript
<Preferences />
```

**Customizable Preferences:**
- Dark Mode toggle
- Email notifications on/off
- Task reminders on/off
- Default category for new tasks
- Default priority level
- Default reminder time

---

## Task Templates

### What's New
Create reusable task templates:
- Save recurring task structures
- Create new tasks from templates
- Manage templates library
- Quick task creation

### How to Use

**Create Template from Existing Task:**
```javascript
// In task detail view
await taskAPI.createTemplate(taskId);
```

**TaskTemplates Component:**
```javascript
<TaskTemplates onTaskCreated={refreshTasks} />
```

**Use Template to Create Task:**
```javascript
// Click "Use Template" button or
await taskAPI.createFromTemplate(templateId);
```

**What Gets Saved in Template:**
- Title, description
- Category, priority
- Tags, reminders
- Recurrence settings
- Default collaborators

**Template Management:**
- View all templates in TaskTemplates component
- Delete templates no longer needed
- Create multiple tasks from same template

---

## Calendar View

### What's New
Visual calendar view of tasks:
- Monthly calendar grid
- Task dots colored by priority
- Quick overview of workload
- Click to see tasks on specific date

### How to Use

**CalendarView Component:**
```javascript
<CalendarView tasks={allTasks} />
```

**Calendar Features:**
- Navigate between months
- High/Medium/Low priority colored dots
- Shows today's date highlighted
- +N indicator for multiple tasks per day
- Legend showing priority colors
- Responsive mobile design

**Task Dots:**
- 🔴 Red = High priority
- 🟠 Orange = Medium priority
- 🟢 Green = Low priority

**Navigation:**
- Previous/Next month buttons
- Current month and year displayed
- Automatic date formatting

---

## 🔧 Integration in Dashboard

All these features can be integrated into the main Dashboard:

```javascript
// In Dashboard.js
import SearchBar from '../components/SearchBar';
import CalendarView from '../components/CalendarView';
import TaskTemplates from '../components/TaskTemplates';
import UserProfile from '../components/UserProfile';
import Preferences from '../components/Preferences';
import ActivityHistory from '../components/ActivityHistory';

function Dashboard() {
  return (
    <>
      {/* Search and Filter */}
      <SearchBar onSearch={...} onFilterChange={...} />
      
      {/* Create Task Form */}
      <TaskForm onTaskCreated={...} />
      
      {/* Calendar View */}
      <CalendarView tasks={tasks} />
      
      {/* Task List */}
      <TaskList tasks={filteredTasks} />
      
      {/* Templates */}
      <TaskTemplates onTaskCreated={...} />
      
      {/* Settings (on separate page) */}
      <UserProfile user={user} />
      <Preferences />
    </>
  );
}
```

---

## 📱 Mobile Responsiveness

All new components are fully responsive:
- Touch-friendly buttons
- Stacked layouts on small screens
- Readable text sizes
- Optimized spacing

---

## ⚡ Performance Tips

1. **Search:** Debounce search input to reduce API calls
2. **Comments:** Load comments on demand
3. **Templates:** Cache template list
4. **Calendar:** Only render visible months
5. **Activity Log:** Paginate for large histories

---

## 🔐 Security Notes

- All endpoints require authentication token
- User can only access own tasks
- Collaborators need explicit permission
- Email verification for new users
- Rate limiting recommended for production

---

## 🐛 Troubleshooting

**Tags not saving?**
- Ensure tags are properly split by comma
- Check for trailing spaces in tag names

**Collaborators not receiving tasks?**
- Verify email address is registered
- Check if user accepted collaboration invite

**Reminders not triggering?**
- Ensure browser notifications are enabled
- Check email notifications preference
- Verify deadline is in future

**Dark mode not persisting?**
- Clear browser cache
- Check localStorage is enabled
- Verify preference saved to database

---

**Version:** 2.0
**Last Updated:** April 2026
**Compatibility:** All modern browsers
