import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import TodoApp from './projects/TodoApp/TodoApp';
import QuizApp from './projects/QuizApp/QuizApp';
import './styles/App.css';

const App: React.FC = () => {
  return (
    <Router>
      <div className="App">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/todo" element={<TodoApp />} />
          <Route path="/quiz" element={<QuizApp />} />
        </Routes>
      </div>
    </Router>
  );
};

export default App;