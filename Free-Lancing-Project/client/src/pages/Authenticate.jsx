import React, { useState } from 'react';
import '../styles/authenticate.css';
import Login from '../components/Login';
import Register from '../components/Register';
import { useNavigate } from 'react-router-dom';

const Authenticate = () => {
  const [authType, setAuthType] = useState('login');
  const navigate = useNavigate();

  return (
    <div className="AuthenticatePage">
      <div className="ambient-light" style={{ top: '50%', background: 'radial-gradient(circle at center, rgba(204, 255, 0, 0.05), transparent 60%)' }} />

      <div className="auth-navbar">
        <h3 onClick={() => navigate('/')}>Free Lancing</h3>
        <p onClick={() => navigate('/')}>Back to Home</p>
      </div>

      <div className="auth-container">
        {authType === 'login' ? (
          <Login setAuthType={setAuthType} />
        ) : (
          <Register setAuthType={setAuthType} />
        )}
      </div>
    </div>
  );
};

export default Authenticate;