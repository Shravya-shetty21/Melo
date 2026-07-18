// ========================================
// Menu — Search Utility (Client-side fuzzy)
// ========================================

export function fuzzyMatch(query, text) {
  if (!query || !text) return false;
  const q = query.toLowerCase().trim();
  const t = text.toLowerCase();
  if (t.includes(q)) return true;
  let qi = 0;
  for (let ti = 0; ti < t.length && qi < q.length; ti++) {
    if (t[ti] === q[qi]) qi++;
  }
  return qi === q.length;
}

export function searchAll(query, { songs = [], artists = [], albums = [], playlists = [] }) {
  if (!query || query.trim().length === 0) return { songs: [], artists: [], albums: [], playlists: [] };
  const q = query.toLowerCase().trim();

  const matchedSongs = songs.filter(s =>
    fuzzyMatch(q, s.title) || fuzzyMatch(q, s.artist) || fuzzyMatch(q, s.album)
  ).slice(0, 20);

  const matchedArtists = artists.filter(a =>
    fuzzyMatch(q, a.name) || fuzzyMatch(q, a.genre)
  ).slice(0, 10);

  const matchedAlbums = albums.filter(a =>
    fuzzyMatch(q, a.title) || fuzzyMatch(q, a.artist)
  ).slice(0, 10);

  const matchedPlaylists = playlists.filter(p =>
    fuzzyMatch(q, p.name) || fuzzyMatch(q, p.description)
  ).slice(0, 10);

  return {
    songs: matchedSongs,
    artists: matchedArtists,
    albums: matchedAlbums,
    playlists: matchedPlaylists,
  };
}

export function getSuggestions(query, { songs = [], artists = [] }) {
  if (!query || query.trim().length === 0) return [];
  const q = query.toLowerCase().trim();
  const suggestions = new Set();

  songs.forEach(s => {
    if (s.title.toLowerCase().includes(q)) suggestions.add(s.title);
    if (s.artist.toLowerCase().includes(q)) suggestions.add(s.artist);
  });

  artists.forEach(a => {
    if (a.name.toLowerCase().includes(q)) suggestions.add(a.name);
  });

  return [...suggestions].slice(0, 8);
}
