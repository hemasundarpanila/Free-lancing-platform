import React, { useContext } from 'react';
import { GeneralContext } from '../context/GeneralContext';
import Input from './ui/Input';
import Button from './ui/Button';

const Login = ({ setAuthType }) => {
  const { setEmail, setPassword, login } = useContext(GeneralContext);

  const handleLogin = async (e) => {
    e.preventDefault();
    await login();
  };

  return (
    <form className="authForm" onSubmit={handleLogin}>
      <h2>Sign In</h2>

      <div className="authFormInputs">
        <Input
          label="Email address"
          type="email"
          onChange={(e) => setEmail(e.target.value)}
          required
        />
      </div>

      <div className="authFormInputs">
        <Input
          label="Password"
          type="password"
          onChange={(e) => setPassword(e.target.value)}
          required
        />
      </div>

      <Button type="submit" variant="primary" style={{ width: '100%' }}>
        Sign In
      </Button>

      <p className="auth-switch">
        New to Free Lancing? <span onClick={() => setAuthType('register')}>Create account</span>
      </p>
    </form>
  );
};

export default Login;