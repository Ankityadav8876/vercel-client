import React from 'react';
import { Link } from 'react-router-dom';
import './LandingPage.css';

function LandingPage() {
  return (
    <div className="landing-page">
      <section className="hero-section">
        <div className="hero-content">
          <h1>Unlock Your Future in Jammu & Kashmir</h1>
          <p>Discover the perfect career path and college with CareerCompass J&K. Our tailored assessment helps you find your ideal career based on your interests and skills, guiding you to the best colleges in the region.</p>
          <Link to="/assessment" className="btn primary-btn">Take the Free Career Assessment</Link>
        </div>
      </section>

      {/* Other sections of the landing page */}
    </div>
  );
}

export default LandingPage;