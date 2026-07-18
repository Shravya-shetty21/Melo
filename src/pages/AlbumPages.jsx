// ========================================
// Menu — Album List + Detail Pages
// ========================================

import { useParams } from 'react-router-dom';
import { Play, Heart, Share2, Clock } from 'lucide-react';
import { albums, getAlbumById } from '../data/albums';
import { getSongsByAlbum } from '../data/songs';
import { usePlayer } from '../contexts/PlayerContext';
import { useLibrary } from '../contexts/LibraryContext';
import { AlbumCard, SongRow } from '../components/ui/UI';
import { getCoverUrl, formatDuration } from '../utils/formatters';
import './Pages.css';

export function AlbumList() {
  return (
    <div className="page page-enter">
      <h1 className="page-title">Albums</h1>
      <p className="page-subtitle">Explore albums from your favorite artists</p>
      <div className="results-grid">
        {albums.map(album => (
          <AlbumCard key={album.id} album={album} />
        ))}
      </div>
    </div>
  );
}

export function AlbumDetail() {
  const { id } = useParams();
  const album = getAlbumById(id);
  const { playTrack } = usePlayer();
  const { isAlbumLiked, toggleLikeAlbum } = useLibrary();

  if (!album) return <div className="page"><h1 className="page-title">Album not found</h1></div>;

  const albumSongs = getSongsByAlbum(id);
  const totalDuration = albumSongs.reduce((sum, s) => sum + (s.duration || 0), 0);

  return (
    <div className="page page-enter">
      <div className="album-hero">
        <div className="album-hero-cover">
          <img src={getCoverUrl(id, 400)} alt={album.title} />
        </div>
        <div className="album-hero-info">
          <span className="album-hero-type">Album</span>
          <h1 className="album-hero-title">{album.title}</h1>
          <p className="album-hero-artist">{album.artist}</p>
          <p className="album-hero-meta">
            {album.year} · {album.trackCount || albumSongs.length} songs · {formatDuration(totalDuration)}
          </p>
          <div className="album-hero-actions">
            <button className="hero-play-btn" onClick={() => albumSongs.length > 0 && playTrack(albumSongs[0], albumSongs)}>
              <Play size={20} fill="white" /> Play
            </button>
            <button
              className={`hero-like-btn ${isAlbumLiked(id) ? 'liked' : ''}`}
              onClick={() => toggleLikeAlbum(id)}
            >
              <Heart size={20} fill={isAlbumLiked(id) ? 'currentColor' : 'none'} />
            </button>
            <button className="hero-share-btn"><Share2 size={18} /></button>
          </div>
        </div>
      </div>

      <div className="song-list-header">
        <span className="slh-index">#</span>
        <span className="slh-title">Title</span>
        <span className="slh-plays hide-mobile">Plays</span>
        <span className="slh-duration"><Clock size={14} /></span>
      </div>

      <div className="song-list">
        {albumSongs.map((song, i) => (
          <SongRow key={song.id} song={song} index={i} songs={albumSongs} showIndex />
        ))}
      </div>

      {albumSongs.length === 0 && (
        <div className="empty-state">
          <p>No tracks available for this album</p>
        </div>
      )}
    </div>
  );
}
