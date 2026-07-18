// ========================================
// Menu — Library Context
// ========================================

import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { useAuth } from './AuthContext';

const LibraryContext = createContext(null);

export function LibraryProvider({ children }) {
  const { user } = useAuth();
  const userId = user ? user.id : 'guest';

  const [likedSongs, setLikedSongs] = useState([]);
  const [likedAlbums, setLikedAlbums] = useState([]);
  const [likedArtists, setLikedArtists] = useState([]);
  const [likedPlaylists, setLikedPlaylists] = useState([]);
  const [recentlyPlayed, setRecentlyPlayed] = useState([]);
  const [userPlaylists, setUserPlaylists] = useState([]);
  const [downloads, setDownloads] = useState([]);

  // Load user-scoped favorites and items from localStorage when userId changes
  useEffect(() => {
    try {
      setLikedSongs(JSON.parse(localStorage.getItem(`menu_${userId}_liked_songs`) || '[]'));
      setLikedAlbums(JSON.parse(localStorage.getItem(`menu_${userId}_liked_albums`) || '[]'));
      setLikedArtists(JSON.parse(localStorage.getItem(`menu_${userId}_liked_artists`) || '[]'));
      setLikedPlaylists(JSON.parse(localStorage.getItem(`menu_${userId}_liked_playlists`) || '[]'));
      setRecentlyPlayed(JSON.parse(localStorage.getItem(`menu_${userId}_recently_played`) || '[]'));
      setUserPlaylists(JSON.parse(localStorage.getItem(`menu_${userId}_user_playlists`) || '[]'));
      setDownloads(JSON.parse(localStorage.getItem(`menu_${userId}_downloads`) || '[]'));
    } catch (e) {
      console.error('Error loading library data:', e);
    }
  }, [userId]);

  // Helper helper to update state and localStorage atomically
  const saveAndSet = useCallback((key, stateSetter) => (valueOrFn) => {
    stateSetter(prev => {
      const next = typeof valueOrFn === 'function' ? valueOrFn(prev) : valueOrFn;
      localStorage.setItem(`menu_${userId}_${key}`, JSON.stringify(next));
      return next;
    });
  }, [userId]);

  const toggleLikeSong = useCallback((songId) => {
    saveAndSet('liked_songs', setLikedSongs)(prev =>
      prev.includes(songId) ? prev.filter(id => id !== songId) : [...prev, songId]
    );
  }, [saveAndSet]);

  const toggleLikeAlbum = useCallback((albumId) => {
    saveAndSet('liked_albums', setLikedAlbums)(prev =>
      prev.includes(albumId) ? prev.filter(id => id !== albumId) : [...prev, albumId]
    );
  }, [saveAndSet]);

  const toggleLikeArtist = useCallback((artistId) => {
    saveAndSet('liked_artists', setLikedArtists)(prev =>
      prev.includes(artistId) ? prev.filter(id => id !== artistId) : [...prev, artistId]
    );
  }, [saveAndSet]);

  const toggleLikePlaylist = useCallback((playlistId) => {
    saveAndSet('liked_playlists', setLikedPlaylists)(prev =>
      prev.includes(playlistId) ? prev.filter(id => id !== playlistId) : [...prev, playlistId]
    );
  }, [saveAndSet]);

  const addToRecentlyPlayed = useCallback((songId) => {
    saveAndSet('recently_played', setRecentlyPlayed)(prev => {
      const filtered = prev.filter(id => id !== songId);
      return [songId, ...filtered].slice(0, 50);
    });
  }, [saveAndSet]);

  const createPlaylist = useCallback((name, description = '') => {
    const newPlaylist = {
      id: 'upl-' + Date.now(),
      name,
      description,
      songIds: [],
      createdAt: new Date().toISOString(),
      gradient: `linear-gradient(135deg, hsl(${Math.random() * 360}, 70%, 50%), hsl(${Math.random() * 360}, 70%, 50%))`,
    };
    saveAndSet('user_playlists', setUserPlaylists)(prev => [...prev, newPlaylist]);
    return newPlaylist;
  }, [saveAndSet]);

  const deletePlaylist = useCallback((playlistId) => {
    saveAndSet('user_playlists', setUserPlaylists)(prev => prev.filter(p => p.id !== playlistId));
  }, [saveAndSet]);

  const updatePlaylist = useCallback((playlistId, updates) => {
    saveAndSet('user_playlists', setUserPlaylists)(prev =>
      prev.map(p => p.id === playlistId ? { ...p, ...updates } : p)
    );
  }, [saveAndSet]);

  const addSongToPlaylist = useCallback((playlistId, songId) => {
    saveAndSet('user_playlists', setUserPlaylists)(prev =>
      prev.map(p => {
        if (p.id === playlistId && !p.songIds.includes(songId)) {
          return { ...p, songIds: [...p.songIds, songId] };
        }
        return p;
      })
    );
  }, [saveAndSet]);

  const removeSongFromPlaylist = useCallback((playlistId, songId) => {
    saveAndSet('user_playlists', setUserPlaylists)(prev =>
      prev.map(p => {
        if (p.id === playlistId) {
          return { ...p, songIds: p.songIds.filter(id => id !== songId) };
        }
        return p;
      })
    );
  }, [saveAndSet]);

  const toggleDownload = useCallback((songId) => {
    saveAndSet('downloads', setDownloads)(prev =>
      prev.includes(songId) ? prev.filter(id => id !== songId) : [...prev, songId]
    );
  }, [saveAndSet]);

  const isSongLiked = useCallback((songId) => likedSongs.includes(songId), [likedSongs]);
  const isAlbumLiked = useCallback((albumId) => likedAlbums.includes(albumId), [likedAlbums]);
  const isArtistLiked = useCallback((artistId) => likedArtists.includes(artistId), [likedArtists]);
  const isPlaylistLiked = useCallback((playlistId) => likedPlaylists.includes(playlistId), [likedPlaylists]);
  const isDownloaded = useCallback((songId) => downloads.includes(songId), [downloads]);

  const value = {
    likedSongs, likedAlbums, likedArtists, likedPlaylists, recentlyPlayed, userPlaylists, downloads,
    toggleLikeSong, toggleLikeAlbum, toggleLikeArtist, toggleLikePlaylist,
    addToRecentlyPlayed,
    createPlaylist, deletePlaylist, updatePlaylist,
    addSongToPlaylist, removeSongFromPlaylist,
    toggleDownload,
    isSongLiked, isAlbumLiked, isArtistLiked, isPlaylistLiked, isDownloaded,
  };

  return <LibraryContext.Provider value={value}>{children}</LibraryContext.Provider>;
}

export function useLibrary() {
  const context = useContext(LibraryContext);
  if (!context) throw new Error('useLibrary must be used within LibraryProvider');
  return context;
}
