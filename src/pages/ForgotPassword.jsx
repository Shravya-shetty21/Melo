// ========================================
// Menu — Forgot Password Page
// ========================================

import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Mail, ArrowLeft, Music2, CheckCircle } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import './Auth.css';

export default function ForgotPassword() {
  const { resetPassword } = useAuth();
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (!email) { setError('Please enter your email.'); return; }
    setLoading(true);
    try {
      await resetPassword(email);
      setSent(true);
    } catch (err) {
      setError(err.message);
    }
    setLoading(false);
  };

  return (
    <div className="auth-page">
      <div className="auth-bg">
        <div className="auth-bg-orb orb-1" />
        <div className="auth-bg-orb orb-2" />
      </div>

      <div className="auth-card glass">
        <div className="auth-header">
          <Link to="/" className="auth-logo-link">
            <div className="auth-logo-icon"><Music2 size={24} /></div>
            <span className="auth-logo-text">Melo</span>
          </Link>
          {sent ? (
            <>
              <CheckCircle size={48} className="auth-success-icon" />
              <h2 className="auth-title">Check your email</h2>
              <p className="auth-desc">We've sent a password reset link to {email}</p>
            </>
          ) : (
            <>
              <h2 className="auth-title">Forgot password?</h2>
              <p className="auth-desc">Enter your email and we'll send you a reset link</p>
            </>
          )}
        </div>

        {error && <div className="auth-error">{error}</div>}

        {!sent && (
          <form onSubmit={handleSubmit} className="auth-form">
            <div className="auth-field">
              <Mail size={18} className="auth-field-icon" />
              <input
                type="email"
                placeholder="Email address"
                value={email}
                onChange={e => setEmail(e.target.value)}
                autoComplete="email"
              />
            </div>

            <button type="submit" className="auth-btn auth-btn-primary" disabled={loading}>
              {loading ? 'Sending...' : 'Send Reset Link'}
            </button>
          </form>
        )}

        <Link to="/login" className="auth-back-link">
          <ArrowLeft size={16} />
          Back to sign in
        </Link>
      </div>
    </div>
  );
}
