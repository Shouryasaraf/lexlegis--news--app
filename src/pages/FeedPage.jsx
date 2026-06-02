import { useState, useMemo } from 'react';
import ArticleCard from '../components/ArticleCard';
import { articles as allArticles, CATEGORIES } from '../data/articles';

export default function FeedPage({ isBookmarked, onBookmark }) {
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const filtered = useMemo(() => {
    let list = activeCategory === 'All'
      ? allArticles
      : allArticles.filter(a => a.category === activeCategory);

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      list = list.filter(a =>
        a.title.toLowerCase().includes(q) ||
        a.summary.toLowerCase().includes(q) ||
        a.source.toLowerCase().includes(q)
      );
    }
    return list;
  }, [activeCategory, searchQuery]);

  return (
    <div className="page-content">
      {/* Top Bar */}
      <div className="topbar">
        <div className="topbar-left">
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
        <button
          className="search-icon-btn"
          onClick={() => setSearchOpen(s => !s)}
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
          </svg>
        </button>
      </div>

      {/* Search Bar */}
      {searchOpen && (
        <div className="search-bar-wrap">
          <div className="search-bar">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
            </svg>
            <input
              autoFocus
              type="text"
              placeholder="Search legal news..."
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              className="search-input"
            />
            {searchQuery && (
              <button onClick={() => setSearchQuery('')} className="search-clear">✕</button>
            )}
          </div>
        </div>
      )}

      {/* Feed */}
      <div className="feed">
        {filtered.length === 0 ? (
          <div className="empty-state">
            <span>📰</span>
            <p>No articles found</p>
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
