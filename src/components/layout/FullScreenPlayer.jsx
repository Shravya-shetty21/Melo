// ========================================
// Menu — FullScreen Player
// ========================================

import { Play, Pause, SkipBack, SkipForward, Shuffle, Repeat, Repeat1, Volume2, VolumeX, ChevronDown, Heart, Share2, ListMusic, Mic2, Video } from 'lucide-react';
import { usePlayer } from '../../contexts/PlayerContext';
import { useLibrary } from '../../contexts/LibraryContext';
import { formatDuration, getCoverUrl } from '../../utils/formatters';
import { getLyrics } from '../../data/songs';
import { useEffect, useRef } from 'react';
import './FullScreenPlayer.css';

export default function FullScreenPlayer() {
  const {
    currentTrack, isPlaying, currentTime, duration, volume, isMuted,
    shuffle, repeat, playbackSpeed, showLyrics, showVideo, showQueue, queue, queueIndex,
    dispatch, seekTo,
  } = usePlayer();
  const { isSongLiked, toggleLikeSong } = useLibrary();
  const lyricsRef = useRef(null);

  const progress = duration > 0 ? (currentTime / duration) * 100 : 0;
  const lyrics = currentTrack ? getLyrics(currentTrack.id) : [];

  // Auto-scroll lyrics
  useEffect(() => {
    if (!showLyrics || !lyricsRef.current) return;
    const activeLine = lyricsRef.current.querySelector('.lyric-line.active');
    if (activeLine) {
      activeLine.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }, [currentTime, showLyrics]);

  if (!currentTrack) return null;

  const speeds = [0.5, 0.75, 1, 1.25, 1.5, 2];
  const nextSpeed = () => {
    const idx = speeds.indexOf(playbackSpeed);
    const next = speeds[(idx + 1) % speeds.length];
    dispatch({ type: 'SET_PLAYBACK_SPEED', payload: next });
  };

  return (
    <div className="fullscreen-player">
      <div className="fp-bg" style={{ backgroundImage: `url(${getCoverUrl(currentTrack.id, 600)})` }} />

      <div className="fp-header">
        <button onClick={() => dispatch({ type: 'SET_FULLSCREEN', payload: false })} className="fp-close" aria-label="Close">
          <ChevronDown size={28} />
        </button>
        <div className="fp-header-title">
          <p className="fp-playing-from">Playing from</p>
          <p className="fp-album-name">{currentTrack.album || 'Unknown Album'}</p>
        </div>
        <button onClick={() => dispatch({ type: 'TOGGLE_QUEUE' })} className="fp-queue-btn" aria-label="Queue">
          <ListMusic size={22} />
        </button>
      </div>

      <div className="fp-body">
        {showQueue ? (
          <div className="fp-queue-panel">
            <h3 className="fp-queue-title">Queue</h3>
            <div className="fp-queue-list">
              {queue.map((track, i) => (
                <div
                  key={track.id + i}
                  className={`fp-queue-item ${i === queueIndex ? 'current' : ''}`}
                  onClick={() => dispatch({ type: 'SET_QUEUE_INDEX', payload: i })}
                >
                  <img src={getCoverUrl(track.id, 80)} alt="" className="fp-queue-img" />
                  <div className="fp-queue-info">
                    <p className="fp-queue-track truncate">{track.title}</p>
                    <p className="fp-queue-artist truncate">{track.artist}</p>
                  </div>
                  <span className="fp-queue-dur">{formatDuration(track.duration)}</span>
                </div>
              ))}
            </div>
          </div>
        ) : showLyrics ? (
          <div className="fp-lyrics-panel" ref={lyricsRef}>
            <h3 className="fp-lyrics-title">Lyrics</h3>
            <div className="fp-lyrics-content">
              {lyrics.map((line, i) => (
                <p
                  key={i}
                  className={`lyric-line ${currentTime >= line.time && (i === lyrics.length - 1 || currentTime < lyrics[i + 1]?.time) ? 'active' : currentTime >= line.time ? 'past' : ''}`}
                >
                  {line.text}
                </p>
              ))}
            </div>
          </div>
        ) : (
          <div className="fp-artwork-section">
            <div className="fp-artwork">
              <img src={getCoverUrl(currentTrack.id, 500)} alt={currentTrack.title} />
            </div>
          </div>
        )}
      </div>

      <div className="fp-footer">
        <div className="fp-track-info">
          <div className="fp-track-details">
            <h2 className="fp-track-title truncate">{currentTrack.title}</h2>
            <p className="fp-track-artist truncate">{currentTrack.artist}</p>
          </div>
          <div className="fp-actions">
            <button
              className={`fp-action-btn ${isSongLiked(currentTrack.id) ? 'liked' : ''}`}
              onClick={() => toggleLikeSong(currentTrack.id)}
              aria-label="Like"
            >
              <Heart size={22} fill={isSongLiked(currentTrack.id) ? 'currentColor' : 'none'} />
            </button>
            <button className="fp-action-btn" aria-label="Share">
              <Share2 size={20} />
            </button>
          </div>
        </div>

        <div className="fp-progress">
          <span className="fp-time">{formatDuration(currentTime)}</span>
          <div className="fp-progress-bar">
            <div className="fp-progress-fill" style={{ width: `${progress}%` }} />
            <input
              type="range"
              min="0"
              max={duration}
              value={currentTime}
              onChange={(e) => seekTo(Number(e.target.value))}
              className="fp-progress-input"
              aria-label="Seek"
            />
          </div>
          <span className="fp-time">{formatDuration(duration)}</span>
        </div>

        <div className="fp-controls">
          <button
            onClick={() => dispatch({ type: 'TOGGLE_SHUFFLE' })}
            className={`fp-ctrl-btn ${shuffle ? 'active' : ''}`}
            aria-label="Shuffle"
          >
            <Shuffle size={20} />
          </button>
          <button onClick={() => dispatch({ type: 'PREV_TRACK' })} className="fp-ctrl-btn" aria-label="Previous">
            <SkipBack size={24} fill="currentColor" />
          </button>
          <button onClick={() => dispatch({ type: 'TOGGLE_PLAY' })} className="fp-ctrl-btn fp-play-btn" aria-label={isPlaying ? 'Pause' : 'Play'}>
            {isPlaying ? <Pause size={30} fill="currentColor" /> : <Play size={30} fill="currentColor" />}
          </button>
          <button onClick={() => dispatch({ type: 'NEXT_TRACK' })} className="fp-ctrl-btn" aria-label="Next">
            <SkipForward size={24} fill="currentColor" />
          </button>
          <button
            onClick={() => dispatch({ type: 'CYCLE_REPEAT' })}
            className={`fp-ctrl-btn ${repeat !== 'off' ? 'active' : ''}`}
            aria-label="Repeat"
          >
            {repeat === 'one' ? <Repeat1 size={20} /> : <Repeat size={20} />}
          </button>
        </div>

        <div className="fp-bottom-actions">
          <button onClick={nextSpeed} className="fp-speed-btn">{playbackSpeed}x</button>
          <button onClick={() => dispatch({ type: 'TOGGLE_LYRICS' })} className={`fp-action-btn small ${showLyrics ? 'active' : ''}`} title="Lyrics">
            <Mic2 size={18} />
          </button>
          <button onClick={() => dispatch({ type: 'TOGGLE_VIDEO' })} className={`fp-action-btn small ${showVideo ? 'active' : ''}`} title="Watch Video">
            <Video size={18} />
          </button>
          <div className="fp-volume">
            <button onClick={() => dispatch({ type: 'TOGGLE_MUTE' })} className="fp-action-btn small">
              {isMuted ? <VolumeX size={18} /> : <Volume2 size={18} />}
            </button>
            <input
              type="range" min="0" max="1" step="0.01"
              value={isMuted ? 0 : volume}
              onChange={(e) => dispatch({ type: 'SET_VOLUME', payload: Number(e.target.value) })}
              className="fp-volume-slider"
              aria-label="Volume"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
