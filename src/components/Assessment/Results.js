import React from 'react';
import { careerPaths } from './data';

const Results = ({ quiz, answers, onRestart }) => {
  const questionSummaries = quiz?.questions?.map((q) => ({
    questionText: q.text,
    answer: answers?.[q.id],
  })) || [];

  const firstAnswerText = answers?.[1]?.text;
  const recommendation = firstAnswerText ? careerPaths[firstAnswerText] : null;

  return (
    <div className="results-container">
      <h2>Quiz Results</h2>
      <p>Here are your responses:</p>

      <ul className="answers-list">
        {questionSummaries.map((qa, idx) => (
          <li key={idx} className="answer-item">
            <strong>{qa.questionText}:</strong> {qa.answer ? qa.answer.text : 'No answer'}
          </li>
        ))}
      </ul>

      {recommendation ? (
        <div className="recommendation">
          <h3>Recommended Career Path: {recommendation.title}</h3>
          <p>{recommendation.description}</p>
          <h4>Potential Roles:</h4>
          <ul>
            {recommendation.roles.map((role, i) => (
              <li key={i}>{role}</li>
            ))}
          </ul>
          <h4>Resources:</h4>
          <ul>
            {recommendation.resources.map((res, i) => (
              <li key={i}>
                <a href={res.url} target="_blank" rel="noopener noreferrer">{res.title}</a>
              </li>
            ))}
          </ul>
        </div>
      ) : (
        <p>No specific recommendation could be determined. Try retaking the quiz and selecting an interest in the first question.</p>
      )}

      <button className="nav-button restart" onClick={onRestart}>Restart Assessment</button>
    </div>
  );
};

export default Results;