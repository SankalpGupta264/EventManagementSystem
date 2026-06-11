import React, { useState } from 'react';
import { Moon, Home } from 'lucide-react';

/**
 * Login component for signing in built-in and registered users.
 */
export function LoginView({ onLogin, onNavigate }) {
  const [error, setError] = useState('');

  function submit(event) {
    event.preventDefault();
    setError('');

    const form = new FormData(event.currentTarget);
    const username = String(form.get('username')).trim();
    const password = String(form.get('password'));

    if (!username || !password) {
      setError('Please enter both username and password');
      return;
    }

    if (!onLogin(username, password)) {
      setError('Invalid credentials');
    }
  }

  return (
    <main className="login-screen">
      <section className="login-panel">
        {/* Back to Home Link */}
        <div className="home-link-container">
          <button className="home-link-btn" onClick={() => onNavigate('home')}>
            <Home size={16} /> Back to Home
          </button>
        </div>

        {/* Brand */}
        <div className="brand large">
          <span className="brand-mark"><Moon size={22} /></span>
          <div>
            <strong>EventOS</strong>
            <small>Dark operations console</small>
          </div>
        </div>

        <form onSubmit={submit}>
          <label>
            Username
            <input name="username" placeholder="admin" autoComplete="username" required />
          </label>
          <label>
            Password
            <input name="password" type="password" placeholder="admin123" autoComplete="current-password" required />
          </label>
          
          {error && <p className="form-error">{error}</p>}
          
          <button className="primary-button" type="submit" style={{ marginTop: '0.5rem' }}>
            Sign in
          </button>

          <p className="auth-switch-text">
            Don't have an account? 
            <button type="button" className="auth-link-btn" onClick={() => onNavigate('register')}>
              Register
            </button>
          </p>
        </form>
      </section>
    </main>
  );
}
