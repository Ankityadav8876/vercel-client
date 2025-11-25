import React from 'react';

const QuizList = ({ quizzes, onSelectQuiz }) => {
  return (
    <div className="quiz-list">
      <h2>Choose a Quiz</h2>
      <ul>
        {quizzes.map((quiz) => (
          <li key={quiz.id} onClick={() => onSelectQuiz(quiz)}>
            <h3>{quiz.title}</h3>
            <p>{quiz.description}</p>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default QuizList;