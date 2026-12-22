import React, { createContext, useState } from 'react';
import api from "../api/axios";
import { useNavigate } from "react-router-dom";
import socketIoClient from 'socket.io-client';

export const GeneralContext = createContext();

const GeneralContextProvider = ({ children }) => {

  const WS = 'http://localhost:6001';

  const socket = socketIoClient(WS);


  const navigate = useNavigate();

  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [usertype, setUsertype] = useState('');




  const login = async () => {
    try {
      const loginInputs = { email, password };
      const res = await api.post(`/login`, loginInputs);

      const { user, token } = res.data;
      localStorage.setItem('userId', user._id);
      localStorage.setItem('usertype', user.usertype);
      localStorage.setItem('username', user.username);
      localStorage.setItem('email', user.email);
      localStorage.setItem('token', token);

      if (user.usertype === 'freelancer') {
        navigate('/freelancer');
      } else if (user.usertype === 'client') {
        navigate('/client');
      } else if (user.usertype === 'admin') {
        navigate('/admin');
      }
    } catch (err) {
      alert(err.response?.data?.msg || "Login failed!!");
      console.log(err);
    }
  };

  const register = async () => {
    try {
      const inputs = { username, email, usertype, password };
      const res = await api.post(`/register`, inputs);

      const { user, token } = res.data;
      localStorage.setItem('userId', user._id);
      localStorage.setItem('usertype', user.usertype);
      localStorage.setItem('username', user.username);
      localStorage.setItem('email', user.email);
      localStorage.setItem('token', token);

      if (user.usertype === 'freelancer') {
        navigate('/freelancer');
      } else if (user.usertype === 'client') {
        navigate('/client');
      } else if (user.usertype === 'admin') {
        navigate('/admin');
      }
    } catch (err) {
      alert(err.response?.data?.error || "Registration failed!!");
      console.log(err);
    }
  };

  const logout = () => {
    localStorage.clear();
    navigate('/');
  };


  return (
    <GeneralContext.Provider value={{ socket, login, register, logout, username, setUsername, email, setEmail, password, setPassword, usertype, setUsertype }} >{children}</GeneralContext.Provider>
  )
}

export default GeneralContextProvider