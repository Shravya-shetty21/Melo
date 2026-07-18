// ========================================
// Menu — Browse Page
// ========================================

import { useNavigate } from 'react-router-dom';
import { getCategoriesByType } from '../data/categories';
import { CategoryCard } from '../components/ui/UI';
import './Pages.css';

export default function Browse() {
  const navigate = useNavigate();

  const languageCategories = getCategoriesByType('language');
  const trendingCategories = getCategoriesByType('trending');
  const moodCategories = getCategoriesByType('mood');
  const genreCategories = getCategoriesByType('genre');

  return (
    <div className="page page-enter">
      <h1 className="page-title">Browse</h1>
      <p className="page-subtitle">Explore music by language, mood, and genre</p>

      <section className="browse-section">
        <h2 className="section-title">Languages</h2>
        <div className="category-grid">
          {languageCategories.map(cat => (
            <CategoryCard key={cat.id} category={cat} onClick={() => navigate(`/category/${cat.id}`)} />
          ))}
        </div>
      </section>

      <section className="browse-section">
        <h2 className="section-title">Trending</h2>
        <div className="category-grid">
          {trendingCategories.map(cat => (
            <CategoryCard key={cat.id} category={cat} onClick={() => navigate(`/category/${cat.id}`)} />
          ))}
        </div>
      </section>

      <section className="browse-section">
        <h2 className="section-title">Moods</h2>
        <div className="category-grid">
          {moodCategories.map(cat => (
            <CategoryCard key={cat.id} category={cat} onClick={() => navigate(`/category/${cat.id}`)} />
          ))}
        </div>
      </section>

      <section className="browse-section">
        <h2 className="section-title">Genres</h2>
        <div className="category-grid">
          {genreCategories.map(cat => (
            <CategoryCard key={cat.id} category={cat} onClick={() => navigate(`/category/${cat.id}`)} />
          ))}
        </div>
      </section>
    </div>
  );
}
