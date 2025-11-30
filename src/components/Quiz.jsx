import React from 'react';

function Quiz({ state, onAnswerSelect, onNextQuestion }) {
  const currentQuestion = state.questions[state.currentQuestionIndex];
  const totalQuestions = state.questions.length;
  const progressPercent = ((state.currentQuestionIndex + 1) / totalQuestions) * 100;

  if (!currentQuestion) return null;

  return (
    <div>
      <div className="header">
        <h1>🎯 Тест</h1>
        <p>{state.selectedTheme}</p>
      </div>

      <div className="progress">
        <div className="progress-text">
          Вопрос {state.currentQuestionIndex + 1} из {totalQuestions}
        </div>
        <div className="progress-bar">
          <div 
            className="progress-fill"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      </div>

      <div className="question-section">
        <div className="question-text">
          Выберите перевод слова:
        </div>

        <div className="kazakh-word-container">
          <div className="kazakh-word">
            {currentQuestion.kazakh}
          </div>
        </div>

        <div className="options">
          {currentQuestion.options.map((option, idx) => {
            let className = 'option-btn';
            let disabled = false;

            if (state.showFeedback) {
              disabled = true;
              if (option === currentQuestion.russian) {
                className += ' correct';
              } else if (option === state.selectedAnswer && option !== currentQuestion.russian) {
                className += ' incorrect';
              }
            } else if (option === state.selectedAnswer) {
              className += ' selected';
            }

            return (
              <button
                key={idx}
                className={className}
                onClick={() => !state.showFeedback && onAnswerSelect(option)}
                disabled={disabled}
              >
                {option}
              </button>
            );
          })}
        </div>

        {state.showFeedback && (
          <div className="button-group">
            <button 
              className="btn-primary"
              onClick={onNextQuestion}
            >
              {state.currentQuestionIndex === state.questions.length - 1 
                ? 'Завершить' 
                : 'Далее'
              }
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default Quiz;