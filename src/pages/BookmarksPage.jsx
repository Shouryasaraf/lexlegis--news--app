import { useState, useMemo } from 'react';
import ArticleCard from '../components/ArticleCard';
import { CATEGORIES } from '../data/articles';

export default function BookmarksPage({ bookmarks, isBookmarked, onBookmark }) {
  const [activeCategory, setActiveCategory] = useState('All');

  const filtered = useMemo(() => {
    if (activeCategory === 'All') return bookmarks;
    return bookmarks.filter(a => a.category === activeCategory);
  }, [bookmarks, activeCategory]);

  return (
    <div className="page-content">
      <div className="inner-page-header">
        <h1 className="inner-page-title">Bookmarks</h1>
        <span className="inner-page-count">{bookmarks.length} saved</span>
      </div>

      {/* Category filter */}
      {bookmarks.length > 0 && (
        <div className="bookmarks-filter">
          <div className="category-chips">
            {CATEGORIES.map(cat => (
              <button
                key={cat}
                className={`chip ${activeCategory === cat ? 'chip-active' : ''}`}
                onClick={() => setActiveCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      )}

      <div className="feed">
        {bookmarks.length === 0 ? (
          <div className="empty-state">
            <span>🔖</span>
            <p>No bookmarks yet</p>
            <small>Tap the bookmark icon on any article to save it here.</small>
          </div>
        ) : filtered.length === 0 ? (
          <div className="empty-state">
            <span>📂</span>
            <p>No {activeCategory} bookmarks</p>
          </div>
        ) : (
          filtered.map(article => (
            <ArticleCard
              key={article.id}
              article={article}
              isBookmarked={isBookmarked(article.id)}
              onBookmark={onBookmark}
            />
          ))
        )}
      </div>
    </div>
  );
}
