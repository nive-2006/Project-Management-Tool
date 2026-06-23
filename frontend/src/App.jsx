import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';

const Home = () => <div><h2>Welcome to the App</h2><p>This is the landing page. Start navigating!</p></div>;

function App() {
  return (
    <Router>
      <div style={{ padding: '20px', fontFamily: 'sans-serif' }}>
        <h1>Project Management Tool Frontend</h1>
        <nav style={{ marginBottom: '20px' }}>
          <Link to="/" style={{ marginRight: '10px' }}>Home</Link>
          <Link to="/login" style={{ marginRight: '10px' }}>Login</Link>
          <Link to="/register" style={{ marginRight: '10px' }}>Register</Link>
          <Link to="/dashboard" style={{ marginRight: '10px' }}>Dashboard</Link>
          <Link to="/project" style={{ marginRight: '10px' }}>Project Board</Link>
        </nav>
        <div style={{ border: '1px solid #ccc', padding: '20px', borderRadius: '5px' }}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<div><h2>Login Page</h2><p>Coming soon...</p></div>} />
            <Route path="/register" element={<div><h2>Register Page</h2><p>Coming soon...</p></div>} />
            <Route path="/dashboard" element={<div><h2>Dashboard Page</h2><p>Coming soon...</p></div>} />
            <Route path="/project" element={<div><h2>Project Board</h2><p>Coming soon...</p></div>} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;
