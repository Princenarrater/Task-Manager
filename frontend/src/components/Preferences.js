import React, { useState, useEffect } from 'react';
import { authAPI } from '../utils/api';
import { showError, showSuccess } from '../utils/toast';
import '../styles/preferences.css';

const Preferences = () => {
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [preferences, setPreferences] = useState({
    darkMode: false,
    emailNotifications: true,
    taskReminders: true,
    defaultTaskCategory: 'personal',
    defaultTaskPriority: 'medium',
    defaultReminderTime: '1day',
  });

  useEffect(() => {
    fetchPreferences();
  }, []);

  const fetchPreferences = async () => {
    try {
      const response = await authAPI.getPreferences();
      setPreferences(response.data.preferences);
    } catch (error) {
      showError('Failed to load preferences');
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setPreferences((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      await authAPI.updatePreferences(preferences);
      showSuccess('Preferences saved successfully!');
      // Apply dark mode immediately if changed
      if (preferences.darkMode) {
        document.body.classList.add('dark-mode');
        localStorage.setItem('darkMode', 'true');
      } else {
        document.body.classList.remove('dark-mode');
        localStorage.setItem('darkMode', 'false');
      }
    } catch (error) {
      const message = error.response?.data?.message || 'Failed to save preferences';
      showError(message);
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return <div className="preferences-container loading">Loading preferences...</div>;
  }

  return (
    <div className="preferences-container">
      <h2>Settings & Preferences</h2>
      
      <form onSubmit={handleSubmit} className="preferences-form">
        <div className="preference-section">
          <h3>Display Settings</h3>
          
          <div className="preference-item">
            <label htmlFor="darkMode">
              <input
                type="checkbox"
                id="darkMode"
                name="darkMode"
                checked={preferences.darkMode}
                onChange={handleChange}
              />
              <span>Dark Mode</span>
            </label>
            <p className="preference-description">Enable dark theme for the application</p>
          </div>
        </div>

        <div className="preference-section">
          <h3>Notification Settings</h3>
          
          <div className="preference-item">
            <label htmlFor="emailNotifications">
              <input
                type="checkbox"
                id="emailNotifications"
                name="emailNotifications"
                checked={preferences.emailNotifications}
                onChange={handleChange}
              />
              <span>Email Notifications</span>
            </label>
            <p className="preference-description">Receive email notifications for task updates</p>
          </div>

          <div className="preference-item">
            <label htmlFor="taskReminders">
              <input
                type="checkbox"
                id="taskReminders"
                name="taskReminders"
                checked={preferences.taskReminders}
                onChange={handleChange}
              />
              <span>Task Reminders</span>
            </label>
            <p className="preference-description">Receive reminders for upcoming task deadlines</p>
          </div>

          <div className="preference-item">
            <label htmlFor="defaultReminderTime">
              <span>Default Reminder Time Before Deadline</span>
            </label>
            <select
              id="defaultReminderTime"
              name="defaultReminderTime"
              value={preferences.defaultReminderTime}
              onChange={handleChange}
              className="preference-select"
            >
              <option value="5min">5 minutes</option>
              <option value="15min">15 minutes</option>
              <option value="1hour">1 hour</option>
              <option value="1day">1 day</option>
            </select>
          </div>
        </div>

        <div className="preference-section">
          <h3>Task Defaults</h3>
          
          <div className="preference-item">
            <label htmlFor="defaultTaskCategory">
              <span>Default Task Category</span>
            </label>
            <select
              id="defaultTaskCategory"
              name="defaultTaskCategory"
              value={preferences.defaultTaskCategory}
              onChange={handleChange}
              className="preference-select"
            >
              <option value="personal">Personal</option>
              <option value="work">Work</option>
              <option value="shopping">Shopping</option>
              <option value="health">Health</option>
              <option value="education">Education</option>
              <option value="other">Other</option>
            </select>
            <p className="preference-description">Category assigned to new tasks by default</p>
          </div>

          <div className="preference-item">
            <label htmlFor="defaultTaskPriority">
              <span>Default Task Priority</span>
            </label>
            <select
              id="defaultTaskPriority"
              name="defaultTaskPriority"
              value={preferences.defaultTaskPriority}
              onChange={handleChange}
              className="preference-select"
            >
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
            </select>
            <p className="preference-description">Priority level assigned to new tasks by default</p>
          </div>
        </div>

        <div className="preferences-buttons">
          <button type="submit" disabled={saving} className="btn-primary">
            {saving ? 'Saving...' : 'Save Preferences'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default Preferences;
