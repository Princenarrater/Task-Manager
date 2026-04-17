import React, { useState } from 'react';
import { taskAPI } from '../utils/api';
import { showError, showSuccess } from '../utils/toast';
import '../styles/taskform.css';

const TaskForm = ({ onTaskCreated, editingTask = null, onCancel = null }) => {
  const [formData, setFormData] = useState({
    title: editingTask?.title || '',
    description: editingTask?.description || '',
    deadline: editingTask?.deadline
      ? editingTask.deadline.split('T')[0]
      : '',
    priority: editingTask?.priority || 'medium',
    category: editingTask?.category || 'personal',
    tags: editingTask?.tags ? editingTask.tags.join(', ') : '',
    reminders: editingTask?.reminders || [{ type: 'notification', time: '1day' }],
    recurrence: editingTask?.recurrence || { isRecurring: false },
    collaborators: editingTask?.collaborators?.map(c => c.email).join(', ') || '',
  });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleTagsChange = (e) => {
    const { value } = e.target;
    setFormData((prev) => ({
      ...prev,
      tags: value,
    }));
  };

  const handleReminderChange = (index, field, value) => {
    const newReminders = [...formData.reminders];
    newReminders[index] = { ...newReminders[index], [field]: value };
    setFormData((prev) => ({
      ...prev,
      reminders: newReminders,
    }));
  };

  const addReminder = () => {
    setFormData((prev) => ({
      ...prev,
      reminders: [...prev.reminders, { type: 'notification', time: '1day' }],
    }));
  };

  const removeReminder = (index) => {
    setFormData((prev) => ({
      ...prev,
      reminders: prev.reminders.filter((_, i) => i !== index),
    }));
  };

  const handleRecurrenceChange = (field, value) => {
    setFormData((prev) => ({
      ...prev,
      recurrence: {
        ...prev.recurrence,
        [field]: value,
      },
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Validation
    if (!formData.title.trim()) {
      showError('Task title is required');
      return;
    }

    setLoading(true);
    try {
      const submitData = {
        title: formData.title,
        description: formData.description,
        deadline: formData.deadline || null,
        priority: formData.priority,
        category: formData.category,
        tags: formData.tags
          .split(',')
          .map(tag => tag.trim())
          .filter(tag => tag !== ''),
        reminders: formData.reminders,
        recurrence: formData.recurrence,
        collaborators: formData.collaborators
          .split(',')
          .map(c => c.trim())
          .filter(c => c !== ''),
      };

      if (editingTask) {
        await taskAPI.updateTask(editingTask._id, submitData);
        showSuccess('Task updated successfully!');
      } else {
        await taskAPI.createTask(submitData);
        showSuccess('Task created successfully!');
        setFormData({
          title: '',
          description: '',
          deadline: '',
          priority: 'medium',
          category: 'personal',
          tags: '',
          reminders: [{ type: 'notification', time: '1day' }],
          recurrence: { isRecurring: false },
          collaborators: '',
        });
      }
      onTaskCreated();
    } catch (error) {
      const message = error.response?.data?.message || 'Failed to save task';
      showError(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="task-form-container">
      <h3>{editingTask ? 'Edit Task' : 'Create New Task'}</h3>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="title">Task Title *</label>
          <input
            type="text"
            id="title"
            name="title"
            value={formData.title}
            onChange={handleChange}
            placeholder="Enter task title"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="description">Description</label>
          <textarea
            id="description"
            name="description"
            value={formData.description}
            onChange={handleChange}
            placeholder="Enter task description"
            rows="3"
          ></textarea>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="category">Category</label>
            <select
              id="category"
              name="category"
              value={formData.category}
              onChange={handleChange}
            >
              <option value="personal">Personal</option>
              <option value="work">Work</option>
              <option value="shopping">Shopping</option>
              <option value="health">Health</option>
              <option value="education">Education</option>
              <option value="other">Other</option>
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="priority">Priority</label>
            <select
              id="priority"
              name="priority"
              value={formData.priority}
              onChange={handleChange}
            >
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
            </select>
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="deadline">Deadline</label>
            <input
              type="date"
              id="deadline"
              name="deadline"
              value={formData.deadline}
              onChange={handleChange}
            />
          </div>
        </div>

        <div className="form-group">
          <label htmlFor="tags">Tags (comma separated)</label>
          <input
            type="text"
            id="tags"
            value={formData.tags}
            onChange={handleTagsChange}
            placeholder="e.g., urgent, important, review"
          />
        </div>

        <div className="form-group">
          <label htmlFor="collaborators">Collaborators (email addresses, comma separated)</label>
          <input
            type="text"
            id="collaborators"
            value={formData.collaborators}
            onChange={(e) => setFormData((prev) => ({ ...prev, collaborators: e.target.value }))}
            placeholder="e.g., user@example.com, another@example.com"
          />
        </div>

        {/* Recurrence Section */}
        <div className="form-group">
          <label>
            <input
              type="checkbox"
              checked={formData.recurrence.isRecurring}
              onChange={(e) => handleRecurrenceChange('isRecurring', e.target.checked)}
            />
            {' '}Make this task recurring
          </label>
        </div>

        {formData.recurrence.isRecurring && (
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="frequency">Frequency</label>
              <select
                id="frequency"
                value={formData.recurrence.frequency || 'daily'}
                onChange={(e) => handleRecurrenceChange('frequency', e.target.value)}
              >
                <option value="daily">Daily</option>
                <option value="weekly">Weekly</option>
                <option value="monthly">Monthly</option>
                <option value="yearly">Yearly</option>
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="endDate">End Date (optional)</label>
              <input
                type="date"
                id="endDate"
                value={formData.recurrence.endDate?.split('T')[0] || ''}
                onChange={(e) => handleRecurrenceChange('endDate', e.target.value)}
              />
            </div>
          </div>
        )}

        {/* Reminders Section */}
        <div className="reminders-section">
          <h4>Reminders</h4>
          {formData.reminders.map((reminder, index) => (
            <div key={index} className="reminder-item form-row">
              <div className="form-group">
                <label>Reminder Type</label>
                <select
                  value={reminder.type}
                  onChange={(e) => handleReminderChange(index, 'type', e.target.value)}
                >
                  <option value="notification">Notification</option>
                  <option value="email">Email</option>
                  <option value="popup">Popup</option>
                </select>
              </div>

              <div className="form-group">
                <label>Time Before Deadline</label>
                <select
                  value={reminder.time}
                  onChange={(e) => handleReminderChange(index, 'time', e.target.value)}
                >
                  <option value="5min">5 minutes</option>
                  <option value="15min">15 minutes</option>
                  <option value="1hour">1 hour</option>
                  <option value="1day">1 day</option>
                </select>
              </div>

              {formData.reminders.length > 1 && (
                <button
                  type="button"
                  onClick={() => removeReminder(index)}
                  className="btn-danger-small"
                >
                  Remove
                </button>
              )}
            </div>
          ))}
          <button type="button" onClick={addReminder} className="btn-secondary-small">
            + Add Another Reminder
          </button>
        </div>

        <div className="form-buttons">
          <button type="submit" disabled={loading} className="btn-primary">
            {loading
              ? editingTask
                ? 'Updating...'
                : 'Creating...'
              : editingTask
              ? 'Update Task'
              : 'Create Task'}
          </button>
          {editingTask && onCancel && (
            <button
              type="button"
              onClick={onCancel}
              className="btn-secondary"
            >
              Cancel
            </button>
          )}
        </div>
      </form>
    </div>
  );
};

export default TaskForm;
