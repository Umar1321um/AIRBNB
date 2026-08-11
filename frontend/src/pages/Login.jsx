import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      await login(email, password);
      navigate('/');
    } catch (err) {
      setError(err.response?.data?.message || 'Invalid email or password.');
    }
  };

  return (
    <div className="auth-card border">
      <h4 className="fw-bold text-center mb-4">Log in to StayHub</h4>

      {error && <div className="alert alert-danger py-2">{error}</div>}

      <div className="alert alert-info py-2 small">
        Demo accounts (password: <strong>password123</strong>)<br />
        Host: host@example.com &nbsp;|&nbsp; Guest: guest@example.com
      </div>

      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label className="form-label">Email</label>
          <input
            type="email"
            className="form-control"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>
        <div className="mb-3">
          <label className="form-label">Password</label>
          <input
            type="password"
            className="form-control"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>
        <button type="submit" className="btn btn-brand w-100">Log in</button>
      </form>
      <p className="text-center mt-3 mb-0 small">
        Don't have an account? <Link to="/register">Sign up</Link>
      </p>
    </div>
  );
}
