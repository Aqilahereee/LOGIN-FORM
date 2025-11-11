import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import axios from 'axios';
import Login from './components/Login';
import Register from './components/Register';
import Dashboard from './components/Dashboard';

// Configure axios to send cookies
axios.defaults.withCredentials = true;

function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Check if user is logged in on mount
  useEffect(() => {
    checkAuth();
  }, []);

  const checkAuth = async () => {
    try {
      const response = await axios.get('/api/auth/me');
      setUser(response.data.user);
    } catch (error) {
      setUser(null);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="container">Loading...</div>;
  }

  return (
    <Router>
      <Routes>
        {/* Redirect to dashboard if logged in */}
        <Route path="/" element={
          user ? <Navigate to="/dashboard" /> : <Login setUser={setUser} />
        } />
        
        <Route path="/register" element={
          user ? <Navigate to="/dashboard" /> : <Register setUser={setUser} />
        } />
        
        <Route path="/dashboard" element={
          user ? <Dashboard user={user} setUser={setUser} /> : <Navigate to="/" />
        } />
      </Routes>
    </Router>
  );
}

export default App;