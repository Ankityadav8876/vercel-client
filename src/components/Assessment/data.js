export const quizzes = [
  {
    id: 1,
    title: 'Mid-Level Professional Career Assessment',
    description: 'This quiz evaluates your technical skills, emotional intelligence, and aptitude for emerging job roles to help you identify your ideal career path.',
    questions: [
      {
        id: 1,
        text: 'Which of the following emerging technologies are you most interested in?',
        options: [
          { id: 1, text: 'Artificial Intelligence and Machine Learning' },
          { id: 2, text: 'Sustainable and Green Technologies' },
          { id: 3, text: 'Remote Work and Collaboration Tools' },
          { id: 4, text: 'Blockchain and Decentralized Finance' },
        ],
      },
      {
        id: 2,
        text: 'How do you approach complex problem-solving?',
        options: [
          { id: 1, text: 'Analytically, breaking down the problem into smaller parts' },
          { id: 2, text: 'Creatively, brainstorming innovative solutions' },
          { id: 3, text: 'Collaboratively, seeking input from others' },
          { id: 4, text: 'Pragmatically, focusing on practical and efficient solutions' },
        ],
      },
      {
        id: 3,
        text: 'Which work environment do you prefer?',
        options: [
          { id: 1, text: 'A fast-paced, innovative startup' },
          { id: 2, text: 'A stable, well-established corporate environment' },
          { id: 3, text: 'A flexible, remote-first company' },
          { id: 4, text: 'A mission-driven, non-profit organization' },
        ],
      },
      {
        id: 4,
        text: 'How do you handle high-pressure situations?',
        options: [
          { id: 1, text: 'I remain calm and focused on the task at hand' },
          { id: 2, text: 'I thrive on the energy and excitement' },
          { id: 3, text: 'I seek support and guidance from my team' },
          { id: 4, text: 'I take a step back to assess the situation and prioritize' },
        ],
      },
      {
        id: 5,
        text: 'What is your preferred leadership style?',
        options: [
          { id: 1, text: 'Directive, providing clear instructions and guidance' },
          { id: 2, text: 'Coaching, mentoring and developing my team' },
          { id: 3, text: 'Democratic, encouraging collaboration and consensus' },
          { id: 4, text: 'Laissez-faire, empowering my team to work autonomously' },
        ],
      },
    ],
  },
];

export const careerPaths = {
  'Artificial Intelligence and Machine Learning': {
    title: 'AI/ML Specialist',
    description: 'As an AI/ML Specialist, you will design and develop intelligent systems that can learn and adapt. This field is at the forefront of innovation and offers a wide range of opportunities.',
    roles: ['Machine Learning Engineer', 'Data Scientist', 'AI Researcher', 'NLP Engineer'],
    resources: [
      { title: 'Coursera: Machine Learning by Andrew Ng', url: 'https://www.coursera.org/learn/machine-learning' },
      { title: 'fast.ai: Practical Deep Learning for Coders', url: 'https://www.fast.ai/' },
    ],
  },
  'Sustainable and Green Technologies': {
    title: 'Sustainability Analyst',
    description: 'As a Sustainability Analyst, you will help organizations reduce their environmental impact and implement sustainable practices. This is a rapidly growing field with a high demand for skilled professionals.',
    roles: ['Environmental Consultant', 'Renewable Energy Analyst', 'Corporate Social Responsibility Manager'],
    resources: [
      { title: 'edX: Introduction to Sustainable Energy', url: 'https://www.edx.org/course/introduction-to-sustainable-energy' },
      { title: 'GreenBiz: Sustainability News and Resources', url: 'https://www.greenbiz.com/' },
    ],
  },
  'Remote Work and Collaboration Tools': {
    title: 'Remote Work Consultant',
    description: 'As a Remote Work Consultant, you will help organizations transition to and optimize remote work environments. This role requires strong communication, collaboration, and project management skills.',
    roles: ['Remote Team Manager', 'Collaboration Tools Specialist', 'Digital Nomad Coach'],
    resources: [
      { title: 'Zapier: The Ultimate Guide to Remote Work', url: 'https://zapier.com/learn/remote-work/' },
      { title: 'Remote.co: Remote Work Resources', url: 'https://remote.co/' },
    ],
  },
  'Blockchain and Decentralized Finance': {
    title: 'Blockchain Developer',
    description: 'As a Blockchain Developer, you will build and maintain decentralized applications and systems. This is a cutting-edge field with the potential to revolutionize many industries.',
    roles: ['Smart Contract Developer', 'DeFi Analyst', 'Blockchain Consultant'],
    resources: [
      { title: 'CryptoZombies: Learn to Code Blockchain DApps', url: 'https://cryptozombies.io/' },
      { title: 'ConsenSys: Blockchain Developer Bootcamp', url: 'https://consensys.net/bootcamp/' },
    ],
  },
};