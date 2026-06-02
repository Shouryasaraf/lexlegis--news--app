import { useEffect, useState } from 'react';

export default function SplashScreen({ onDone }) {
  const [fade, setFade] = useState(false);

  useEffect(() => {
    const t1 = setTimeout(() => setFade(true), 1800);
    const t2 = setTimeout(() => onDone(), 2300);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, [onDone]);

  return (
    <div className={`splash ${fade ? 'splash-fade' : ''}`}>
      <div className="splash-content">
        <div className="splash-logo">
          <div className="splash-logo-icon">▶</div>
          <span className="splash-logo-text">Lexlegis.ai</span>
        </div>
        <div className="splash-dots">
          <span /><span /><span />
        </div>
      </div>
    </div>
  );
}
