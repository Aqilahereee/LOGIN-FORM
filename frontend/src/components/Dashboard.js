import React from 'react';
import axios from 'axios';

function Dashboard({ user, setUser }) {
  const handleLogout = async () => {
    try {
      await axios.post('/api/auth/logout');
      setUser(null);
    } catch (error) {
      console.error('Logout error:', error);
    }
  };

  return (
    <div className="container dashboard">
      <h2>Dashboard</h2>
      <div className="welcome">
        Selamat datang, <strong>{user.username}</strong>! 🎉
      </div>
      <div className="info">
        Anda berhasil login ke sistem.
      </div>
      <button onClick={handleLogout}>Logout</button>
    </div>
  );
}

export default Dashboard;