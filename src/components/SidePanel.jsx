import { useTheme } from '../hooks/useTheme.jsx';

export default function SidePanel({ isOpen, onClose, onNavigate, currentPage }) {
  const { theme, toggleTheme } = useTheme();

  const navItem = (icon, label, page, subtitle) => (
    <button
      className={`panel-nav-item ${currentPage === page ? 'panel-nav-active' : ''}`}
      onClick={() => { onNavigate(page); onClose(); }}
    >
      <span className="panel-nav-icon">{icon}</span>
      <span className="panel-nav-text">
        <span className="panel-nav-label">{label}</span>
        {subtitle && <span className="panel-nav-subtitle">{subtitle}</span>}
      </span>
    </button>
  );

  return (
    <>
      {/* Overlay */}
      <div
        className={`panel-overlay ${isOpen ? 'panel-overlay-open' : ''}`}
        onClick={onClose}
      />

      {/* Drawer */}
      <div className={`side-panel ${isOpen ? 'side-panel-open' : ''}`}>
        {/* Logo */}
        <div className="panel-logo">
          <div className="panel-logo-icon">▶</div>
          <span className="panel-logo-text">Lexlegis.ai</span>
        </div>

        {/* News Section */}
        <div className="panel-section">
          <span className="panel-section-label">NEWS</span>
          {navItem(
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M4 22h16a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v16a2 2 0 0 1-2 2Zm0 0a2 2 0 0 1-2-2v-9c0-1.1.9-2 2-2h2"/><path d="M18 14h-8"/><path d="M15 18h-5"/><path d="M10 6h8v4h-8V6Z"/></svg>,
            'Feed', 'feed'
          )}
          {navItem(
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><line x1="4" y1="6" x2="20" y2="6"/><line x1="4" y1="12" x2="14" y2="12"/><line x1="4" y1="18" x2="18" y2="18"/><line x1="17" y1="9" x2="21" y2="5"/><line x1="21" y1="9" x2="17" y2="5"/></svg>,
            'Customise', 'customise'
          )}
          {navItem(
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/></svg>,
            'Bookmarks', 'bookmarks'
          )}
        </div>

        <div className="panel-divider" />

        {/* MIRA */}
        <button
          className="panel-mira-btn"
          onClick={() => { onNavigate('mira'); onClose(); }}
        >
          <span className="panel-nav-icon">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><rect x="3" y="11" width="18" height="10" rx="2"/><circle cx="12" cy="5" r="2"/><path d="M12 7v4"/><line x1="8" y1="16" x2="8" y2="16"/><line x1="12" y1="16" x2="12" y2="16"/><line x1="16" y1="16" x2="16" y2="16"/></svg>
          </span>
          <span className="panel-nav-text">
            <span className="panel-nav-label">MIRA</span>
            <span className="panel-nav-subtitle">Machine Intelligence and Reasoning Assistant</span>
          </span>
          <span className="mira-badge">AI</span>
        </button>

        <div className="panel-divider" />

        {/* Account */}
        <div className="panel-section">
          <span className="panel-section-label">ACCOUNT</span>
          <button className="panel-nav-item" onClick={onClose}>
            <span className="panel-nav-icon">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4"/><polyline points="10 17 15 12 10 7"/><line x1="15" y1="12" x2="3" y2="12"/></svg>
            </span>
            <span className="panel-nav-text">
              <span className="panel-nav-label">Sign in</span>
              <span className="panel-nav-subtitle">Personalise and save.</span>
            </span>
          </button>
          <button className="panel-nav-item" onClick={onClose}>
            <span className="panel-nav-icon">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><line x1="19" y1="8" x2="19" y2="14"/><line x1="22" y1="11" x2="16" y2="11"/></svg>
            </span>
            <span className="panel-nav-text">
              <span className="panel-nav-label">Create account</span>
            </span>
          </button>
        </div>

        <div className="panel-divider" />

        {/* Appearance */}
        <div className="panel-section">
          <span className="panel-section-label">APPEARANCE</span>
          <div className="theme-toggle">
            <button
              className={`theme-btn ${theme === 'light' ? 'theme-btn-active' : ''}`}
              onClick={() => toggleTheme('light')}
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>
              Light
            </button>
            <button
              className={`theme-btn ${theme === 'dark' ? 'theme-btn-active' : ''}`}
              onClick={() => toggleTheme('dark')}
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>
              Dark
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
