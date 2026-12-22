import React, { useContext } from 'react';
import { GeneralContext } from '../context/GeneralContext';
import Input from './ui/Input';
import Button from './ui/Button';

const Register = ({ setAuthType }) => {
  const { setUsername, setEmail, setPassword, setUsertype, register } = useContext(GeneralContext);

  const handleRegister = async (e) => {
    e.preventDefault();
    await register();
  };

  return (
    <form className="authForm" onSubmit={handleRegister}>
      <h2>Create Account</h2>

      <div className="authFormInputs">
        <Input
          label="Username"
          type="text"
          onChange={(e) => setUsername(e.target.value)}
          required
        />
      </div>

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

      <select className="form-select" onChange={(e) => setUsertype(e.target.value)} required defaultValue="">
        <option value="" disabled>Select User Type</option>
        <option value="freelancer">Freelancer</option>
        <option value="client">Client</option>
      </select>

      <Button type="submit" variant="primary" style={{ width: '100%' }}>
        Sign Up
      </Button>

      <p className="auth-switch">
        Already have an account? <span onClick={() => setAuthType('login')}>Sign in</span>
      </p>
    </form>
  );
};

export default Register;