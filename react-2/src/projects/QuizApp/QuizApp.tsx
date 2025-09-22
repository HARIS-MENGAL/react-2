import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './QuizApp.css';

interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctAnswer: string;
}

const QuizApp: React.FC = () => {
  const [currentQuestion, setCurrentQuestion] = useState<number>(0);
  const [score, setScore] = useState<number>(0);
  const [showScore, setShowScore] = useState<boolean>(false);
  const [selectedAnswer, setSelectedAnswer] = useState<string>('');

  const quizQuestions: QuizQuestion[] = [
    {
      id: 1,
      question: "What is the capital of France?",
      options: ["London", "Berlin", "Paris", "Madrid"],
      correctAnswer: "Paris"
    },
    {
      id: 2,
      question: "Which language is used for web development?",
      options: ["Python", "JavaScript", "C++", "Java"],
      correctAnswer: "JavaScript"
    },
    {
      id: 3,
      question: "What is React?",
      options: ["A database", "A JavaScript library", "A programming language", "An operating system"],
      correctAnswer: "A JavaScript library"
    },
    {
      id: 4,
      question: "What does TSX stand for?",
      options: ["TypeScript XML", "TypeScript Extension", "TypeScript JavaScript", "TypeScript Syntax"],
      correctAnswer: "TypeScript XML"
    }
  ];

  const handleAnswerSelect = (answer: string): void => {
    setSelectedAnswer(answer);
  };

  const handleNextQuestion = (): void => {
    if (selectedAnswer === quizQuestions[currentQuestion].correctAnswer) {
      setScore(score + 1);
    }

    const nextQuestion = currentQuestion + 1;
    if (nextQuestion < quizQuestions.length) {
      setCurrentQuestion(nextQuestion);
      setSelectedAnswer('');
    } else {
      setShowScore(true);
    }
  };

  const restartQuiz = (): void => {
    setCurrentQuestion(0);
    setScore(0);
    setShowScore(false);
    setSelectedAnswer('');
  };

  return (
    <div className="quiz-app">
      <header className="quiz-header">
        <Link to="/" className="back-button">← Back to Portfolio</Link>
        <h1>Quiz App</h1>
        <div className="quiz-progress">Question {currentQuestion + 1} of {quizQuestions.length}</div>
      </header>

      <div className="quiz-container">
        {showScore ? (
          <div className="score-section">
            <h2>Quiz Completed!</h2>
            <p className="score-text">You scored {score} out of {quizQuestions.length}</p>
            <p className="score-percentage">{Math.round((score / quizQuestions.length) * 100)}%</p>
            <button onClick={restartQuiz} className="restart-button">
              Restart Quiz
            </button>
          </div>
        ) : (
          <div className="question-section">
            <div className="question-text">
              {quizQuestions[currentQuestion].question}
            </div>
            
            <div className="answer-section">
              {quizQuestions[currentQuestion].options.map((option, index) => (
                <button
                  key={index}
                  onClick={() => handleAnswerSelect(option)}
                  className={`answer-button ${
                    selectedAnswer === option ? 'selected' : ''
                  }`}
                >
                  {option}
                </button>
              ))}
            </div>
            
            <button 
              onClick={handleNextQuestion}
              disabled={!selectedAnswer}
              className="next-button"
            >
              {currentQuestion === quizQuestions.length - 1 ? 'Finish Quiz' : 'Next Question'}
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default QuizApp;