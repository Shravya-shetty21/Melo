// ========================================
// Menu — Favorites, Library, Profile, Settings, Notifications
// ========================================

import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Heart, Disc3, Users, Download, ListMusic, Clock, Sun, Moon, Volume2, Bell, Shield, LogOut, User, Mail, Lock, Check } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { useLibrary } from '../contexts/LibraryContext';
import { useTheme } from '../contexts/ThemeContext';
import { useNotifications } from '../contexts/NotificationContext';
import { getSongById } from '../data/songs';
import { getAlbumById } from '../data/albums';
import { getArtistById } from '../data/artists';
import { defaultPlaylists } from '../data/playlists';
import { SongRow, AlbumCard, ArtistCard, PlaylistCard } from '../components/ui/UI';
import './Pages.css';

// ---- Favorites Page ----
export function Favorites() {
  const { likedSongs, likedAlbums, likedArtists, likedPlaylists, userPlaylists } = useLibrary();
  const [tab, setTab] = useState('songs');

  const favSongs = likedSongs.map(id => getSongById(id)).filter(Boolean);
  const favAlbums = likedAlbums.map(id => getAlbumById(id)).filter(Boolean);
  const favArtists = likedArtists.map(id => getArtistById(id)).filter(Boolean);
  const favPlaylists = (likedPlaylists || []).map(id => 
    userPlaylists.find(p => p.id === id) || defaultPlaylists.find(p => p.id === id)
  ).filter(Boolean);

  return (
    <div className="page page-enter">
      <h1 className="page-title">Favorites</h1>
      <p className="page-subtitle">All your liked content in one place</p>

      <div className="search-tabs" style={{ marginBottom: 'var(--space-6)' }}>
        <button className={`search-tab ${tab === 'songs' ? 'active' : ''}`} onClick={() => setTab('songs')}>
          <Heart size={16} /> Songs ({favSongs.length})
        </button>
        <button className={`search-tab ${tab === 'albums' ? 'active' : ''}`} onClick={() => setTab('albums')}>
          <Disc3 size={16} /> Albums ({favAlbums.length})
        </button>
        <button className={`search-tab ${tab === 'artists' ? 'active' : ''}`} onClick={() => setTab('artists')}>
          <Users size={16} /> Artists ({favArtists.length})
        </button>
        <button className={`search-tab ${tab === 'playlists' ? 'active' : ''}`} onClick={() => setTab('playlists')}>
          <ListMusic size={16} /> Playlists ({favPlaylists.length})
        </button>
      </div>

      {tab === 'songs' && (
        <div className="song-list">
          {favSongs.length > 0 ? favSongs.map((song, i) => (
            <SongRow key={song.id} song={song} index={i} songs={favSongs} showIndex />
          )) : <div className="empty-state"><p>No liked songs yet</p><p className="empty-sub">Like songs by tapping the heart icon</p></div>}
        </div>
      )}

      {tab === 'albums' && (
        <div className="results-grid">
          {favAlbums.length > 0 ? favAlbums.map(album => (
            <AlbumCard key={album.id} album={album} />
          )) : <div className="empty-state"><p>No liked albums yet</p></div>}
        </div>
      )}

      {tab === 'artists' && (
        <div className="results-grid artists-grid">
          {favArtists.length > 0 ? favArtists.map(artist => (
            <ArtistCard key={artist.id} artist={artist} />
          )) : <div className="empty-state"><p>No liked artists yet</p></div>}
        </div>
      )}

      {tab === 'playlists' && (
        <div className="results-grid">
          {favPlaylists.length > 0 ? favPlaylists.map(playlist => (
            <PlaylistCard key={playlist.id} playlist={playlist} />
          )) : <div className="empty-state"><p>No liked playlists yet</p></div>}
        </div>
      )}
    </div>
  );
}

