// ========================================
// Menu — Trending Page
// ========================================

import { useState, useMemo } from 'react';
import { TrendingUp, Music2, Zap, Play, Shuffle } from 'lucide-react';
import { getTopCharts, getTrendingSongs, getNewReleases } from '../data/songs';
import { SongRow } from '../components/ui/UI';
import { usePlayer } from '../contexts/PlayerContext';
import { formatNumber } from '../utils/formatters';
import './Pages.css';

const TABS = [
  { id: 'trending', label: 'Trending', icon: TrendingUp, gradient: 'linear-gradient(135deg, #ef4444, #f97316)', description: 'What\'s hot right now' },
  { id: 'top', label: 'Top Charts', icon: Zap, gradient: 'linear-gradient(135deg, #8b5cf6, #6c3ce1)', description: 'All-time chart toppers' },
  { id: 'new', label: 'New Releases', icon: Music2, gradient: 'linear-gradient(135deg, #06b6d4, #3b82f6)', description: 'Freshly dropped tracks' },
];

export default function Trending() {
  const [activeTab, setActiveTab] = useState('trending');
  const { playTrack } = usePlayer();

  const trendingSongs = useMemo(() => getTrendingSongs(), []);
  const topCharts = useMemo(() => getTopCharts(), []);
  const newReleases = useMemo(() => getNewReleases(), []);

  const songsMap = { trending: trendingSongs, top: topCharts, new: newReleases };
  const currentSongs = songsMap[activeTab] || [];

  const currentTab = TABS.find(t => t.id === activeTab);

  const totalPlays = useMemo(() =>
    currentSongs.reduce((sum, s) => sum + (s.plays || 0), 0), [currentSongs]
  );

  const handlePlayAll = () => {
    if (currentSongs.length > 0) playTrack(currentSongs[0], currentSongs);
  };

  const handleShuffle = () => {
    const shuffled = [...currentSongs].sort(() => Math.random() - 0.5);
    if (shuffled.length > 0) playTrack(shuffled[0], shuffled);
  };

  return (
    <div className="page page-enter">
      {/* Header */}
      <div className="trending-page-header">
        <div className="trending-icon-banner" style={{ background: currentTab?.gradient }}>
          <currentTab.icon size={40} color="white" />
        </div>
        <div className="trending-page-meta">
          <p className="trending-page-label">Charts</p>
          <h1 className="page-title" style={{ marginBottom: 'var(--space-1)' }}>{currentTab?.label}</h1>
          <p className="page-subtitle" style={{ marginBottom: 'var(--space-3)' }}>{currentTab?.description}</p>
          <div className="trending-stats">
            <span className="trending-stat">{currentSongs.length} tracks</span>
            <span className="trending-stat-dot">·</span>
            <span className="trending-stat">{formatNumber(totalPlays)} total plays</span>
          </div>
          <div className="trending-play-actions">
            <button className="hero-play-btn" onClick={handlePlayAll}>
              <Play size={18} fill="white" /> Play All
            </button>
            <button className="hero-shuffle-btn" onClick={handleShuffle}>
              <Shuffle size={16} /> Shuffle
            </button>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="search-tabs" style={{ marginBottom: 'var(--space-6)' }}>
        {TABS.map(tab => (
          <button
            key={tab.id}
            className={`search-tab ${activeTab === tab.id ? 'active' : ''}`}
            onClick={() => setActiveTab(tab.id)}
          >
            <tab.icon size={15} />
            {tab.label}
          </button>
        ))}
      </div>

      {/* Song list */}
      <div className="song-list-header">
        <span className="slh-index">#</span>
        <span className="slh-title">Title</span>
        <span className="slh-plays hide-mobile">Plays</span>
        <span className="slh-duration">Time</span>
      </div>
      <div className="song-list">
        {currentSongs.map((song, i) => (
          <SongRow key={song.id} song={song} index={i} songs={currentSongs} showIndex />
        ))}
      </div>
    </div>
  );
}
