import React, { useState } from 'react';
import './CareerInterestQuiz.css';

const questions = [
  {
    question: "What type of activities do you enjoy the most?",
    options: [
      "Building and fixing things",
      "Solving complex problems",
      "Creating art or music",
      "Helping and teaching others",
    ],
  },
  // Add more questions here
];

function CareerInterestQuiz() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState([]);

  const handleAnswer = (option) => {
    setAnswers([...answers, option]);
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      // Quiz finished, process answers
      console.log("Quiz finished:", answers);
    }
  };

  return (
    <div className="quiz-container">
      <h2>Career Interest Quiz</h2>
      {currentQuestion < questions.length ? (
        <div className="question-section">
          <h3>{questions[currentQuestion].question}</h3>
          <div className="options">
            {questions[currentQuestion].options.map((option, index) => (
              <button key={index} onClick={() => handleAnswer(option)}>
                {option}
              </button>
            ))}
          </div>
        </div>
      ) : (
        <div className="results-section">
          <h3>Quiz Completed!</h3>
          <p>Thank you for taking the quiz. We will analyze your results.</p>
        </div>
      )}
    </div>
  );
}

export default CareerInterestQuiz;