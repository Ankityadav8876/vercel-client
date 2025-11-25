import React, { useState } from 'react';
import { quizzes } from './data';
import QuizList from './QuizList';
import Quiz from './Quiz';
import Results from './Results';

const Assessment = () => {
  const [selectedQuiz, setSelectedQuiz] = useState(null);
  const [answers, setAnswers] = useState({});
  const [showResults, setShowResults] = useState(false);

  const handleQuizSelect = (quiz) => {
    setSelectedQuiz(quiz);
    setAnswers({});
    setShowResults(false);
  };

  const handleAnswer = (questionId, option) => {
    setAnswers((prevAnswers) => ({
      ...prevAnswers,
      [questionId]: option,
    }));
  };

  const handleSubmit = () => {
    setShowResults(true);
  };

  const handleRestart = () => {
    setSelectedQuiz(null);
    setAnswers({});
    setShowResults(false);
  };

  return (
    <div className="assessment-container">
      {!selectedQuiz ? (
        <QuizList quizzes={quizzes} onSelectQuiz={handleQuizSelect} />
      ) : showResults ? (
        <Results quiz={selectedQuiz} answers={answers} onRestart={handleRestart} />
      ) : (
        <Quiz
          quiz={selectedQuiz}
          answers={answers}
          onAnswer={handleAnswer}
          onSubmit={handleSubmit}
        />
      )}
    </div>
  );
};

export default Assessment;