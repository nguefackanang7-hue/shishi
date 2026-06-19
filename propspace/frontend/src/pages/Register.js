import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { registerUser } from '../api';
import { useAuth } from '../context/AuthContext';
import './Auth.css';

export default function Register() {
  const [form, setForm] = useState({ username: '', email: '', password: '', fullName: '' });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => setForm((p) => ({ ...p, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.username || !form.email || !form.password) return setError('Username, email, and password are required.');
    if (form.password.length < 6) return setError('Password must be at least 6 characters.');
    setLoading(true); setError('');
    try {
      const data = await registerUser(form);
      login(data.token, data.user);
      navigate('/dashboard');
    } catch (err) {
      setError(err.message || 'Registration failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <div className="auth-header">
          <div className="auth-logo">P</div>
          <h1 className="auth-title">Create an account</h1>
          <p className="auth-sub">List properties and manage your portfolio</p>
        </div>
        {error && <div className="alert alert-error">{error}</div>}
        <form onSubmit={handleSubmit} className="auth-form">
          <div className="form-group">
            <label className="form-label" htmlFor="fullName">Full Name</label>
            <input id="fullName" name="fullName" className="form-input"
              value={form.fullName} onChange={handleChange} placeholder="Jane Doe" />
          </div>
          <div className="form-group">
            <label className="form-label" htmlFor="username">Username *</label>
            <input id="username" name="username" className="form-input" required minLength={3}
              value={form.username} onChange={handleChange} placeholder="janedoe" autoComplete="username" />
          </div>
          <div className="form-group">
            <label className="form-label" htmlFor="email">Email *</label>
            <input id="email" name="email" type="email" className="form-input" required autoComplete="email"
              value={form.email} onChange={handleChange} placeholder="you@example.com" />
          </div>
          <div className="form-group">
            <label className="form-label" htmlFor="password">Password *</label>
            <input id="password" name="password" type="password" className="form-input" required minLength={6}
              value={form.password} onChange={handleChange} placeholder="Min. 6 characters" autoComplete="new-password" />
          </div>
          <button type="submit" className="btn btn-primary btn-full" disabled={loading}>
            {loading ? 'Creating account…' : 'Create Account'}
          </button>
        </form>
        <p className="auth-footer">
          Already have an account? <Link to="/login" className="auth-link">Sign in</Link>
        </p>
      </div>
    </div>
  );
}
