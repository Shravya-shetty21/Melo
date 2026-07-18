// ========================================
// Menu — TopBar Component
// ========================================

import { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Bell, ChevronLeft, ChevronRight, Menu as MenuIcon, User } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { useNotifications } from '../../contexts/NotificationContext';
import { useClickOutside } from '../../hooks';
import './TopBar.css';

export default function TopBar({ onMenuToggle }) {
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const { unreadCount } = useNotifications();
  const [showUserMenu, setShowUserMenu] = useState(false);
  const userMenuRef = useRef(null);

  useClickOutside(userMenuRef, () => setShowUserMenu(false));

  return (
    <header className="topbar">
      <div className="topbar-left">
        <button className="topbar-menu-btn hide-desktop" onClick={onMenuToggle} aria-label="Toggle menu">
          <MenuIcon size={22} />
        </button>
        <div className="topbar-nav-buttons hide-mobile">
          <button onClick={() => navigate(-1)} className="topbar-nav-btn" aria-label="Go back">
            <ChevronLeft size={20} />
          </button>
          <button onClick={() => navigate(1)} className="topbar-nav-btn" aria-label="Go forward">
            <ChevronRight size={20} />
          </button>
        </div>
      </div>

      <div className="topbar-right">
        <button className="topbar-icon-btn" onClick={() => navigate('/notifications')} aria-label="Notifications">
          <Bell size={20} />
          {unreadCount > 0 && <span className="notification-badge">{unreadCount}</span>}
        </button>

        <div className="topbar-user" ref={userMenuRef}>
          <button className="topbar-user-btn" onClick={() => setShowUserMenu(!showUserMenu)}>
            <div className="topbar-avatar">
              {user?.avatar ? (
                <img src={user.avatar} alt={user.username} />
              ) : (
                <User size={18} />
              )}
            </div>
            <span className="topbar-username hide-mobile">{user?.username || 'User'}</span>
          </button>

          {showUserMenu && (
            <div className="topbar-dropdown animate-scale-in">
              <button onClick={() => { navigate('/profile'); setShowUserMenu(false); }}>Profile</button>
              <button onClick={() => { navigate('/settings'); setShowUserMenu(false); }}>Settings</button>
              <div className="dropdown-divider" />
              <button onClick={() => { logout(); navigate('/'); setShowUserMenu(false); }} className="logout-btn">Log Out</button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
