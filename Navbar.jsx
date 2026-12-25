import React from 'react';
import { Sun, Moon, LogOut, Shield } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';

export default function Navbar({ view, setView }) {
  const { user, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();

  return (
    <header className="card" style={{ borderRadius: 0, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
      <strong>PulsePeak</strong>
      <nav style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
        {user && (
          <>
            <button className="btn" onClick={() => setView('dashboard')}>Dashboard</button>
            {user.role === 'admin' && (
              <button className="btn" onClick={() => setView('admin')}>
                <Shield size={14} /> Admin
              </button>
            )}
          </>
        )}
        <button className="btn" onClick={toggleTheme} aria-label="Toggle theme">
          {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
        </button>
        {user && (
          <button className="btn" onClick={logout} aria-label="Logout">
            <LogOut size={16} />
          </button>
        )}
      </nav>
    </header>
  );
}