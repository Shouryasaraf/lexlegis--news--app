import { useState, useCallback } from 'react';
import { ThemeProvider } from './hooks/useTheme.jsx';
import { useBookmarks } from './hooks/useBookmarks';
import SplashScreen from './components/SplashScreen';
import SidePanel from './components/SidePanel';
import FeedPage from './pages/FeedPage';
import BookmarksPage from './pages/BookmarksPage';
import CustomisePage from './pages/CustomisePage';
import MiraPage from './pages/MiraPage';
import './App.css';

function AppInner() {
  const [splashDone, setSplashDone] = useState(false);
  const [panelOpen, setPanelOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState('feed');
  const { bookmarks, toggleBookmark, isBookmarked } = useBookmarks();

  const handleSplashDone = useCallback(() => setSplashDone(true), []);

  const pageTitles = {
    feed: null,
    bookmarks: 'Bookmarks',
    customise: 'Customise',
    mira: 'MIRA',
  };

  if (!splashDone) return <SplashScreen onDone={handleSplashDone} />;

  return (
    <div className="app">
      {/* Header */}
      <header className="app-header">
        <button className="hamburger" onClick={() => setPanelOpen(true)}>
          <span /><span /><span />
        </button>

        {currentPage === 'feed' ? (
          <div className="header-logo">
            <div className="header-logo-icon">▶</div>
            <span>Lexlegis.ai</span>
          </div>
        ) : (
          <div className="header-back-row">
            <button className="back-btn" onClick={() => setCurrentPage('feed')}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                <polyline points="15,18 9,12 15,6"/>
              </svg>
            </button>
            <h1 className="header-page-title">{pageTitles[currentPage]}</h1>
          </div>
        )}

        <div className="header-right" style={{ width: 40 }} />
      </header>

      {/* Side Panel */}
      <SidePanel
        isOpen={panelOpen}
        onClose={() => setPanelOpen(false)}
        onNavigate={setCurrentPage}
        currentPage={currentPage}
      />

      {/* Page Content */}
      <main className="app-main">
        {currentPage === 'feed' && (
          <FeedPage isBookmarked={isBookmarked} onBookmark={toggleBookmark} />
        )}
        {currentPage === 'bookmarks' && (
          <BookmarksPage bookmarks={bookmarks} isBookmarked={isBookmarked} onBookmark={toggleBookmark} />
        )}
        {currentPage === 'customise' && <CustomisePage />}
        {currentPage === 'mira' && <MiraPage />}
      </main>
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <AppInner />
    </ThemeProvider>
  );
}
