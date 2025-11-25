import React from 'react';
import './Roadmap.css';

const Roadmap = () => {
  return (
    <div className="roadmap-container">
      <h1>Career Roadmap</h1>
      <p>Explore interactive career roadmaps and visualize your path to success.</p>
      <div className="roadmap-content">
        <div className="roadmap-card">
          <h2>Software Developer</h2>
          <ul>
            <li>Learn a programming language (e.g., Python, JavaScript)</li>
            <li>Understand data structures and algorithms</li>
            <li>Build personal projects</li>
            <li>Learn web development frameworks (e.g., React, Angular, Vue)</li>
            <li>Contribute to open source</li>
            <li>Prepare for technical interviews</li>
          </ul>
        </div>
        <div className="roadmap-card">
          <h2>Data Scientist</h2>
          <ul>
            <li>Master Python or R</li>
            <li>Learn statistics and probability</li>
            <li>Understand machine learning algorithms</li>
            <li>Gain experience with data manipulation (e.g., Pandas, SQL)</li>
            <li>Work on data science projects</li>
            <li>Learn data visualization tools (e.g., Matplotlib, Seaborn)</li>
          </ul>
        </div>
        <div className="roadmap-card">
          <h2>UI/UX Designer</h2>
          <ul>
            <li>Learn design principles</li>
            <li>Master design tools (e.g., Figma, Sketch, Adobe XD)</li>
            <li>Understand user research and usability testing</li>
            <li>Create wireframes and prototypes</li>
            <li>Build a strong portfolio</li>
            <li>Learn about front-end development basics</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Roadmap;