import { useState, useEffect } from 'react';

export function useBookmarks() {
  const [bookmarks, setBookmarks] = useState(() => {
    try {
      const saved = localStorage.getItem('lexlegis_bookmarks');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem('lexlegis_bookmarks', JSON.stringify(bookmarks));
  }, [bookmarks]);

  const toggleBookmark = (article) => {
    setBookmarks(prev => {
      const exists = prev.find(b => b.id === article.id);
      if (exists) return prev.filter(b => b.id !== article.id);
      return [article, ...prev];
    });
  };

  const isBookmarked = (id) => bookmarks.some(b => b.id === id);

  return { bookmarks, toggleBookmark, isBookmarked };
}
