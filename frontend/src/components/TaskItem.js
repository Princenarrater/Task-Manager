import React from 'react';
import '../styles/taskitem.css';

const TaskItem = ({ task, onEdit, onDelete, onStatusChange, loading = false, onViewDetails }) => {
  const formatDate = (dateString) => {
    if (!dateString) return 'No deadline';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  const getPriorityClass = (priority) => {
    return `priority-${priority}`;
  };

  const getCategoryEmoji = (category) => {
    const emojis = {
      work: '💼',
      personal: '👤',
      shopping: '🛒',
      health: '🏥',
      education: '📚',
      other: '📌',
    };
    return emojis[category] || '📌';
  };

  const handleStatusChange = () => {
    const newStatus = task.status === 'completed' ? 'pending' : 'completed';
    onStatusChange(task._id, newStatus);
  };

  const isOverdue = () => {
    if (!task.deadline) return false;
    return new Date(task.deadline) < new Date() && task.status === 'pending';
  };

  return (
    <div className={`task-item ${task.status === 'completed' ? 'completed' : ''} ${isOverdue() ? 'overdue' : ''}`}>
      <div className="task-header">
        <div className="task-checkbox-title">
          <input
            type="checkbox"
            checked={task.status === 'completed'}
            onChange={handleStatusChange}
            disabled={loading}
            className="task-checkbox"
          />
          <div className="task-title-info">
            <h4 className="task-title">{task.title}</h4>
            {task.description && (
              <p className="task-description">{task.description}</p>
            )}
          </div>
        </div>
        <div className="task-header-badges">
          {task.category && (
            <span className="category-badge" title={task.category}>
              {getCategoryEmoji(task.category)} {task.category}
            </span>
          )}
          <span className={`badge ${getPriorityClass(task.priority)}`}>
            {task.priority.charAt(0).toUpperCase() + task.priority.slice(1)}
          </span>
        </div>
      </div>

      <div className="task-meta">
        <span className={`task-deadline ${isOverdue() ? 'overdue-text' : ''}`}>
          📅 {formatDate(task.deadline)}
          {isOverdue() && <span className="overdue-label"> OVERDUE</span>}
        </span>
        <span className={`task-status ${task.status}`}>
          {task.status === 'completed' ? '✓ Completed' : '○ Pending'}
        </span>
      </div>

      {/* Tags */}
      {task.tags && task.tags.length > 0 && (
        <div className="task-tags">
          {task.tags.map((tag, index) => (
            <span key={index} className="tag-badge">
              {tag}
            </span>
          ))}
        </div>
      )}

      {/* Collaborators and Comments Info */}
      <div className="task-extras">
        {task.collaborators && task.collaborators.length > 0 && (
          <div className="task-collaborators">
            <span className="info-icon">👥</span>
            <span className="info-text">{task.collaborators.length} collaborator{task.collaborators.length !== 1 ? 's' : ''}</span>
          </div>
        )}
        {task.comments && task.comments.length > 0 && (
          <div className="task-comments-info">
            <span className="info-icon">💬</span>
            <span className="info-text">{task.comments.length} comment{task.comments.length !== 1 ? 's' : ''}</span>
          </div>
        )}
        {task.recurrence && task.recurrence.isRecurring && (
          <div className="task-recurring">
            <span className="info-icon">🔄</span>
            <span className="info-text">{task.recurrence.frequency}</span>
          </div>
        )}
      </div>

      <div className="task-actions">
        <button
          onClick={() => onViewDetails && onViewDetails(task._id)}
          className="btn-icon btn-view"
          title="View details"
          disabled={loading}
        >
          👁️ View
        </button>
        <button
          onClick={() => onEdit(task)}
          className="btn-icon btn-edit"
          title="Edit task"
          disabled={loading}
        >
          ✏️ Edit
        </button>
        <button
          onClick={() => onDelete(task._id)}
          className="btn-icon btn-delete"
          title="Delete task"
          disabled={loading}
        >
          🗑️ Delete
        </button>
      </div>
    </div>
  );
};

export default TaskItem;
