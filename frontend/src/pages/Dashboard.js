import React from 'react';
import TaskList from '../components/TaskList';
import Navbar from '../components/Navbar';

const Dashboard = () => {
  return (
    <div>
      <Navbar />
      <div className="dashboard-container">
        <TaskList />
      </div>
    </div>
  );
};

export default Dashboard;
