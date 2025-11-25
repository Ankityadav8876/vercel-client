import React from 'react';
import './About.css';

const About = () => {
  return (
    <div className="about-container">
      <h1>About Us</h1>
      <p>Welcome to CareerCompass J&K, your dedicated platform for career guidance and educational planning in Jammu & Kashmir.</p>
      <p>Our mission is to empower students and job seekers with the knowledge and tools they need to make informed decisions about their future. We believe that with the right guidance, every individual can achieve their full potential and contribute meaningfully to society.</p>
      <div className="about-content">
        <div className="about-section">
          <h2>Our Vision</h2>
          <p>To be the leading career guidance platform in Jammu & Kashmir, fostering a generation of well-informed, skilled, and successful professionals.</p>
        </div>
        <div className="about-section">
          <h2>What We Offer</h2>
          <ul>
            <li><strong>Personalized Career Assessments:</strong> Understand your strengths, interests, and aptitudes to discover suitable career paths.</li>
            <li><strong>Comprehensive College Explorer:</strong> Browse detailed information about colleges, courses, and admission requirements.</li>
            <li><strong>Detailed Career Pathways:</strong> Get step-by-step roadmaps for various professions, including required education, skills, and job outlook.</li>
            <li><strong>Success Stories:</strong> Be inspired by individuals who have achieved their career goals in J&K.</li>
            <li><strong>Expert Guidance:</strong> Access resources and advice from career counselors and industry professionals.</li>
          </ul>
        </div>
        <div className="about-section">
          <h2>Our Team</h2>
          <p>We are a passionate team of educators, career counselors, and technology enthusiasts committed to making a positive impact on the youth of Jammu & Kashmir. Our diverse backgrounds and expertise enable us to provide holistic and effective guidance.</p>
        </div>
        <div className="about-section">
          <h2>Get Involved</h2>
          <p>We are always looking for partners, volunteers, and mentors to expand our reach and enhance our offerings. If you share our vision, we invite you to join us in shaping a brighter future for J&K.</p>
          <p>Contact us to learn more about collaboration opportunities.</p>
        </div>
      </div>
    </div>
  );
};

export default About;