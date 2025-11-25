import React from 'react';

const Question = ({ question, onAnswer, answer }) => {
  return (
    <div className="question-container">
      <h3>{question.text}</h3>
      <div className="options-container">
        {question.options.map((option) => (
          <button
            key={option.id}
            className={`option-button ${answer === option ? 'selected' : ''}`}
            onClick={() => onAnswer(question.id, option)}
          >
            {option.text}
          </button>
        ))}
      </div>
    </div>
  );
};

export default Question;