import { useState } from 'react';

export default function ArticleCard({ article, isBookmarked, onBookmark }) {
  const [imgError, setImgError] = useState(false);

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: article.title,
          text: article.summary,
          url: article.sourceUrl,
        });
      } catch {}
    } else {
      navigator.clipboard?.writeText(article.sourceUrl);
    }
  };

  const categoryColor = {
    'Direct Tax': '#4ade80',
    'Indirect Tax': '#fb923c',
    'Corporate Law': '#60a5fa',
    'General Law': '#c084fc',
  }[article.category] || '#94a3b8';

  return (
    <article className="article-card">
      {/* Hero Image */}
      <div className="article-image-wrap">
        {!imgError ? (
          <img
            src={article.image}
            alt={article.title}
            className="article-image"
            onError={() => setImgError(true)}
          />
        ) : (
          <div className="article-image-fallback">
            <span>⚖️</span>
          </div>
        )}
      </div>

      {/* Action buttons — top right overlay */}
      <div className="article-actions">
        <button
          className={`action-btn ${isBookmarked ? 'active' : ''}`}
          onClick={() => onBookmark(article)}
          title="Bookmark"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill={isBookmarked ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2">
            <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/>
          </svg>
        </button>
        <button className="action-btn" onClick={handleShare} title="Share">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/>
            <line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/>
            <line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/>
          </svg>
        </button>
        <button className="action-btn" title="More">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
            <circle cx="12" cy="5" r="1.5"/><circle cx="12" cy="12" r="1.5"/><circle cx="12" cy="19" r="1.5"/>
          </svg>
        </button>
      </div>

      {/* Content */}
      <div className="article-content">
        <h2 className="article-title">{article.title}</h2>
        <p className="article-summary">{article.summary}</p>

        {/* Meta */}
        <div className="article-meta">
          <span className="meta-date">{article.date}</span>
          <span className="meta-dot">·</span>
          <span className="meta-read">{article.readTime} min read</span>
          <span className="meta-dot">·</span>
          <span className="meta-category" style={{ color: categoryColor }}>
            {article.category}
          </span>
        </div>

        {/* Source */}
        <div className="article-source">
          <div className="source-info">
            <div className="source-avatar">{article.source[0]}</div>
            <span className="source-name">{article.source}</span>
          </div>
          <a
            href={article.sourceUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="source-link-btn"
          >
            Read Full
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>
              <polyline points="15,3 21,3 21,9"/><line x1="10" y1="14" x2="21" y2="3"/>
            </svg>
          </a>
        </div>
      </div>

      <div className="article-divider" />
    </article>
  );
}
