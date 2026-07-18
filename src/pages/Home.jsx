// ========================================
// Menu — Home Page
// ========================================

import { useMemo } from 'react';
import { Play, TrendingUp } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { usePlayer } from '../contexts/PlayerContext';
import { useLibrary } from '../contexts/LibraryContext';
import { songs, getTrendingSongs, getNewReleases, getTopCharts, getSongById } from '../data/songs';
import { artists } from '../data/artists';
import { albums } from '../data/albums';
import { defaultPlaylists } from '../data/playlists';
import { SongCard, ArtistCard, AlbumCard, PlaylistCard, HorizontalScroll } from '../components/ui/UI';
import { getTimeOfDay, shuffleArray, getCoverUrl } from '../utils/formatters';
import './Pages.css';

export default function Home() {
  const { user } = useAuth();
  const { playTrack } = usePlayer();
  const { recentlyPlayed } = useLibrary();

  const trending = useMemo(() => getTrendingSongs().slice(0, 12), []);
  const newReleases = useMemo(() => getNewReleases().slice(0, 12), []);
  const topCharts = useMemo(() => getTopCharts().slice(0, 12), []);
  const recommended = useMemo(() => shuffleArray(songs).slice(0, 12), []);
  const recentSongs = useMemo(() => recentlyPlayed.map(id => getSongById(id)).filter(Boolean).slice(0, 12), [recentlyPlayed]);
  const featuredPlaylists = useMemo(() => defaultPlaylists.slice(0, 8), []);
  const popularAlbums = useMemo(() => shuffleArray(albums).slice(0, 12), []);
  const popularArtists = useMemo(() => shuffleArray(artists).slice(0, 12), []);

  const heroSong = trending[0];

  return (
    <div className="page page-enter">
      {/* ---- Hero Banner ---- */}
      <section className="hero-banner" style={{ backgroundImage: `url(${getCoverUrl(heroSong?.id, 1200)})` }}>
        <div className="hero-overlay" />
        <div className="hero-content">
          <div className="hero-badge">
            <TrendingUp size={14} />
            <span>Trending #1</span>
          </div>
          <h1 className="hero-title">{heroSong?.title}</h1>
          <p className="hero-artist">{heroSong?.artist}</p>
          <p className="hero-album">{heroSong?.album} · {heroSong?.year}</p>
          <button className="hero-play-btn" onClick={() => playTrack(heroSong, trending)}>
            <Play size={22} fill="white" />
            Play Now
          </button>
        </div>
      </section>

      {/* ---- Greeting ---- */}
      <div className="home-greeting">
        <h2>{getTimeOfDay()}, {user?.username || 'Music Lover'} 🎵</h2>
      </div>

      {/* ---- Recently Played ---- */}
      {recentSongs.length > 0 && (
        <HorizontalScroll title="Recently Played" viewAllLink="/library">
          {recentSongs.map(song => (
            <SongCard key={song.id} song={song} songs={recentSongs} />
          ))}
        </HorizontalScroll>
      )}

      {/* ---- Trending ---- */}
      <HorizontalScroll title="Trending Songs" viewAllLink="/trending">
        {trending.map(song => (
          <SongCard key={song.id} song={song} songs={trending} />
        ))}
      </HorizontalScroll>

      {/* ---- Popular Albums ---- */}
      <HorizontalScroll title="Popular Albums" viewAllLink="/albums">
        {popularAlbums.map(album => (
          <AlbumCard key={album.id} album={album} />
        ))}
      </HorizontalScroll>

      {/* ---- New Releases ---- */}
      <HorizontalScroll title="New Releases" viewAllLink="/browse">
        {newReleases.map(song => (
          <SongCard key={song.id} song={song} songs={newReleases} />
        ))}
      </HorizontalScroll>

      {/* ---- Top Charts ---- */}
      <HorizontalScroll title="Top Charts" viewAllLink="/trending">
        {topCharts.map(song => (
          <SongCard key={song.id} song={song} songs={topCharts} compact />
        ))}
      </HorizontalScroll>

      {/* ---- Recommended ---- */}
      <HorizontalScroll title="Recommended for You">
        {recommended.map(song => (
          <SongCard key={song.id} song={song} songs={recommended} />
        ))}
      </HorizontalScroll>

      {/* ---- Featured Playlists ---- */}
      <HorizontalScroll title="Featured Playlists" viewAllLink="/playlists">
        {featuredPlaylists.map(pl => (
          <PlaylistCard key={pl.id} playlist={pl} />
        ))}
      </HorizontalScroll>

      {/* ---- Popular Artists ---- */}
      <HorizontalScroll title="Popular Artists" viewAllLink="/artists">
        {popularArtists.map(artist => (
          <ArtistCard key={artist.id} artist={artist} />
        ))}
      </HorizontalScroll>
    </div>
  );
}
