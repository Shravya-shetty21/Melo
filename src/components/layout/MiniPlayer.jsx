// ========================================
// Menu — MiniPlayer Component
// ========================================

import { Play, Pause, SkipBack, SkipForward, Volume2, VolumeX, Maximize2, Heart, ListMusic } from 'lucide-react';
import { usePlayer } from '../../contexts/PlayerContext';
import { useLibrary } from '../../contexts/LibraryContext';
import { formatDuration, getCoverUrl } from '../../utils/formatters';
import './MiniPlayer.css';

export default function MiniPlayer() {
  const {
    currentTrack, isPlaying, currentTime, duration, volume, isMuted,
    dispatch, seekTo
  } = usePlayer();
  const { isSongLiked, toggleLikeSong } = useLibrary();

  if (!currentTrack) return null;

  const progress = duration > 0 ? (currentTime / duration) * 100 : 0;

  return (
    <div className="mini-player">
      <div className="mini-player-progress-bar">
        <div className="mini-player-progress-fill" style={{ width: `${progress}%` }} />
        <input
          type="range"
          min="0"
          max={duration}
          value={currentTime}
          onChange={(e) => seekTo(Number(e.target.value))}
          className="mini-player-progress-input"
          aria-label="Seek"
        />
      </div>

      <div className="mini-player-content">
        <div className="mini-player-track" onClick={() => dispatch({ type: 'SET_FULLSCREEN', payload: true })}>
          <div className="mini-player-cover">
            <img src={getCoverUrl(currentTrack.id)} alt={currentTrack.title} loading="lazy" />
          </div>
          <div className="mini-player-info">
            <p className="mini-player-title truncate">{currentTrack.title}</p>
            <p className="mini-player-artist truncate">{currentTrack.artist}</p>
          </div>
          <button
            className={`mini-player-like ${isSongLiked(currentTrack.id) ? 'liked' : ''}`}
            onClick={(e) => { e.stopPropagation(); toggleLikeSong(currentTrack.id); }}
            aria-label="Like song"
          >
            <Heart size={18} fill={isSongLiked(currentTrack.id) ? 'currentColor' : 'none'} />
          </button>
        </div>

        <div className="mini-player-controls">
          <button onClick={() => dispatch({ type: 'PREV_TRACK' })} className="mini-ctrl-btn" aria-label="Previous">
            <SkipBack size={20} />
          </button>
          <button onClick={() => dispatch({ type: 'TOGGLE_PLAY' })} className="mini-ctrl-btn play-btn" aria-label={isPlaying ? 'Pause' : 'Play'}>
            {isPlaying ? <Pause size={22} /> : <Play size={22} />}
          </button>
          <button onClick={() => dispatch({ type: 'NEXT_TRACK' })} className="mini-ctrl-btn" aria-label="Next">
            <SkipForward size={20} />
          </button>
        </div>

        <div className="mini-player-extra hide-mobile">
          <span className="mini-player-time">{formatDuration(currentTime)} / {formatDuration(duration)}</span>

          <div className="mini-volume-control">
            <button onClick={() => dispatch({ type: 'TOGGLE_MUTE' })} className="mini-ctrl-btn" aria-label="Mute">
              {isMuted || volume === 0 ? <VolumeX size={18} /> : <Volume2 size={18} />}
            </button>
            <input
              type="range"
              min="0"
              max="1"
              step="0.01"
              value={isMuted ? 0 : volume}
              onChange={(e) => dispatch({ type: 'SET_VOLUME', payload: Number(e.target.value) })}
              className="mini-volume-slider"
              aria-label="Volume"
            />
          </div>

          <button onClick={() => dispatch({ type: 'TOGGLE_QUEUE' })} className="mini-ctrl-btn" aria-label="Queue">
            <ListMusic size={18} />
          </button>
          <button onClick={() => dispatch({ type: 'SET_FULLSCREEN', payload: true })} className="mini-ctrl-btn" aria-label="Full screen">
            <Maximize2 size={18} />
          </button>
        </div>
      </div>
    </div>
  );
}
