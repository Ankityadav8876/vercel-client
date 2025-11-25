import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './CareerPathways.css';

const CareerPathways = () => {
  const [expandedSection, setExpandedSection] = useState(null);

  const careerStreams = [
    {
      id: 'medical-healthcare',
      title: 'Medical & Healthcare',
      description: 'Explore careers in medicine, nursing, public health, and allied health professions.',
      details: [
        'Physician: Diagnose and treat illnesses, prescribe medication, and provide medical care.',
        'Nurse: Provide direct patient care, administer medication, and educate patients and families.',
        'Pharmacist: Dispense medications, counsel patients on drug use, and ensure medication safety.',
        'Medical Researcher: Conduct studies to advance medical knowledge and develop new treatments.',
        'Public Health Specialist: Work to improve community health through education, policy, and prevention programs.'
      ]
    },
    {
      id: 'engineering-technology',
      title: 'Engineering & Technology',
      description: 'Discover opportunities in various engineering fields, software development, and IT.',
      details: [
        'Software Engineer: Design, develop, and maintain software applications.',
        'Civil Engineer: Design and supervise the construction of infrastructure projects like roads and bridges.',
        'Mechanical Engineer: Design and develop mechanical systems, from small components to large machinery.',
        'Data Scientist: Analyze complex data to extract insights and inform business decisions.',
        'Cybersecurity Analyst: Protect computer systems and networks from cyber threats.'
      ]
    },
    {
      id: 'research-academia',
      title: 'Research & Academia',
      description: 'Pursue a career in scientific research, university teaching, and academic administration.',
      details: [
        'University Professor: Teach courses, conduct research, and publish academic papers.',
        'Research Scientist: Design and conduct experiments, analyze data, and contribute to scientific knowledge.',
        'Librarian: Manage library resources, assist patrons with research, and promote literacy.',
        'Archivist: Preserve and organize historical documents and records.',
        'Academic Advisor: Guide students in their academic and career planning.'
      ]
    },
    {
      id: 'after-10th',
      title: 'Career Options After 10th',
      description: 'Explore various career paths and educational opportunities available after completing 10th grade.',
      details: [
        'Polytechnic/Diploma Courses: Pursue specialized technical education in fields like engineering, computer science, or fashion design.',
        'Vocational Courses: Gain practical skills in trades such as electrician, plumber, beautician, or chef.',
        'ITI (Industrial Training Institute): Enroll in job-oriented training programs for various industries.',
        '11th and 12th Grade (Science, Commerce, Arts): Continue general education to prepare for higher studies.',
        'Paramedical Courses: Opt for short-term courses in medical assistance, lab technology, or nursing assistant.'
      ]
    },
    {
      id: 'after-12th',
      title: 'Career Options After 12th',
      description: 'Discover diverse career opportunities and higher education choices after completing 12th grade.',
      details: [
        "Engineering (B.Tech/BE): Pursue a bachelor's degree in various engineering disciplines like Computer Science, Mechanical, Civil, Electrical.",
        "Medical (MBBS/BDS/AYUSH): Enroll in undergraduate medical courses to become a doctor, dentist, or pursue alternative medicine.",
        "Law (LLB/BA-LLB): Study law to become a lawyer, legal advisor, or enter the judiciary.",
        "Management (BBA/BMS): Opt for business administration or management studies to enter corporate roles.",
        "Design (B.Des/B.Arch): Pursue careers in fashion design, graphic design, interior design, or architecture.",
        "Pure Sciences (B.Sc): Specialize in subjects like Physics, Chemistry, Mathematics, Biology, leading to research or teaching.",
        "Arts & Humanities (BA): Explore subjects like History, Literature, Psychology, Sociology, for careers in civil services, journalism, or social work.",
        "Commerce (B.Com): Focus on accounting, finance, and business studies, leading to careers as CA, CS, or in banking."
      ]
    }
  ];

  const toggleSection = (sectionId) => {
    setExpandedSection(expandedSection === sectionId ? null : sectionId);
  };

  const navigate = useNavigate();

  const handleStartAssessment = () => {
    navigate('/assessment');
  };

  const handleViewRoadmaps = () => {
    navigate('/roadmap');
  };

  return (
    <div className="career-pathways-container">
      <div className="main-content">
        <h1>Explore Career Pathways</h1>
        <p>Discover various career options and the educational paths to achieve them.</p>

        <div className="career-streams">
          {careerStreams.map(stream => (
            <div key={stream.id} className="career-card">
              <div className="card-header" onClick={() => toggleSection(stream.id)}>
                <h3>{stream.title}</h3>
                <span>{expandedSection === stream.id ? '-' : '+'}</span>
              </div>
              <p>{stream.description}</p>
              {expandedSection === stream.id && (
                <div className="card-details">
                  <ul>
                    {stream.details.map((detail, index) => (
                      <li key={index}>{detail}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      <div className="side-panel">
        <div className="action-cards">
          <h2>Quick Actions</h2>
          <div className="action-card">
            <h4>Take an Assessment</h4>
            <p>Find out which career path suits you best.</p>
            <button onClick={handleStartAssessment}>Start Assessment</button>
          </div>
          <div className="action-card">
            <h4>View Roadmaps</h4>
            <p>See detailed steps for your chosen career.</p>
            <button onClick={handleViewRoadmaps}>View Roadmaps</button>
          </div>
        </div>

        <div className="important-deadlines">
          <h2>Important Deadlines</h2>
          <ul>
            <li>Application Deadline: Oct 30, 2025</li>
            <li>Scholarship Deadline: Nov 15, 2025</li>
            <li>Exam Registration: Dec 1, 2025</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default CareerPathways;