// ---- Library Page ----
export function Library() {
  const { likedSongs, recentlyPlayed, userPlaylists, downloads } = useLibrary();
  const navigate = useNavigate();

  const sections = [
    { icon: Heart, label: 'Liked Songs', count: likedSongs.length, path: '/favorites', color: 'var(--accent-pink)' },
    { icon: Clock, label: 'Recently Played', count: recentlyPlayed.length, path: '/favorites', color: 'var(--accent-blue)' },
    { icon: ListMusic, label: 'Playlists', count: userPlaylists.length, path: '/playlists', color: 'var(--primary-500)' },
    { icon: Disc3, label: 'Albums', count: 0, path: '/albums', color: 'var(--accent-cyan)' },
    { icon: Users, label: 'Artists', count: 0, path: '/artists', color: 'var(--accent-green)' },
    { icon: Download, label: 'Downloads', count: downloads.length, path: '/favorites', color: 'var(--accent-orange)' },
  ];

  const recentSongs = recentlyPlayed.slice(0, 20).map(id => getSongById(id)).filter(Boolean);

  return (
    <div className="page page-enter">
      <h1 className="page-title">Your Library</h1>

      <div className="library-grid">
        {sections.map(({ icon: Icon, label, count, path, color }) => (
          <button key={label} className="library-card glass" onClick={() => navigate(path)}>
            <Icon size={24} style={{ color }} />
            <span className="library-card-label">{label}</span>
            <span className="library-card-count">{count}</span>
          </button>
        ))}
      </div>

      {recentSongs.length > 0 && (
        <section className="content-section">
          <h2 className="section-title">Recently Played</h2>
          <div className="song-list">
            {recentSongs.map((song, i) => (
              <SongRow key={song.id} song={song} index={i} songs={recentSongs} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

// ---- Profile Page ----
export function Profile() {
  const { user, updateProfile, changePassword, logout } = useAuth();
  const navigate = useNavigate();
  const [editing, setEditing] = useState(false);
  const [username, setUsername] = useState(user?.username || '');
  const [currentPass, setCurrentPass] = useState('');
  const [newPass, setNewPass] = useState('');
  const [showPassForm, setShowPassForm] = useState(false);
  const [message, setMessage] = useState('');

  const handleSave = async () => {
    await updateProfile({ username });
    setEditing(false);
    setMessage('Profile updated!');
    setTimeout(() => setMessage(''), 3000);
  };

  const handleChangePassword = async () => {
    try {
      await changePassword(currentPass, newPass);
      setShowPassForm(false);
      setCurrentPass('');
      setNewPass('');
      setMessage('Password changed!');
      setTimeout(() => setMessage(''), 3000);
    } catch (err) {
      setMessage(err.message);
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <div className="page page-enter">
      <h1 className="page-title">Profile</h1>

      {message && <div className="profile-message">{message}</div>}

      <div className="profile-card glass">
        <div className="profile-avatar">
          <User size={40} />
        </div>
        <div className="profile-info">
          {editing ? (
            <input className="modal-input" value={username} onChange={e => setUsername(e.target.value)} autoFocus />
          ) : (
            <h2 className="profile-name">{user?.username}</h2>
          )}
          <p className="profile-email"><Mail size={14} /> {user?.email}</p>
        </div>
        {editing ? (
          <div className="profile-actions">
            <button className="create-btn" onClick={handleSave}><Check size={16} /> Save</button>
            <button className="text-btn" onClick={() => setEditing(false)}>Cancel</button>
          </div>
        ) : (
          <button className="text-btn" onClick={() => setEditing(true)}>Edit Profile</button>
        )}
      </div>

      <div className="settings-section">
        <button className="settings-item" onClick={() => setShowPassForm(!showPassForm)}>
          <Lock size={18} /> <span>Change Password</span>
        </button>
        {showPassForm && (
          <div className="settings-form">
            <input className="modal-input" type="password" placeholder="Current password" value={currentPass} onChange={e => setCurrentPass(e.target.value)} />
            <input className="modal-input" type="password" placeholder="New password" value={newPass} onChange={e => setNewPass(e.target.value)} />
            <button className="create-btn" onClick={handleChangePassword}>Update Password</button>
          </div>
        )}
        <button className="settings-item danger" onClick={handleLogout}>
          <LogOut size={18} /> <span>Log Out</span>
        </button>
      </div>
    </div>
  );
}

// ---- Settings Page ----
export function Settings() {
  const { theme, toggleTheme } = useTheme();

  return (
    <div className="page page-enter">
      <h1 className="page-title">Settings</h1>

      <div className="settings-section">
        <h2 className="section-title">Appearance</h2>
        <div className="settings-item" onClick={toggleTheme}>
          {theme === 'dark' ? <Moon size={18} /> : <Sun size={18} />}
          <span>Theme</span>
          <span className="settings-value">{theme === 'dark' ? 'Dark Mode' : 'Light Mode'}</span>
        </div>
      </div>

      <div className="settings-section">
        <h2 className="section-title">Playback</h2>
        <div className="settings-item">
          <Volume2 size={18} />
          <span>Audio Quality</span>
          <span className="settings-value">High (320 kbps)</span>
        </div>
      </div>

      <div className="settings-section">
        <h2 className="section-title">Notifications</h2>
        <div className="settings-item">
          <Bell size={18} />
          <span>Push Notifications</span>
          <span className="settings-value">Enabled</span>
        </div>
      </div>

      <div className="settings-section">
        <h2 className="section-title">Privacy</h2>
        <div className="settings-item">
          <Shield size={18} />
          <span>Private Session</span>
          <span className="settings-value">Off</span>
        </div>
      </div>
    </div>
  );
}

// ---- Notifications Page ----
export function Notifications() {
  const { notifications, markAsRead, markAllAsRead, clearNotifications } = useNotifications();

  const getIcon = (type) => {
    switch(type) {
      case 'release': return '🎵';
      case 'playlist': return '📋';
      case 'recommendation': return '✨';
      default: return '🔔';
    }
  };

  return (
    <div className="page page-enter">
      <div className="page-header-row">
        <h1 className="page-title">Notifications</h1>
        <div style={{ display: 'flex', gap: 'var(--space-2)' }}>
          <button className="text-btn" onClick={markAllAsRead}>Mark all read</button>
          <button className="text-btn" onClick={clearNotifications}>Clear all</button>
        </div>
      </div>

      <div className="notification-list">
        {notifications.length === 0 && (
          <div className="empty-state"><p>No notifications</p></div>
        )}
        {notifications.map(notif => (
          <div
            key={notif.id}
            className={`notification-item ${notif.read ? '' : 'unread'}`}
            onClick={() => markAsRead(notif.id)}
          >
            <span className="notification-icon">{getIcon(notif.type)}</span>
            <div className="notification-content">
              <p className="notification-title">{notif.title}</p>
              <p className="notification-message">{notif.message}</p>
              <p className="notification-time">{notif.time}</p>
            </div>
            {!notif.read && <div className="notification-dot" />}
          </div>
        ))}
      </div>
    </div>
  );
}
