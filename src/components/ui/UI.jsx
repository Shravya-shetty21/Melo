// ========================================
// Menu — Shared UI Components
// ========================================

import { useRef, useState, useEffect } from 'react';
import { Play, ChevronLeft, ChevronRight, X, Heart, MoreVertical, Plus, ListMusic, Download, Share2 } from 'lucide-react';
import { usePlayer } from '../../contexts/PlayerContext';
import { useLibrary } from '../../contexts/LibraryContext';
import { getCoverUrl, getArtistImageUrl, formatDuration, formatNumber } from '../../utils/formatters';
import { useNavigate } from 'react-router-dom';
import { songs } from '../../data/songs';
import { albums } from '../../data/albums';
import './UI.css';

// ---- Song Card ----
export function SongCard({ song, songs = [], compact = false }) {
  const { playTrack, currentTrack, isPlaying } = usePlayer();
  const { isSongLiked, toggleLikeSong } = useLibrary();
  const isCurrentSong = currentTrack?.id === song.id;
  const liked = isSongLiked(song.id);

  const handlePlay = (e) => {
    e.stopPropagation();
    playTrack(song, songs.length > 0 ? songs : [song]);
  };

  const handleLike = (e) => {
    e.stopPropagation();
    toggleLikeSong(song.id);
  };

  return (
    <div className={`song-card ${compact ? 'compact' : ''} ${isCurrentSong ? 'playing' : ''}`} onClick={handlePlay}>
      <div className="song-card-cover">
        <img src={getCoverUrl(song.id)} alt={song.title} loading="lazy" />
        <div className="song-card-overlay">
          <button className="song-card-play" onClick={handlePlay} aria-label="Play">
            <Play size={compact ? 18 : 22} fill="white" />
          </button>
        </div>
        <button className={`song-card-heart ${liked ? 'liked' : ''}`} onClick={handleLike} aria-label="Like song">
          <Heart size={16} fill={liked ? 'currentColor' : 'none'} />
        </button>
        {isCurrentSong && isPlaying && (
          <div className="song-card-playing-indicator">
            <span /><span /><span /><span />
          </div>
        )}
      </div>
      <div className="song-card-info">
        <p className="song-card-title truncate">{song.title}</p>
        <p className="song-card-artist truncate">{song.artist}</p>
      </div>
    </div>
  );
}

// ---- Artist Card ----
export function ArtistCard({ artist }) {
  const navigate = useNavigate();
  const { isArtistLiked, toggleLikeArtist } = useLibrary();
  const songCount = songs.filter(s => s.artistId === artist.id).length;
  const albumCount = albums.filter(a => a.artistId === artist.id).length;
  const liked = isArtistLiked(artist.id);

  const handleLike = (e) => {
    e.stopPropagation();
    toggleLikeArtist(artist.id);
  };

  return (
    <div className="artist-card" onClick={() => navigate(`/artist/${artist.id}`)}>
      <div className="artist-card-img">
        <img src={getArtistImageUrl(artist.id)} alt={artist.name} loading="lazy" />
        <button className={`song-card-heart ${liked ? 'liked' : ''}`} onClick={handleLike} aria-label="Like artist">
          <Heart size={16} fill={liked ? 'currentColor' : 'none'} />
        </button>
      </div>
      <p className="artist-card-name truncate">{artist.name}</p>
      <p className="artist-card-genre truncate">{artist.genre}</p>
      <p className="artist-card-meta truncate">
        {albumCount} {albumCount === 1 ? 'Album' : 'Albums'} · {songCount} {songCount === 1 ? 'Song' : 'Songs'}
      </p>
    </div>
  );
}

// ---- Album Card ----
export function AlbumCard({ album }) {
  const navigate = useNavigate();
  const { playTrack } = usePlayer();
  const { isAlbumLiked, toggleLikeAlbum } = useLibrary();
  const liked = isAlbumLiked(album.id);

  const handleLike = (e) => {
    e.stopPropagation();
    toggleLikeAlbum(album.id);
  };

  const handlePlay = (e) => {
    e.stopPropagation();
    const albumSongs = songs.filter(s => s.albumId === album.id);
    if (albumSongs.length > 0) {
      playTrack(albumSongs[0], albumSongs);
    }
  };

  return (
    <div className="album-card" onClick={() => navigate(`/album/${album.id}`)}>
      <div className="album-card-cover">
        <img src={getCoverUrl(album.id)} alt={album.title} loading="lazy" />
        <div className="song-card-overlay">
          <button className="song-card-play" onClick={handlePlay} aria-label="Play album">
            <Play size={22} fill="white" />
          </button>
        </div>
        <button className={`song-card-heart ${liked ? 'liked' : ''}`} onClick={handleLike} aria-label="Like album">
          <Heart size={16} fill={liked ? 'currentColor' : 'none'} />
        </button>
      </div>
      <p className="album-card-title truncate">{album.title}</p>
      <p className="album-card-artist truncate">{album.artist}</p>
    </div>
  );
}

