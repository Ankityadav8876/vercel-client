import React from 'react';
import { Link } from 'react-router-dom';
import './Dashboard.css';

function Dashboard() {
  return (
    <div className="dashboard-container">
      <h1>Dashboard</h1>
      <p>Welcome to your personalized dashboard. Here you can view your career assessment results, saved colleges, and career pathways.</p>

      <div className="dashboard-sections">
        <div className="dashboard-card">
          <h2>Career Assessment Results</h2>
          <p>View your detailed career assessment report and recommendations.</p>
          <Link to="/assessment" className="btn primary-btn">View Report</Link>
        </div>

        <div className="dashboard-card">
          <h2>Saved Colleges</h2>
          <p>Access your list of saved colleges and their details.</p>
          <Link to="/colleges" className="btn primary-btn">View Saved Colleges</Link>
        </div>

        <div className="dashboard-card">
          <h2>Career Pathways</h2>
          <p>Explore your chosen career pathways and track your progress.</p>
          <Link to="/career-pathways" className="btn primary-btn">View Pathways</Link>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;