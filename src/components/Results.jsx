import React from 'react';

function Results({ answers, totalQuestions, onRestartTheme, onBackToMenu }) {
  const correctCount = answers.filter(a => a.correct).length;
  const percentage = Math.round((correctCount / totalQuestions) * 100);

  const getGrade = () => {
    if (percentage >= 90) return 'Отлично';
    if (percentage >= 70) return 'Хорошо';
    return 'Есть куда стремиться';
  };

  return (
    <div className="results">
      <div className="header">
        <h1>✅ Результаты</h1>
      </div>

      <div className="results-score">{percentage}%</div>
      <div className="results-grade">{getGrade()}</div>
      <div className="results-details">
        Правильно: {correctCount} из {totalQuestions} вопросов
      </div>

      <div className="button-group-results">
        <button 
          className="btn-primary"
          onClick={onRestartTheme}
        >
          🔄 Начать заново
        </button>
        <button 
          className="btn-secondary"
          onClick={onBackToMenu}
        >
          🏠 В главное меню
        </button>
      </div>
    </div>
  );
}

export default Results;