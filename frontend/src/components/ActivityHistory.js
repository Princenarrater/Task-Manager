import React, { useState, useEffect } from 'react';
import { taskAPI } from '../utils/api';
import { showError } from '../utils/toast';
import '../styles/activityhistory.css';

const ActivityHistory = ({ taskId }) => {
  const [activityLog, setActivityLog] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchActivityLog();
  }, [taskId]);

  const fetchActivityLog = async () => {
    try {
      const response = await taskAPI.getActivityLog(taskId);
      setActivityLog(response.data.activityLog || []);
    } catch (error) {
      showError('Failed to load activity history');
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const getActionIcon = (action) => {
    const icons = {
      created: '✓',
      updated: '✏',
      deleted: '✕',
      commented: '💬',
      'added collaborator': '👤',
      'removed collaborator': '👤',
      'created template': '📋',
      'deleted comment': '✕',
      completed: '✓',
    };
    return icons[action] || '•';
  };

  if (loading) {
    return <div className="activity-history-container loading">Loading activity...</div>;
  }

  return (
    <div className="activity-history-container">
      <h4>Activity History</h4>

      {activityLog.length === 0 ? (
        <p className="no-activity">No activity yet</p>
      ) : (
        <div className="activity-timeline">
          {activityLog
            .slice()
            .reverse()
            .map((entry, index) => (
              <div key={index} className="activity-entry">
                <div className="activity-icon">
                  {getActionIcon(entry.action)}
                </div>
                <div className="activity-content">
                  <div className="activity-action">
                    <span className="action-name">{entry.action}</span>
                    {entry.user && (
                      <span className="activity-user">
                        by {entry.user.name}
                      </span>
                    )}
                  </div>
                  {entry.details && (
                    <p className="activity-details">{entry.details}</p>
                  )}
                  <time className="activity-time">
                    {formatDate(entry.timestamp)}
                  </time>
                </div>
              </div>
            ))}
        </div>
      )}
    </div>
  );
};

export default ActivityHistory;
