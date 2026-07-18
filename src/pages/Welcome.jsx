// ========================================
// Menu — Welcome Page
// ========================================

import { useNavigate } from 'react-router-dom';
import { Music2, Headphones, Radio, Sparkles } from 'lucide-react';
import './Auth.css';

export default function Welcome() {
  const navigate = useNavigate();

  return (
    <div className="auth-page welcome-page">
      <div className="auth-bg">
        <div className="auth-bg-orb orb-1" />
        <div className="auth-bg-orb orb-2" />
        <div className="auth-bg-orb orb-3" />
      </div>

      <div className="welcome-content">
        <div className="welcome-hero">
          <div className="welcome-logo">
            <div className="welcome-logo-icon">
              <Music2 size={48} />
            </div>
          </div>
          <h1 className="welcome-title">Melo</h1>
          <p className="welcome-subtitle">Your Music. Your Mood. Your World.</p>
        </div>

        <div className="welcome-features">
          <div className="welcome-feature">
            <Headphones size={24} />
            <span>Millions of Songs</span>
          </div>
          <div className="welcome-feature">
            <Radio size={24} />
            <span>Live Radio</span>
          </div>
          <div className="welcome-feature">
            <Sparkles size={24} />
            <span>Personalized For You</span>
          </div>
        </div>

        <div className="welcome-actions">
          <button className="auth-btn auth-btn-primary" onClick={() => navigate('/signup')}>
            Get Started
          </button>
          <button className="auth-btn auth-btn-outline" onClick={() => navigate('/login')}>
            I already have an account
          </button>
        </div>

        <p className="welcome-terms">
          By continuing, you agree to our Terms of Service and Privacy Policy.
        </p>
      </div>
    </div>
  );
}
