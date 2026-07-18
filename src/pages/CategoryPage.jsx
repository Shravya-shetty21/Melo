// ========================================
// Menu — Category Page
// ========================================

import { useParams } from 'react-router-dom';
import { getSongsByCategory } from '../data/songs';
import { getCategoryById } from '../data/categories';
import { SongRow } from '../components/ui/UI';
import './Pages.css';

export default function CategoryPage() {
  const { id } = useParams();
  const category = getCategoryById(id);
  const categorySongs = getSongsByCategory(id);

  if (!category) return <div className="page page-enter"><h1 className="page-title">Category not found</h1></div>;

  return (
    <div className="page page-enter">
      <div className="category-hero" style={{ background: category.gradient }}>
        <span className="category-hero-icon">{category.icon}</span>
        <h1 className="category-hero-title">{category.name}</h1>
        <p className="category-hero-count">{categorySongs.length} songs</p>
      </div>

      <div className="song-list">
        {categorySongs.map((song, i) => (
          <SongRow key={song.id} song={song} index={i} songs={categorySongs} showIndex />
        ))}
      </div>

      {categorySongs.length === 0 && (
        <div className="empty-state">
          <p>No songs found in this category</p>
        </div>
      )}
    </div>
  );
}
