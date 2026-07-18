// ========================================
// Menu — Artist List + Detail Pages
// ========================================

import { useState } from 'react';
import { useParams } from 'react-router-dom';
import { Play, Heart, Share2, Shuffle, ChevronDown, ChevronUp } from 'lucide-react';
import { artists, getArtistById, getRelatedArtists } from '../data/artists';
import { getSongsByArtist } from '../data/songs';
import { getAlbumsByArtist } from '../data/albums';
import { usePlayer } from '../contexts/PlayerContext';
import { useLibrary } from '../contexts/LibraryContext';
import { SongRow, ArtistCard, AlbumCard, HorizontalScroll } from '../components/ui/UI';
import { formatNumber, getArtistImageUrl } from '../utils/formatters';
import './Pages.css';

export function ArtistList() {
  return (
    <div className="page page-enter">
      <h1 className="page-title">Artists</h1>
      <p className="page-subtitle">Discover amazing artists from around the world</p>
      <div className="results-grid artists-grid">
        {artists.map(artist => (
          <ArtistCard key={artist.id} artist={artist} />
        ))}
      </div>
    </div>
  );
}

export function ArtistDetail() {
  const { id } = useParams();
  const artist = getArtistById(id);
  const { playTrack } = usePlayer();
  const { isArtistLiked, toggleLikeArtist } = useLibrary();
  const [showAllSongs, setShowAllSongs] = useState(false);

  if (!artist) return <div className="page"><h1 className="page-title">Artist not found</h1></div>;

  // Get ALL songs for this artist — used as the queue for navigation (prev/next)
  const artistSongs = getSongsByArtist(id);
  const artistAlbums = getAlbumsByArtist(id);
  const relatedArtists = getRelatedArtists(id);

  // Display limit: show 10 by default, expand on click
  const INITIAL_LIMIT = 10;
  const displayedSongs = showAllSongs ? artistSongs : artistSongs.slice(0, INITIAL_LIMIT);
  const hasMore = artistSongs.length > INITIAL_LIMIT;

  // Play All: starts from first song, full artist playlist as queue
  const handlePlayAll = () => {
    if (artistSongs.length === 0) return;
    playTrack(artistSongs[0], artistSongs);
  };

  // Shuffle: picks a random starting song from the full artist playlist
  const handleShuffle = () => {
    if (artistSongs.length === 0) return;
    const shuffled = [...artistSongs].sort(() => Math.random() - 0.5);
    playTrack(shuffled[0], shuffled);
  };

  return (
    <div className="page page-enter">
      {/* Artist Hero Banner */}
      <div className="artist-hero" style={{ backgroundImage: `url(${getArtistImageUrl(id, 800)})` }}>
        <div className="artist-hero-overlay" />
        <div className="artist-hero-content">
          <p className="artist-hero-verified">✓ Verified Artist</p>
          <h1 className="artist-hero-name">{artist.name}</h1>
          <p className="artist-hero-listeners">{formatNumber(artist.monthlyListeners)} monthly listeners</p>
          <div className="artist-hero-actions">
            <button
              className="hero-play-btn"
              onClick={handlePlayAll}
              disabled={artistSongs.length === 0}
              title={artistSongs.length === 0 ? 'No songs available' : `Play all ${artistSongs.length} songs`}
            >
              <Play size={20} fill="white" /> Play
            </button>
            <button
              className="hero-shuffle-btn"
              onClick={handleShuffle}
              disabled={artistSongs.length === 0}
            >
              <Shuffle size={18} /> Shuffle
            </button>
            <button
              className={`hero-like-btn ${isArtistLiked(id) ? 'liked' : ''}`}
              onClick={() => toggleLikeArtist(id)}
              title={isArtistLiked(id) ? 'Remove from favorites' : 'Follow artist'}
            >
              <Heart size={20} fill={isArtistLiked(id) ? 'currentColor' : 'none'} />
            </button>
            <button className="hero-share-btn" title="Share artist">
              <Share2 size={18} />
            </button>
          </div>
        </div>
      </div>

      {/* Bio */}
      {artist.bio && (
        <section className="content-section">
          <h2 className="section-title">About</h2>
          <p className="artist-bio">{artist.bio}</p>
        </section>
      )}

      {/* Popular Songs */}
      <section className="content-section">
        <h2 className="section-title">
          Popular Songs
          {artistSongs.length > 0 && (
            <span className="artist-song-count"> — {artistSongs.length} songs</span>
          )}
        </h2>

        {artistSongs.length === 0 ? (
          <div className="empty-state">
            <p>No songs available for this artist</p>
            <p className="empty-sub">Check back later for new releases</p>
          </div>
        ) : (
          <>
            {/* Column headers */}
            <div className="song-list-header">
              <span className="slh-index">#</span>
              <span className="slh-title">Title</span>
              <span className="slh-plays hide-mobile">Plays</span>
              <span className="slh-duration">Time</span>
            </div>
            <div className="song-list">
              {displayedSongs.map((song, i) => (
                // Pass full artistSongs as the queue so prev/next navigates within the artist
                <SongRow
                  key={song.id}
                  song={song}
                  index={i}
                  songs={artistSongs}
                  showIndex
                />
              ))}
            </div>

            {/* Show more / Show less button */}
            {hasMore && (
              <button
                className="artist-show-more-btn"
                onClick={() => setShowAllSongs(v => !v)}
              >
                {showAllSongs ? (
                  <><ChevronUp size={16} /> Show Less</>
                ) : (
                  <><ChevronDown size={16} /> Show All {artistSongs.length} Songs</>
                )}
              </button>
            )}
          </>
        )}
      </section>

      {/* Albums */}
      {artistAlbums.length > 0 && (
        <HorizontalScroll title="Albums">
          {artistAlbums.map(album => (
            <AlbumCard key={album.id} album={album} />
          ))}
        </HorizontalScroll>
      )}

      {/* Related Artists */}
      {relatedArtists.length > 0 && (
        <HorizontalScroll title="Related Artists">
          {relatedArtists.map(a => (
            <ArtistCard key={a.id} artist={a} />
          ))}
        </HorizontalScroll>
      )}
    </div>
  );
}
