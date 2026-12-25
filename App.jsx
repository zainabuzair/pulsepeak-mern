import React from 'react';
import { useState } from 'react';
import { AuthProvider, useAuth } from './context/AuthContext';
import { ThemeProvider } from './context/ThemeContext';
import Navbar from './components/Navbar';
import Dashboard from './pages/Dashboard';
import AdminPanel from './pages/AdminPanel';
import './styles/theme.css';

function AuthScreen() {
  const { login, register } = useAuth();
  const [mode, setMode] = useState('login');
  const [form, setForm] = useState({
    username: '',
    name: '',
    email: '',
    password: '',
    gdprConsent: true,
  });
  const [error, setError] = useState('');

  const submit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      if (mode === 'login') await login(form.email, form.password);
      else await register(form);
    } catch (err) {
      setError(err.response?.data?.message || 'Authentication failed');
    }
  };

  return (
    <div className="container" style={{ maxWidth: 440, marginTop: 48 }}>
      <form className="card" onSubmit={submit} style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        <h2>{mode === 'login' ? 'Sign In to PulsePeak' : 'Create Account'}</h2>
        {error && <p style={{ color: '#ef4444', margin: 0 }}>{error}</p>}
        {mode === 'register' && (
          <>
            <input placeholder="Username" value={form.username} onChange={(e) => setForm({ ...form, username: e.target.value })} required />
            <input placeholder="Full Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
          </>
        )}
        <input type="email" placeholder="Email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required />
        <input type="password" placeholder="Password (min 8 chars)" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} required />
        <button className="btn" type="submit">{mode === 'login' ? 'Sign In' : 'Register'}</button>
        <button type="button" onClick={() => setMode(mode === 'login' ? 'register' : 'login')}>
          {mode === 'login' ? 'Need an account? Register' : 'Already have an account? Sign In'}
        </button>
      </form>
    </div>
  );
}

function Shell() {
  const { user, token, socket } = useAuth();
  const [view, setView] = useState('dashboard');

  return (
    <>
      <Navbar view={view} setView={setView} />
      {!user ? <AuthScreen /> : view === 'admin' && user.role === 'admin' ? <AdminPanel token={token} socket={socket} /> : <Dashboard />}
    </>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <Shell />
      </AuthProvider>
    </ThemeProvider>
  );
}