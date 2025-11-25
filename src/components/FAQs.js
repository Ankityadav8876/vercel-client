import React from 'react';
import './FAQs.css';

function FAQs() {
  return (
    <div className="faqs-container">
      <h1>Frequently Asked Questions</h1>
      <div className="faq-item">
        <h2>Q: How do I get started with career planning?</h2>
        <p>A: You can start by taking our career assessment quiz to understand your interests and aptitudes. Then, explore different career pathways and educational resources.</p>
      </div>
      <div className="faq-item">
        <h2>Q: How can I find colleges that match my career goals?</h2>
        <p>A: Our platform provides a college search tool that allows you to filter colleges based on programs, location, and other preferences. You can also view suggested colleges after completing a career quiz.</p>
      </div>
      <div className="faq-item">
        <h2>Q: Is there any support available for job applications?</h2>
        <p>A: While we don't directly assist with job applications, we provide resources and guides on resume building, interview preparation, and job search strategies. Check our 'Resources' section for more details.</p>
      </div>
      {/* Add more FAQs here */}
    </div>
  );
}

export default FAQs;