import React, { useState } from 'react';
import './Colleges.css';

const dummyColleges = [
  {
    id: 1,
    name: 'University of Jammu',
    location: 'Jammu, J&K',
    description: 'A state university offering various undergraduate and postgraduate courses.',
    courses: ['Engineering', 'Arts', 'Science', 'Commerce'],
    website: 'https://jammuuniversity.ac.in/',
  },
  {
    id: 2,
    name: 'National Institute of Technology Srinagar',
    location: 'Srinagar, J&K',
    description: 'An autonomous public engineering and research institution located in Srinagar.',
    courses: ['Civil Engineering', 'Electrical Engineering', 'Computer Science Engineering'],
    website: 'http://nitsri.ac.in/',
  },
  {
    id: 3,
    name: 'Cluster University of Jammu',
    location: 'Jammu, J&K',
    description: 'A group of colleges offering integrated and postgraduate courses.',
    courses: ['Science', 'Arts', 'Commerce', 'Education'],
    website: 'https://clujammu.in/',
  },
  {
    id: 4,
    name: "Government College for Women, Parade Ground, Jammu",
    location: "Jammu, Jammu & Kashmir",
    description: "A leading institution for women's education in Jammu.",
    courses: ["Arts", "Science", "Commerce"],
    imageUrl: "https://via.placeholder.com/150",
  },
  {
    id: 5,
    name: "Islamia College of Science and Commerce, Srinagar",
    location: "Srinagar, Jammu & Kashmir",
    description: "A prominent college offering science and commerce programs.",
    courses: ["Science", "Commerce", "Arts"],
    imageUrl: "https://via.placeholder.com/150",
  },

  
];

const Colleges = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filteredColleges, setFilteredColleges] = useState(dummyColleges);

  const handleSearch = (e) => {
    const term = e.target.value.toLowerCase();
    setSearchTerm(term);
    const filtered = dummyColleges.filter(
      (college) =>
        college.name.toLowerCase().includes(term) ||
        college.location.toLowerCase().includes(term) ||
        college.description.toLowerCase().includes(term)
    );
    setFilteredColleges(filtered);
  };

  return (
    <div className="colleges-container">
      <h1>Quiz Results for Career Interest Quiz</h1>
      <h2>Suggested Colleges in Jammu & Kashmir</h2>
      <div className="search-bar">
        <input
          type="text"
          placeholder="Search colleges by name, location, or description..."
          value={searchTerm}
          onChange={handleSearch}
        />
      </div>
      <div className="college-list">
        {filteredColleges.length > 0 ? (
          filteredColleges.map((college) => (
            <div key={college.id} className="college-card">
              <h2>{college.name}</h2>
              <p><strong>Location:</strong> {college.location}</p>
              <p>{college.description}</p>
              <p><strong>Courses:</strong> {college.courses.join(', ')}</p>
              <a href={college.website} target="_blank" rel="noopener noreferrer">Visit Website</a>
            </div>
          ))
        ) : (
          <p>No colleges found matching your search.</p>
        )}
      </div>
    </div>
  );
};

export default Colleges;