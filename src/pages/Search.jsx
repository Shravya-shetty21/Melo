// ========================================
// Menu — Search Page
// ========================================

import { useState, useMemo } from 'react';
import { Search as SearchIcon, TrendingUp, Clock, X } from 'lucide-react';
import { useDebounce, useLocalStorage } from '../hooks';
import { searchAll, getSuggestions } from '../utils/search';
import { songs } from '../data/songs';
import { artists } from '../data/artists';
import { albums } from '../data/albums';
import { defaultPlaylists } from '../data/playlists';
import { categories } from '../data/categories';
import { SongRow, ArtistCard, AlbumCard, CategoryCard } from '../components/ui/UI';
import { useNavigate } from 'react-router-dom';
import './Pages.css';

export default function Search() {
  const navigate = useNavigate();
  const [query, setQuery] = useState('');
  const [recentSearches, setRecentSearches] = useLocalStorage('menu_recent_searches', []);
  const [activeTab, setActiveTab] = useState('all');
  const debouncedQuery = useDebounce(query, 250);

  const results = useMemo(() => {
    if (!debouncedQuery) return null;
    return searchAll(debouncedQuery, { songs, artists, albums, playlists: defaultPlaylists });
  }, [debouncedQuery]);

  const suggestions = useMemo(() => {
    if (!query || query.length < 2) return [];
    return getSuggestions(query, { songs, artists });
  }, [query]);

  const handleSearch = (term) => {
    setQuery(term);
    if (term && !recentSearches.includes(term)) {
      setRecentSearches(prev => [term, ...prev].slice(0, 10));
    }
  };

  const clearRecent = () => setRecentSearches([]);
  const removeRecent = (term) => setRecentSearches(prev => prev.filter(t => t !== term));

  const trendingSearches = ['Arijit Singh', 'Blinding Lights', 'Kaavaalaa', 'Kesariya', 'Shape of You', 'Naatu Naatu'];
  const hasResults = results && (results.songs.length > 0 || results.artists.length > 0 || results.albums.length > 0);

  const tabs = ['all', 'songs', 'artists', 'albums', 'playlists'];

  return (
    <div className="page page-enter">
      <div className="search-header">
        <h1 className="page-title">Search</h1>
        <div className="search-input-wrapper">
          <SearchIcon size={20} className="search-input-icon" />
          <input
            type="text"
            placeholder="Search songs, artists, albums..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="search-input"
            autoFocus
          />
          {query && (
            <button className="search-clear" onClick={() => setQuery('')}>
              <X size={18} />
            </button>
          )}
        </div>

        {/* Suggestions dropdown */}
        {suggestions.length > 0 && query && !results && (
          <div className="search-suggestions glass">
            {suggestions.map((s, i) => (
              <button key={i} className="search-suggestion" onClick={() => handleSearch(s)}>
                <SearchIcon size={14} />
                <span>{s}</span>
              </button>
            ))}
          </div>
        )}
      </div>

      {/* ---- No Search: Show Recent + Trending + Browse ---- */}
      {!debouncedQuery && (
        <>
          {recentSearches.length > 0 && (
            <section className="search-section">
              <div className="search-section-header">
                <h3><Clock size={18} /> Recent Searches</h3>
                <button className="text-btn" onClick={clearRecent}>Clear All</button>
              </div>
              <div className="search-tags">
                {recentSearches.map((term, i) => (
                  <div key={i} className="search-tag">
                    <span onClick={() => handleSearch(term)}>{term}</span>
                    <button onClick={() => removeRecent(term)}><X size={12} /></button>
                  </div>
                ))}
              </div>
            </section>
          )}

          <section className="search-section">
            <h3><TrendingUp size={18} /> Trending Searches</h3>
            <div className="search-tags">
              {trendingSearches.map((term, i) => (
                <button key={i} className="search-tag" onClick={() => handleSearch(term)}>
                  <span>{term}</span>
                </button>
              ))}
            </div>
          </section>

          <section className="search-section">
            <h3>Browse Categories</h3>
            <div className="category-grid">
              {categories.map(cat => (
                <CategoryCard key={cat.id} category={cat} onClick={() => navigate(`/category/${cat.id}`)} />
              ))}
            </div>
          </section>
        </>
      )}

      {/* ---- Search Results ---- */}
      {results && (
        <>
          <div className="search-tabs">
            {tabs.map(tab => (
              <button
                key={tab}
                className={`search-tab ${activeTab === tab ? 'active' : ''}`}
                onClick={() => setActiveTab(tab)}
              >
                {tab.charAt(0).toUpperCase() + tab.slice(1)}
              </button>
            ))}
          </div>

          {!hasResults && (
            <div className="search-empty">
              <p>No results found for "{debouncedQuery}"</p>
              <p className="search-empty-sub">Try different keywords or browse categories</p>
            </div>
          )}

          {(activeTab === 'all' || activeTab === 'songs') && results.songs.length > 0 && (
            <section className="search-section">
              <h3>Songs</h3>
              <div className="song-list">
                {results.songs.slice(0, activeTab === 'songs' ? 50 : 5).map((song, i) => (
                  <SongRow key={song.id} song={song} index={i} songs={results.songs} showIndex />
                ))}
              </div>
            </section>
          )}

          {(activeTab === 'all' || activeTab === 'artists') && results.artists.length > 0 && (
            <section className="search-section">
              <h3>Artists</h3>
              <div className="results-grid artists-grid">
                {results.artists.map(artist => (
                  <ArtistCard key={artist.id} artist={artist} />
                ))}
              </div>
            </section>
          )}

          {(activeTab === 'all' || activeTab === 'albums') && results.albums.length > 0 && (
            <section className="search-section">
              <h3>Albums</h3>
              <div className="results-grid">
                {results.albums.map(album => (
                  <AlbumCard key={album.id} album={album} />
                ))}
              </div>
            </section>
          )}
        </>
      )}
    </div>
  );
}
