import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import AdminPanel from './pages/AdminPanel';
import StudentView from './pages/StudentView';
import { CardProvider } from './context/CardContext';
import './App.css';

function App() {
  return (
    <CardProvider>
      <Router>
        <div className="app-container">
          <nav className="navbar">
            <div className="logo">StudentApp MVP</div>
            <div className="nav-links">
              <Link to="/" className="nav-link">Student View</Link>
              <Link to="/admin" className="nav-link">Admin Panel</Link>
            </div>
          </nav>

          <main className="main-content">
            <Routes>
              <Route path="/" element={<StudentView />} />
              <Route path="/admin" element={<AdminPanel />} />
            </Routes>
          </main>
        </div>
      </Router>
    </CardProvider>
  );
}

export default App;
