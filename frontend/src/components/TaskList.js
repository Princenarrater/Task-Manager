import React, { useState, useEffect } from 'react';
import TaskItem from './TaskItem';
import TaskForm from './TaskForm';
import { taskAPI } from '../utils/api';
import { showError, showSuccess } from '../utils/toast';
import '../styles/tasklist.css';

const TaskList = () => {
  const [tasks, setTasks] = useState([]);
  const [filter, setFilter] = useState('all');
  const [loading, setLoading] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [showForm, setShowForm] = useState(false);

  // Fetch tasks
  const fetchTasks = useCallback(async () => {
    setLoading(true);
    try {
      const params = {};
      if (filter !== 'all') {
        params.status = filter;
      }
      const response = await taskAPI.getTasks(params);
      setTasks(response.data.tasks);
    } catch (error) {
      const message = error.response?.data?.message || 'Failed to load tasks';
      showError(message);
    } finally {
      setLoading(false);
    }
  },[filter]);

  useEffect(() => {
    fetchTasks();
  }, [fetchTasks]);

  const handleTaskCreated = () => {
    setEditingTask(null);
    setShowForm(false);
    fetchTasks();
  };

  const handleEdit = (task) => {
    setEditingTask(task);
    setShowForm(true);
  };

  const handleCancel = () => {
    setEditingTask(null);
    setShowForm(false);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this task?')) {
      try {
        await taskAPI.deleteTask(id);
        showSuccess('Task deleted successfully!');
        fetchTasks();
      } catch (error) {
        const message = error.response?.data?.message || 'Failed to delete task';
        showError(message);
      }
    }
  };

  const handleStatusChange = async (id, newStatus) => {
    try {
      await taskAPI.updateTask(id, { status: newStatus });
      showSuccess(
        newStatus === 'completed'
          ? 'Task marked as completed!'
          : 'Task marked as pending!'
      );
      fetchTasks();
    } catch (error) {
      const message = error.response?.data?.message || 'Failed to update task';
      showError(message);
    }
  };

  return (
    <div className="tasklist-container">
      <div className="tasklist-header">
        <h2>My Tasks</h2>
        {!showForm && (
          <button
            onClick={() => setShowForm(true)}
            className="btn-add-task"
          >
            + New Task
          </button>
        )}
      </div>

      {showForm && (
        <TaskForm
          onTaskCreated={handleTaskCreated}
          editingTask={editingTask}
          onCancel={handleCancel}
        />
      )}

      <div className="filter-buttons">
        <button
          className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
          onClick={() => setFilter('all')}
        >
          All Tasks
        </button>
        <button
          className={`filter-btn ${filter === 'pending' ? 'active' : ''}`}
          onClick={() => setFilter('pending')}
        >
          Pending
        </button>
        <button
          className={`filter-btn ${filter === 'completed' ? 'active' : ''}`}
          onClick={() => setFilter('completed')}
        >
          Completed
        </button>
      </div>

      <div className="tasks-content">
        {loading ? (
          <div className="loading">Loading tasks...</div>
        ) : tasks.length === 0 ? (
          <div className="no-tasks">
            <p>No tasks found. Create your first task to get started!</p>
          </div>
        ) : (
          <div className="tasks-grid">
            {tasks.map((task) => (
              <TaskItem
                key={task._id}
                task={task}
                onEdit={handleEdit}
                onDelete={handleDelete}
                onStatusChange={handleStatusChange}
                loading={loading}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default TaskList;
