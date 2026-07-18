// ========================================
// Menu — Root App Component
// ========================================

import { useState, useEffect } from 'react';
import { Routes, Route } from 'react-router-dom';
import { usePlayer } from './contexts/PlayerContext';
import { useLibrary } from './contexts/LibraryContext';
import { ProtectedRoute, PublicRoute } from './components/auth/ProtectedRoute';
import Sidebar from './components/layout/Sidebar';
import TopBar from './components/layout/TopBar';
import MiniPlayer from './components/layout/MiniPlayer';
import FullScreenPlayer from './components/layout/FullScreenPlayer';
import { useMediaQuery } from './hooks';

// Pages
import Welcome from './pages/Welcome';
import Login from './pages/Login';
import Signup from './pages/Signup';
import ForgotPassword from './pages/ForgotPassword';
import Home from './pages/Home';
import Search from './pages/Search';
import Browse from './pages/Browse';
import CategoryPage from './pages/CategoryPage';
import Trending from './pages/Trending';
import { ArtistList, ArtistDetail } from './pages/ArtistPages';
import { AlbumList, AlbumDetail } from './pages/AlbumPages';
import { PlaylistList, PlaylistDetail } from './pages/PlaylistPages';
import { Favorites, Library, Profile, Settings, Notifications } from './pages/OtherPages';

import './App.css';

// Bridges PlayerContext -> LibraryContext without creating a circular dependency
function PlayerBridge() {
  const { currentTrack } = usePlayer();
  const { addToRecentlyPlayed } = useLibrary();

  useEffect(() => {
    if (currentTrack?.id) {
      addToRecentlyPlayed(currentTrack.id);
    }
  }, [currentTrack?.id]); // eslint-disable-line react-hooks/exhaustive-deps

  return null;
}

function AppLayout({ children }) {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const isMobile = useMediaQuery('(max-width: 768px)');
  const { showFullScreen } = usePlayer();

  return (
    <div className="app-layout">
      <PlayerBridge />
      <Sidebar isOpen={isMobile ? sidebarOpen : sidebarOpen} onToggle={() => setSidebarOpen(!sidebarOpen)} />
      <main className={`app-main ${sidebarOpen && !isMobile ? '' : 'sidebar-collapsed'} ${isMobile ? 'mobile' : ''}`}>
        <TopBar onMenuToggle={() => setSidebarOpen(!sidebarOpen)} />
        <div className="app-content">
          {children}
        </div>
      </main>
      <MiniPlayer />
      {showFullScreen && <FullScreenPlayer />}
    </div>
  );
}

export default function App() {
  return (
    <Routes>
      {/* ---- Public Routes ---- */}
      <Route path="/" element={<PublicRoute><Welcome /></PublicRoute>} />
      <Route path="/login" element={<PublicRoute><Login /></PublicRoute>} />
      <Route path="/signup" element={<PublicRoute><Signup /></PublicRoute>} />
      <Route path="/forgot-password" element={<PublicRoute><ForgotPassword /></PublicRoute>} />

      {/* ---- Protected Routes ---- */}
      <Route path="/home" element={<ProtectedRoute><AppLayout><Home /></AppLayout></ProtectedRoute>} />
      <Route path="/search" element={<ProtectedRoute><AppLayout><Search /></AppLayout></ProtectedRoute>} />
      <Route path="/browse" element={<ProtectedRoute><AppLayout><Browse /></AppLayout></ProtectedRoute>} />
      <Route path="/category/:id" element={<ProtectedRoute><AppLayout><CategoryPage /></AppLayout></ProtectedRoute>} />
      <Route path="/trending" element={<ProtectedRoute><AppLayout><Trending /></AppLayout></ProtectedRoute>} />
      <Route path="/artists" element={<ProtectedRoute><AppLayout><ArtistList /></AppLayout></ProtectedRoute>} />
      <Route path="/artist/:id" element={<ProtectedRoute><AppLayout><ArtistDetail /></AppLayout></ProtectedRoute>} />
      <Route path="/albums" element={<ProtectedRoute><AppLayout><AlbumList /></AppLayout></ProtectedRoute>} />
      <Route path="/album/:id" element={<ProtectedRoute><AppLayout><AlbumDetail /></AppLayout></ProtectedRoute>} />
      <Route path="/playlists" element={<ProtectedRoute><AppLayout><PlaylistList /></AppLayout></ProtectedRoute>} />
      <Route path="/playlist/:id" element={<ProtectedRoute><AppLayout><PlaylistDetail /></AppLayout></ProtectedRoute>} />
      <Route path="/favorites" element={<ProtectedRoute><AppLayout><Favorites /></AppLayout></ProtectedRoute>} />
      <Route path="/library" element={<ProtectedRoute><AppLayout><Library /></AppLayout></ProtectedRoute>} />
      <Route path="/profile" element={<ProtectedRoute><AppLayout><Profile /></AppLayout></ProtectedRoute>} />
      <Route path="/settings" element={<ProtectedRoute><AppLayout><Settings /></AppLayout></ProtectedRoute>} />
      <Route path="/notifications" element={<ProtectedRoute><AppLayout><Notifications /></AppLayout></ProtectedRoute>} />

      {/* ---- Fallback ---- */}
      <Route path="*" element={<PublicRoute><Welcome /></PublicRoute>} />
    </Routes>
  );
}
