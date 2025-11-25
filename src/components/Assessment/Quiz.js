import React, { useState } from 'react';
import Question from './Question';

const Quiz = ({ quiz, answers, onAnswer, onSubmit }) => {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);

  const questions = quiz?.questions || [];
  const currentQuestion = questions[currentQuestionIndex];
  const currentAnswer = answers?.[currentQuestion?.id];

  const handleNext = () => {
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    }
  };

  const handlePrevious = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(currentQuestionIndex - 1);
    }
  };

  const handleSubmit = () => {
    onSubmit?.();
  };

  const progressPercent = questions.length
    ? Math.round(((currentQuestionIndex + 1) / questions.length) * 100)
    : 0;

  return (
    <div className="quiz-container">
      <h2 className="quiz-title">{quiz.title}</h2>
      {quiz.description && <p className="quiz-description">{quiz.description}</p>}

      <div className="progress">
        <div
          className="progress-bar"
          style={{ width: `${progressPercent}%` }}
          aria-valuenow={progressPercent}
          aria-valuemin="0"
          aria-valuemax="100"
        />
        <span className="progress-text">
          Question {currentQuestionIndex + 1} of {questions.length}
        </span>
      </div>

      {currentQuestion && (
        <Question
          question={currentQuestion}
          onAnswer={onAnswer}
          answer={currentAnswer}
        />
      )}

      <div className="quiz-navigation">
        <button
          className="nav-button prev"
          onClick={handlePrevious}
          disabled={currentQuestionIndex === 0}
        >
          Previous
        </button>
        {currentQuestionIndex < questions.length - 1 ? (
          <button
            className="nav-button next"
            onClick={handleNext}
            disabled={!currentAnswer}
          >
            Next
          </button>
        ) : (
          <button
            className="nav-button submit"
            onClick={handleSubmit}
            disabled={!currentAnswer}
          >
            Submit
          </button>
        )}
      </div>
    </div>
  );
};

export default Quiz;