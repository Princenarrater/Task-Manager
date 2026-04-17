import React, { useState, useEffect } from 'react';
import { taskAPI } from '../utils/api';
import '../styles/calendarview.css';

const CalendarView = ({ tasks = [] }) => {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [tasksMap, setTasksMap] = useState({});

  useEffect(() => {
    // Map tasks to dates
    const map = {};
    tasks.forEach((task) => {
      if (task.deadline) {
        const date = new Date(task.deadline).toLocaleDateString();
        if (!map[date]) {
          map[date] = [];
        }
        map[date].push(task);
      }
    });
    setTasksMap(map);
  }, [tasks]);

  const getDaysInMonth = (date) => {
    return new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate();
  };

  const getFirstDayOfMonth = (date) => {
    return new Date(date.getFullYear(), date.getMonth(), 1).getDay();
  };

  const getPreviousMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1));
  };

  const getNextMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1));
  };

  const getTodayDate = () => {
    return new Date().toLocaleDateString();
  };

  const formatDateKey = (year, month, day) => {
    const date = new Date(year, month, day);
    return date.toLocaleDateString();
  };

  const daysInMonth = getDaysInMonth(currentDate);
  const firstDay = getFirstDayOfMonth(currentDate);
  const monthName = currentDate.toLocaleDateString('en-US', {
    month: 'long',
    year: 'numeric',
  });

  const days = [];
  // Empty cells for days before month starts
  for (let i = 0; i < firstDay; i++) {
    days.push(null);
  }
  // Days of the month
  for (let i = 1; i <= daysInMonth; i++) {
    days.push(i);
  }

  const weekDays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  return (
    <div className="calendar-view-container">
      <div className="calendar-header">
        <button onClick={getPreviousMonth} className="calendar-nav-btn">
          ← Prev
        </button>
        <h2>{monthName}</h2>
        <button onClick={getNextMonth} className="calendar-nav-btn">
          Next →
        </button>
      </div>

      <div className="calendar-weekdays">
        {weekDays.map((day) => (
          <div key={day} className="weekday">
            {day}
          </div>
        ))}
      </div>

      <div className="calendar-grid">
        {days.map((day, index) => {
          if (day === null) {
            return <div key={`empty-${index}`} className="calendar-day empty"></div>;
          }

          const dateKey = formatDateKey(currentDate.getFullYear(), currentDate.getMonth(), day);
          const dayTasks = tasksMap[dateKey] || [];
          const isToday = dateKey === getTodayDate();

          return (
            <div
              key={day}
              className={`calendar-day ${isToday ? 'today' : ''} ${
                dayTasks.length > 0 ? 'has-tasks' : ''
              }`}
            >
              <div className="day-number">{day}</div>
              <div className="day-tasks">
                {dayTasks.slice(0, 2).map((task) => (
                  <div
                    key={task._id}
                    className={`task-dot priority-${task.priority}`}
                    title={task.title}
                  >
                    •
                  </div>
                ))}
                {dayTasks.length > 2 && (
                  <div className="task-more">+{dayTasks.length - 2}</div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      <div className="calendar-legend">
        <div className="legend-item">
          <span className="legend-dot priority-high">•</span>
          <span>High Priority</span>
        </div>
        <div className="legend-item">
          <span className="legend-dot priority-medium">•</span>
          <span>Medium Priority</span>
        </div>
        <div className="legend-item">
          <span className="legend-dot priority-low">•</span>
          <span>Low Priority</span>
        </div>
      </div>
    </div>
  );
};

export default CalendarView;
