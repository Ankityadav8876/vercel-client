import React from 'react';
import { Link } from 'react-router-dom';
import './More.css';

function More() {
  return (
    <div className="more-container">
      <h1>More Information</h1>
      <p>This page provides additional resources, frequently asked questions, and ways to contact us.</p>
      <div className="more-links">
        <Link to="/success-stories" className="more-link">Success Stories</Link>
        <Link to="/faqs" className="more-link">FAQs</Link>
        <Link to="/contact" className="more-link">Contact Us</Link>
        {/* Add more links here as needed */}
      </div>
    </div>
  );
}

export default More;