// ---- Playlist Card ----
export function PlaylistCard({ playlist, onClick }) {
  const navigate = useNavigate();
  const { isPlaylistLiked, toggleLikePlaylist } = useLibrary();
  const liked = isPlaylistLiked(playlist.id);

  const handleLike = (e) => {
    e.stopPropagation();
    toggleLikePlaylist(playlist.id);
  };

  const handleClick = () => {
    if (onClick) onClick();
    else navigate(`/playlist/${playlist.id}`);
  };

  return (
    <div className="playlist-card" onClick={handleClick}>
      <div className="playlist-card-cover" style={{ background: playlist.gradient }}>
        <span className="playlist-card-icon">{playlist.icon || '🎵'}</span>
        <button className={`song-card-heart ${liked ? 'liked' : ''}`} onClick={handleLike} aria-label="Like playlist">
          <Heart size={16} fill={liked ? 'currentColor' : 'none'} />
        </button>
      </div>
      <p className="playlist-card-name truncate">{playlist.name}</p>
      <p className="playlist-card-desc truncate">{playlist.description || `${playlist.songIds?.length || 0} songs`}</p>
    </div>
  );
}

// ---- Category Card ----
export function CategoryCard({ category, onClick }) {
  return (
    <div className="category-card" onClick={onClick} style={{ background: category.gradient }}>
      <span className="category-card-icon">{category.icon}</span>
      <span className="category-card-name">{category.name}</span>
    </div>
  );
}

// ---- Horizontal Scroll Container ----
export function HorizontalScroll({ title, children, viewAllLink, onViewAll }) {
  const scrollRef = useRef(null);
  const [showLeft, setShowLeft] = useState(false);
  const [showRight, setShowRight] = useState(true);
  const navigate = useNavigate();

  const checkScroll = () => {
    if (!scrollRef.current) return;
    const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
    setShowLeft(scrollLeft > 10);
    setShowRight(scrollLeft < scrollWidth - clientWidth - 10);
  };

  useEffect(() => {
    checkScroll();
    const el = scrollRef.current;
    if (el) el.addEventListener('scroll', checkScroll, { passive: true });
    return () => el?.removeEventListener('scroll', checkScroll);
  }, []);

  const scroll = (dir) => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: dir * 300, behavior: 'smooth' });
    }
  };

  return (
    <section className="h-scroll-section">
      <div className="h-scroll-header">
        <h2 className="h-scroll-title">{title}</h2>
        {(viewAllLink || onViewAll) && (
          <button className="h-scroll-viewall" onClick={() => onViewAll ? onViewAll() : navigate(viewAllLink)}>
            View All
          </button>
        )}
      </div>
      <div className="h-scroll-wrapper">
        {showLeft && (
          <button className="h-scroll-arrow left" onClick={() => scroll(-1)} aria-label="Scroll left">
            <ChevronLeft size={20} />
          </button>
        )}
        <div className="h-scroll-container" ref={scrollRef}>
          {children}
        </div>
        {showRight && (
          <button className="h-scroll-arrow right" onClick={() => scroll(1)} aria-label="Scroll right">
            <ChevronRight size={20} />
          </button>
        )}
      </div>
    </section>
  );
}

