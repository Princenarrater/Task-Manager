import React, { useState, useEffect } from 'react';
import { taskAPI } from '../utils/api';
import { showError, showSuccess } from '../utils/toast';
import '../styles/tasktemplates.css';

const TaskTemplates = ({ onTaskCreated }) => {
  const [templates, setTemplates] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchTemplates();
  }, []);

  const fetchTemplates = async () => {
    try {
      const response = await taskAPI.getTemplates();
      setTemplates(response.data.templates);
    } catch (error) {
      showError('Failed to load templates');
    } finally {
      setLoading(false);
    }
  };

  const handleCreateFromTemplate = async (templateId) => {
    try {
      await taskAPI.createFromTemplate(templateId);
      showSuccess('Task created from template!');
      if (onTaskCreated) {
        onTaskCreated();
      }
    } catch (error) {
      const message = error.response?.data?.message || 'Failed to create task from template';
      showError(message);
    }
  };

  const handleDeleteTemplate = async (templateId) => {
    if (window.confirm('Are you sure you want to delete this template?')) {
      try {
        await taskAPI.deleteTask(templateId);
        showSuccess('Template deleted successfully!');
        setTemplates(templates.filter(t => t._id !== templateId));
      } catch (error) {
        showError('Failed to delete template');
      }
    }
  };

  if (loading) {
    return <div className="task-templates-container loading">Loading templates...</div>;
  }

  return (
    <div className="task-templates-container">
      <h3>Task Templates</h3>
      
      {templates.length === 0 ? (
        <p className="no-templates">No templates yet. Create a task and save it as a template!</p>
      ) : (
        <div className="templates-grid">
          {templates.map((template) => (
            <div key={template._id} className="template-card">
              <h4>{template.title}</h4>
              {template.description && (
                <p className="template-description">{template.description}</p>
              )}
              
              <div className="template-info">
                {template.category && (
                  <span className="template-badge category">{template.category}</span>
                )}
                {template.priority && (
                  <span className={`template-badge priority priority-${template.priority}`}>
                    {template.priority}
                  </span>
                )}
              </div>

              {template.tags && template.tags.length > 0 && (
                <div className="template-tags">
                  {template.tags.map((tag, index) => (
                    <span key={index} className="tag">{tag}</span>
                  ))}
                </div>
              )}

              <div className="template-actions">
                <button
                  onClick={() => handleCreateFromTemplate(template._id)}
                  className="btn-primary-small"
                  title="Create a task from this template"
                >
                  Use Template
                </button>
                <button
                  onClick={() => handleDeleteTemplate(template._id)}
                  className="btn-danger-small"
                  title="Delete this template"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default TaskTemplates;
