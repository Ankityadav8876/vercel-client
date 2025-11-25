import React from 'react';
import './SuccessStories.css';

const successStoriesData = [
  {
    id: 1,
    name: 'Alice Johnson',
    career: 'Software Engineer',
    story: 'After using the career assessment tool, I discovered my passion for coding. The platform guided me to relevant courses and colleges, and now I\'m a successful software engineer at a leading tech company.',
  },
  {
    id: 2,
    name: 'Bob Williams',
    career: 'Graphic Designer',
    story: 'The college suggestions helped me find a design school that perfectly matched my creative aspirations. I\'m now working as a graphic designer, bringing ideas to life every day.',
  },
  {
    id: 3,
    name: 'Carol Davis',
    career: 'Environmental Scientist',
    story: 'I was unsure about my career path until I explored the environmental science pathways on this platform. It opened my eyes to a fulfilling career, and I\'m now contributing to a sustainable future.',
  },
];

function SuccessStories() {
  return (
    <div className="success-stories-container">
      <h1>Success Stories</h1>
      <p>Read about individuals who found their ideal career paths with our guidance.</p>
      <div className="stories-grid">
        {successStoriesData.map(story => (
          <div key={story.id} className="story-card">
            <h2>{story.name}</h2>
            <h3>{story.career}</h3>
            <p>{story.story}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default SuccessStories;