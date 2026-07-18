// ========================================
// Menu — Categories Data
// ========================================

export const categories = [
  // ---- Language Categories ----
  { id: 'kannada', name: 'Kannada Songs', icon: '🎵', gradient: 'linear-gradient(135deg, #6c3ce1, #8b5cf6)', type: 'language' },
  { id: 'hindi', name: 'Hindi Songs', icon: '🎶', gradient: 'linear-gradient(135deg, #ec4899, #8b5cf6)', type: 'language' },
  { id: 'english', name: 'English Songs', icon: '🎸', gradient: 'linear-gradient(135deg, #3b82f6, #06b6d4)', type: 'language' },
  { id: 'tamil', name: 'Tamil Songs', icon: '🎤', gradient: 'linear-gradient(135deg, #f97316, #ec4899)', type: 'language' },
  { id: 'telugu', name: 'Telugu Songs', icon: '🎹', gradient: 'linear-gradient(135deg, #10b981, #06b6d4)', type: 'language' },
  { id: 'malayalam', name: 'Malayalam Songs', icon: '🎻', gradient: 'linear-gradient(135deg, #eab308, #f97316)', type: 'language' },

  // ---- Trending ----
  { id: 'trending', name: 'Trending Songs', icon: '🔥', gradient: 'linear-gradient(135deg, #ef4444, #f97316)', type: 'trending' },
  { id: 'viral', name: 'Viral Songs', icon: '⚡', gradient: 'linear-gradient(135deg, #8b5cf6, #ec4899)', type: 'trending' },
  { id: 'new-releases', name: 'New Releases', icon: '✨', gradient: 'linear-gradient(135deg, #06b6d4, #3b82f6)', type: 'trending' },

  // ---- Mood Categories ----
  { id: 'romantic', name: 'Romantic', icon: '❤️', gradient: 'linear-gradient(135deg, #ec4899, #ef4444)', type: 'mood' },
  { id: 'sad', name: 'Sad', icon: '💔', gradient: 'linear-gradient(135deg, #6366f1, #8b5cf6)', type: 'mood' },
  { id: 'party', name: 'Party', icon: '🎉', gradient: 'linear-gradient(135deg, #f97316, #eab308)', type: 'mood' },
  { id: 'workout', name: 'Workout', icon: '💪', gradient: 'linear-gradient(135deg, #ef4444, #f97316)', type: 'mood' },
  { id: 'devotional', name: 'Devotional', icon: '🙏', gradient: 'linear-gradient(135deg, #f59e0b, #d97706)', type: 'mood' },
  { id: 'instrumental', name: 'Instrumental', icon: '🎼', gradient: 'linear-gradient(135deg, #14b8a6, #06b6d4)', type: 'mood' },
  { id: 'lofi', name: 'Lo-Fi', icon: '🌙', gradient: 'linear-gradient(135deg, #6366f1, #3b82f6)', type: 'mood' },

  // ---- Genre Categories ----
  { id: 'classical', name: 'Classical', icon: '🎻', gradient: 'linear-gradient(135deg, #a855f7, #6366f1)', type: 'genre' },
  { id: 'hiphop', name: 'Hip Hop', icon: '🎤', gradient: 'linear-gradient(135deg, #1f2937, #4b5563)', type: 'genre' },
  { id: 'pop', name: 'Pop', icon: '🌟', gradient: 'linear-gradient(135deg, #ec4899, #f472b6)', type: 'genre' },
  { id: 'rock', name: 'Rock', icon: '🎸', gradient: 'linear-gradient(135deg, #dc2626, #991b1b)', type: 'genre' },
  { id: 'jazz', name: 'Jazz', icon: '🎷', gradient: 'linear-gradient(135deg, #d97706, #b45309)', type: 'genre' },
];

export function getCategoryById(id) {
  return categories.find(c => c.id === id);
}

export function getCategoriesByType(type) {
  return categories.filter(c => c.type === type);
}
