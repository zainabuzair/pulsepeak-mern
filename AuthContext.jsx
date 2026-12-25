import React from 'react';
import { createContext, useContext, useEffect, useState } from 'react';
import api from '../services/api';
import { createSocket } from '../services/socket';

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [token, setToken] = useState(() => localStorage.getItem('pp_token') || '');
  const [user, setUser] = useState(null);
  const [socket, setSocket] = useState(null);

  useEffect(() => {
    if (!token) {
      socket?.disconnect();
      setSocket(null);
      setUser(null);
      return;
    }
    api.get('/auth/me').then((res) => setUser(res.data.user)).catch(() => setToken(''));
    const sock = createSocket(token);
    sock.connect();
    setSocket(sock);
    return () => sock.disconnect();
  }, [token]);

  const login = async (email, password) => {
    const { data } = await api.post('/auth/login', { email, password });
    localStorage.setItem('pp_token', data.token);
    setToken(data.token);
    setUser(data.user);
  };

  const register = async (payload) => {
    const { data } = await api.post('/auth/register', payload);
    localStorage.setItem('pp_token', data.token);
    setToken(data.token);
    setUser(data.user);
  };

  const logout = () => {
    localStorage.removeItem('pp_token');
    setToken('');
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ token, user, setUser, socket, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);