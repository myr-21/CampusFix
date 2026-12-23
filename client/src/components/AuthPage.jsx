import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';

function AuthPage() {
  const { login, register } = useAuth();
  const [isRegister, setIsRegister] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', password: '' });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);
    try {
      if (isRegister) {
        if (!formData.name.trim()) {
          throw new Error('Name cannot be empty.');
        }
        await register({
          name: formData.name.trim(),
          email: formData.email.trim(),
          password: formData.password,
        });
      } else {
        await login({
          email: formData.email.trim(),
          password: formData.password,
        });
      }
    } catch (err) {
      setError(err.message || 'Authentication failed.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="auth-wrapper">
      <div className="auth-card">
        <div className="auth-header">
          <div className="brand-badge">CF</div>
          <div>
            <h1>CampusFix</h1>
            <p>{isRegister ? 'Create a Student Account' : 'Sign in to your account'}</p>
          </div>
        </div>

        {error && (
          <div className="alert-error" role="alert">
            <span>{error}</span>
            <button type="button" onClick={() => setError('')}>
              &times;
            </button>
          </div>
        )}

        <form onSubmit={handleSubmit} className="modal-form">
          {isRegister && (
            <div className="form-field">
              <label htmlFor="name">Full Name</label>
              <input
                id="name"
                name="name"
                type="text"
                required
                placeholder="e.g., Aarav Sharma"
                value={formData.name}
                onChange={handleChange}
              />
            </div>
          )}

          <div className="form-field">
            <label htmlFor="email">Email Address</label>
            <input
              id="email"
              name="email"
              type="email"
              required
              placeholder="e.g., student@campusfix.edu"
              value={formData.email}
              onChange={handleChange}
            />
          </div>

          <div className="form-field">
            <label htmlFor="password">Password</label>
            <input
              id="password"
              name="password"
              type="password"
              required
              minLength={6}
              placeholder="Minimum 6 characters"
              value={formData.password}
              onChange={handleChange}
            />
          </div>

          <button type="submit" className="btn btn-primary" disabled={submitting}>
            {submitting
              ? 'Please wait...'
              : isRegister
                ? 'Register as Student'
                : 'Sign In'}
          </button>
        </form>

        <div className="auth-switch">
          {isRegister ? (
            <p>
              Already have an account?{' '}
              <button
                type="button"
                className="link-btn"
                onClick={() => {
                  setIsRegister(false);
                  setError('');
                }}
              >
                Sign In
              </button>
            </p>
          ) : (
            <p>
              New student?{' '}
              <button
                type="button"
                className="link-btn"
                onClick={() => {
                  setIsRegister(true);
                  setError('');
                }}
              >
                Create an account
              </button>
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

export default AuthPage;
