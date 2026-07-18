// ========================================
// Menu — Sidebar Component
// ========================================

import { NavLink } from 'react-router-dom';
import { Home, Search, Compass, TrendingUp, Users, Disc3, ListMusic, Library, Heart, Settings, Menu, X, Music2 } from 'lucide-react';
import { useMediaQuery } from '../../hooks';
import './Sidebar.css';

const navItems = [
  { path: '/home', label: 'Home', icon: Home },
  { path: '/search', label: 'Search', icon: Search },
  { path: '/browse', label: 'Browse', icon: Compass },
  { path: '/trending', label: 'Trending', icon: TrendingUp },
  { divider: true },
  { path: '/artists', label: 'Artists', icon: Users },
  { path: '/albums', label: 'Albums', icon: Disc3 },
  { path: '/playlists', label: 'Playlists', icon: ListMusic },
  { divider: true },
  { path: '/library', label: 'Library', icon: Library },
  { path: '/favorites', label: 'Favorites', icon: Heart },
  { path: '/settings', label: 'Settings', icon: Settings },
];

export default function Sidebar({ isOpen, onToggle }) {
  const isMobile = useMediaQuery('(max-width: 768px)');

  return (
    <>
      {isMobile && isOpen && <div className="sidebar-overlay" onClick={onToggle} />}
      <aside className={`sidebar ${isOpen ? 'open' : 'collapsed'} ${isMobile ? 'mobile' : ''}`}>
        <div className="sidebar-header">
          <div className="sidebar-logo">
            <div className="logo-icon">
              <Music2 size={24} />
            </div>
            {isOpen && <span className="logo-text">Melo</span>}
          </div>
          <button className="sidebar-toggle" onClick={onToggle} aria-label="Toggle sidebar">
            {isOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        <nav className="sidebar-nav">
          {navItems.map((item, index) => {
            if (item.divider) {
              return <div key={`div-${index}`} className="sidebar-divider" />;
            }
            const Icon = item.icon;
            return (
              <NavLink
                key={item.path}
                to={item.path}
                className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}
                onClick={() => isMobile && onToggle()}
                title={item.label}
              >
                <Icon size={20} className="sidebar-icon" />
                {isOpen && <span className="sidebar-label">{item.label}</span>}
              </NavLink>
            );
          })}
        </nav>

        {isOpen && (
          <div className="sidebar-footer">
            <p className="sidebar-copyright">© 2024 Melo Music</p>
          </div>
        )}
      </aside>
    </>
  );
}
