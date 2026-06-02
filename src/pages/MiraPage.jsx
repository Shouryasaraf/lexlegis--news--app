export default function MiraPage() {
  return (
    <div className="page-content mira-page">
      <div className="mira-container">
        <div className="mira-glow" />
        <div className="mira-icon-wrap">
          <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2">
            <rect x="3" y="11" width="18" height="10" rx="2"/>
            <circle cx="12" cy="5" r="2"/>
            <path d="M12 7v4"/>
            <line x1="8" y1="16" x2="8" y2="16" strokeWidth="3" strokeLinecap="round"/>
            <line x1="12" y1="16" x2="12" y2="16" strokeWidth="3" strokeLinecap="round"/>
            <line x1="16" y1="16" x2="16" y2="16" strokeWidth="3" strokeLinecap="round"/>
          </svg>
        </div>
        <h2 className="mira-title">MIRA</h2>
        <p className="mira-subtitle">Machine Intelligence and Reasoning Assistant</p>
        <div className="mira-coming-soon">
          <span>Coming Soon</span>
        </div>
        <p className="mira-desc">
          MIRA will help you research legal precedents, analyse case law, and get instant answers to complex legal queries — powered by AI.
        </p>
        <div className="mira-features">
          {['Case Law Analysis', 'Statute Lookup', 'Legal Drafting', 'Judgement Summaries'].map(f => (
            <div key={f} className="mira-feature-chip">
              <span className="mira-feature-dot" />
              {f}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