// ---- Song List Row ----
export function SongRow({ song, index, songs = [], showIndex = false }) {
  const { playTrack, currentTrack, isPlaying } = usePlayer();
  const { isSongLiked, toggleLikeSong, userPlaylists, addSongToPlaylist, isDownloaded, toggleDownload } = useLibrary();
  const isActive = currentTrack?.id === song.id;
  const liked = isSongLiked(song.id);
  const downloaded = isDownloaded(song.id);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef(null);
  const [showPlaylistPicker, setShowPlaylistPicker] = useState(false);

  useEffect(() => {
    if (!menuOpen) return;
    const handleClick = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setMenuOpen(false);
        setShowPlaylistPicker(false);
      }
    };
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, [menuOpen]);

  const handleLike = (e) => {
    e.stopPropagation();
    toggleLikeSong(song.id);
  };

  const handleMore = (e) => {
    e.stopPropagation();
    setMenuOpen(v => !v);
    setShowPlaylistPicker(false);
  };

  return (
    <div className={`song-row ${isActive ? 'active' : ''}`} onClick={() => playTrack(song, songs)}>
      {showIndex && (
        <span className="song-row-index">{isActive && isPlaying ? (
          <div className="music-bars"><span /><span /><span /><span /></div>
        ) : index + 1}</span>
      )}
      <div className="song-row-cover">
        <img src={getCoverUrl(song.id, 80)} alt="" loading="lazy" />
      </div>
      <div className="song-row-info">
        <p className={`song-row-title truncate ${isActive ? 'highlight' : ''}`}>{song.title}</p>
        <p className="song-row-artist truncate">{song.artist}</p>
      </div>
      <span className="song-row-plays hide-mobile">{formatNumber(song.plays)}</span>
      <span className="song-row-duration">{formatDuration(song.duration)}</span>
      <button
        className={`song-row-like ${liked ? 'liked' : ''}`}
        onClick={handleLike}
        aria-label={liked ? 'Unlike song' : 'Like song'}
        title={liked ? 'Remove from favorites' : 'Add to favorites'}
      >
        <Heart size={16} fill={liked ? 'currentColor' : 'none'} />
      </button>
      <div className="song-row-menu-wrap" ref={menuRef}>
        <button
          className="song-row-more"
          onClick={handleMore}
          aria-label="More options"
        >
          <MoreVertical size={16} />
        </button>
        {menuOpen && (
          <div className="song-row-context-menu glass animate-scale-in">
            <button className="context-menu-item" onClick={(e) => { e.stopPropagation(); toggleLikeSong(song.id); setMenuOpen(false); }}>
              <Heart size={15} fill={liked ? 'currentColor' : 'none'} style={{ color: liked ? 'var(--accent-pink)' : undefined }} />
              {liked ? 'Remove from Favorites' : 'Add to Favorites'}
            </button>
            <button className="context-menu-item" onClick={(e) => { e.stopPropagation(); setShowPlaylistPicker(v => !v); }}>
              <ListMusic size={15} /> Add to Playlist
              {showPlaylistPicker && (
                <div className="context-submenu glass">
                  {userPlaylists.length === 0 && <span className="context-menu-empty">No playlists yet</span>}
                  {userPlaylists.map(pl => (
                    <button key={pl.id} className="context-menu-item" onClick={(e) => { e.stopPropagation(); addSongToPlaylist(pl.id, song.id); setMenuOpen(false); setShowPlaylistPicker(false); }}>
                      <ListMusic size={13} /> {pl.name}
                    </button>
                  ))}
                </div>
              )}
            </button>
            <button className="context-menu-item" onClick={(e) => { e.stopPropagation(); toggleDownload(song.id); setMenuOpen(false); }}>
              <Download size={15} style={{ color: downloaded ? 'var(--accent-green)' : undefined }} />
              {downloaded ? 'Remove Download' : 'Download'}
            </button>
            <button className="context-menu-item" onClick={(e) => { e.stopPropagation(); setMenuOpen(false); }}>
              <Share2 size={15} /> Share
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

// ---- Modal ----
export function Modal({ isOpen, onClose, title, children }) {
  if (!isOpen) return null;
  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content glass animate-scale-in" onClick={e => e.stopPropagation()}>
        <div className="modal-header">
          <h3 className="modal-title">{title}</h3>
          <button className="modal-close" onClick={onClose} aria-label="Close"><X size={20} /></button>
        </div>
        <div className="modal-body">{children}</div>
      </div>
    </div>
  );
}

// ---- Toast ----
export function Toast({ message, type = 'info', onClose }) {
  useEffect(() => {
    const timer = setTimeout(onClose, 3000);
    return () => clearTimeout(timer);
  }, [onClose]);

  return (
    <div className={`toast toast-${type} animate-slide-in-up`}>
      <p>{message}</p>
      <button onClick={onClose} aria-label="Close toast"><X size={16} /></button>
    </div>
  );
}

// ---- Skeleton Loader ----
export function SkeletonCard({ count = 6 }) {
  return (
    <>
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} className="skeleton-card">
          <div className="skeleton skeleton-cover" />
          <div className="skeleton skeleton-text lg" />
          <div className="skeleton skeleton-text sm" />
        </div>
      ))}
    </>
  );
}
