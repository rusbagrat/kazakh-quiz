import React, { useState } from 'react';
import Menu from './components/Menu';
import Quiz from './components/Quiz';
import Results from './components/Results';
import { THEMES_DATA } from './data/themes';
import { generateQuestions } from './utils/quizUtils';

function App() {
  const [state, setState] = useState({
    currentScreen: 'menu',
    selectedTheme: null,
    currentQuestionIndex: 0,
    questions: [],
    selectedAnswer: null,
    answers: [],
    showFeedback: false
  });

  const handleThemeSelect = (themeName) => {
    const themeWords = THEMES_DATA[themeName];
    const questions = generateQuestions(themeWords);

    setState(prev => ({
      ...prev,
      currentScreen: 'quiz',
      selectedTheme: themeName,
      questions: questions,
      currentQuestionIndex: 0,
      selectedAnswer: null,
      answers: [],
      showFeedback: false
    }));
  };

  const handleAnswerSelect = (answer) => {
    setState(prev => ({
      ...prev,
      selectedAnswer: answer,
      showFeedback: true
    }));
  };

  const handleNextQuestion = () => {
    const currentQuestion = state.questions[state.currentQuestionIndex];
    const isCorrect = state.selectedAnswer === currentQuestion.russian;

    const newAnswers = [
      ...state.answers,
      { questionIndex: state.currentQuestionIndex, correct: isCorrect }
    ];

    if (state.currentQuestionIndex < state.questions.length - 1) {
      setState(prev => ({
        ...prev,
        currentQuestionIndex: prev.currentQuestionIndex + 1,
        selectedAnswer: null,
        answers: newAnswers,
        showFeedback: false
      }));
    } else {
      setState(prev => ({
        ...prev,
        currentScreen: 'results',
        answers: newAnswers
      }));
    }
  };

  const handleRestartTheme = () => {
    const themeWords = THEMES_DATA[state.selectedTheme];
    const questions = generateQuestions(themeWords);

    setState(prev => ({
      ...prev,
      currentScreen: 'quiz',
      currentQuestionIndex: 0,
      questions: questions,
      selectedAnswer: null,
      answers: [],
      showFeedback: false
    }));
  };

  const handleBackToMenu = () => {
    setState({
      currentScreen: 'menu',
      selectedTheme: null,
      currentQuestionIndex: 0,
      questions: [],
      selectedAnswer: null,
      answers: [],
      showFeedback: false
    });
  };

  return (
    <div className="container">
      <div className="card">
        {state.currentScreen === 'menu' && (
          <Menu onThemeSelect={handleThemeSelect} />
        )}

        {state.currentScreen === 'quiz' && (
          <Quiz
            state={state}
            onAnswerSelect={handleAnswerSelect}
            onNextQuestion={handleNextQuestion}
          />
        )}

        {state.currentScreen === 'results' && (
          <Results
            answers={state.answers}
            totalQuestions={state.questions.length}
            onRestartTheme={handleRestartTheme}
            onBackToMenu={handleBackToMenu}
          />
        )}
      </div>
    </div>
  );
}

export default App;