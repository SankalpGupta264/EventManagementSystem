import React, { useState } from 'react';
import { Sparkles, Home } from 'lucide-react';

/**
 * Registration page component.
 * Allows users to register a new account with a role (Admin or Manager).
 */
export function RegisterView({ onRegister, onNavigate }) {
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  function handleSubmit(event) {
    event.preventDefault();
    setError('');
    
    const form = new FormData(event.currentTarget);
    const username = String(form.get('username')).trim();
    const password = String(form.get('password'));
    const confirmPassword = String(form.get('confirmPassword'));
    const role = String(form.get('role'));

    if (!username || !password || !confirmPassword) {
      setError('Please fill out all fields');
      return;
    }

    if (password !== confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    if (password.length < 6) {
      setError('Password must be at least 6 characters');
      return;
    }

    const result = onRegister(username, password, role);
    if (result.success) {
      setSuccess(true);
      setTimeout(() => {
        onNavigate('login');
      }, 1500);
    } else {
      setError(result.message || 'Registration failed');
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
          <span className="brand-mark"><Sparkles size={22} /></span>
          <div>
            <strong>EventOS</strong>
            <small>Create Operator Account</small>
          </div>
        </div>

        {success ? (
          <div style={{ textAlign: 'center', padding: '1.5rem 0' }}>
            <p style={{ color: '#49dfba', fontWeight: 'bold', fontSize: '1.1rem', margin: '0 0 0.5rem 0' }}>
              Registration Successful!
            </p>
            <p style={{ color: '#a9a197', margin: 0 }}>Redirecting to Login page...</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit}>
            <label>
              Username
              <input name="username" placeholder="Enter username" autoComplete="username" required />
            </label>
            
            <label>
              Password
              <input name="password" type="password" placeholder="Create password" required />
            </label>

            <label>
              Confirm Password
              <input name="confirmPassword" type="password" placeholder="Confirm password" required />
            </label>

            <label>
              Select Role
              <select name="role" style={{ width: '100%' }}>
                <option value="manager">Manager (Standard Operator)</option>
                <option value="admin">Admin (Full Access Control)</option>
              </select>
            </label>

            {error && <p className="form-error">{error}</p>}
            
            <button className="primary-button" type="submit" style={{ marginTop: '0.5rem' }}>
              Register Account
            </button>

            <p className="auth-switch-text">
              Already have an account? 
              <button type="button" className="auth-link-btn" onClick={() => onNavigate('login')}>
                Sign in
              </button>
            </p>
          </form>
        )}
      </section>
    </main>
  );
}
