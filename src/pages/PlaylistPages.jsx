// ========================================
// Menu — Playlist Pages
// ========================================

import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Play, Plus, Trash2 } from 'lucide-react';
import { defaultPlaylists, getPlaylistById } from '../data/playlists';
import { getSongById } from '../data/songs';
import { usePlayer } from '../contexts/PlayerContext';
import { useLibrary } from '../contexts/LibraryContext';
import { PlaylistCard, SongRow, Modal } from '../components/ui/UI';
import './Pages.css';

export function PlaylistList() {
  const navigate = useNavigate();
  const { userPlaylists, createPlaylist } = useLibrary();
  const [showCreate, setShowCreate] = useState(false);
  const [newName, setNewName] = useState('');
  const [newDesc, setNewDesc] = useState('');

  const handleCreate = () => {
    if (!newName.trim()) return;
    const pl = createPlaylist(newName.trim(), newDesc.trim());
    setNewName('');
    setNewDesc('');
    setShowCreate(false);
    navigate(`/playlist/${pl.id}`);
  };

  return (
    <div className="page page-enter">
      <div className="page-header-row">
        <div>
          <h1 className="page-title">Playlists</h1>
          <p className="page-subtitle">Your curated collections</p>
        </div>
        <button className="create-btn" onClick={() => setShowCreate(true)}>
          <Plus size={18} /> Create Playlist
        </button>
      </div>

      {userPlaylists.length > 0 && (
        <section className="content-section">
          <h2 className="section-title">Your Playlists</h2>
          <div className="results-grid">
            {userPlaylists.map(pl => (
              <PlaylistCard key={pl.id} playlist={pl} />
            ))}
          </div>
        </section>
      )}

      <section className="content-section">
        <h2 className="section-title">Featured Playlists</h2>
        <div className="results-grid">
          {defaultPlaylists.map(pl => (
            <PlaylistCard key={pl.id} playlist={pl} />
          ))}
        </div>
      </section>

      <Modal isOpen={showCreate} onClose={() => setShowCreate(false)} title="Create Playlist">
        <div className="modal-form">
          <input
            type="text"
            placeholder="Playlist name"
            value={newName}
            onChange={(e) => setNewName(e.target.value)}
            className="modal-input"
            autoFocus
          />
          <input
            type="text"
            placeholder="Description (optional)"
            value={newDesc}
            onChange={(e) => setNewDesc(e.target.value)}
            className="modal-input"
          />
          <button className="auth-btn auth-btn-primary" onClick={handleCreate}>Create</button>
        </div>
      </Modal>
    </div>
  );
}

export function PlaylistDetail() {
  const { id } = useParams();
  const { playTrack } = usePlayer();
  const { userPlaylists, deletePlaylist } = useLibrary();
  const navigate = useNavigate();

  // Check default playlists first, then user playlists
  let playlist = getPlaylistById(id);
  const isUserPlaylist = !playlist;
  if (!playlist) {
    playlist = userPlaylists.find(p => p.id === id);
  }

  if (!playlist) return <div className="page"><h1 className="page-title">Playlist not found</h1></div>;

  const playlistSongs = (playlist.songIds || []).map(sid => getSongById(sid)).filter(Boolean);

  const handlePlayAll = () => {
    if (playlistSongs.length > 0) playTrack(playlistSongs[0], playlistSongs);
  };

  const handleDelete = () => {
    if (confirm('Delete this playlist?')) {
      deletePlaylist(id);
      navigate('/playlists');
    }
  };

  return (
    <div className="page page-enter">
      <div className="playlist-hero">
        <div className="playlist-hero-cover" style={{ background: playlist.gradient }}>
          <span className="playlist-hero-icon">{playlist.icon || '🎵'}</span>
        </div>
        <div className="playlist-hero-info">
          <span className="album-hero-type">Playlist</span>
          <h1 className="album-hero-title">{playlist.name}</h1>
          {playlist.description && <p className="album-hero-artist">{playlist.description}</p>}
          <p className="album-hero-meta">{playlistSongs.length} songs</p>
          <div className="album-hero-actions">
            <button className="hero-play-btn" onClick={handlePlayAll} disabled={playlistSongs.length === 0}>
              <Play size={20} fill="white" /> Play All
            </button>
            {isUserPlaylist && (
              <button className="hero-share-btn danger" onClick={handleDelete}>
                <Trash2 size={18} />
              </button>
            )}
          </div>
        </div>
      </div>

      <div className="song-list">
        {playlistSongs.map((song, i) => (
          <SongRow key={song.id} song={song} index={i} songs={playlistSongs} showIndex />
        ))}
      </div>

      {playlistSongs.length === 0 && (
        <div className="empty-state">
          <p>This playlist is empty</p>
          <p className="empty-sub">Search for songs to add</p>
        </div>
      )}
    </div>
  );
}
