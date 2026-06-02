import { useState } from 'react';

const AREAS = ['Direct Tax', 'Indirect Tax', 'Corporate Law', 'General Law'];
const AUTHORITIES = ['Supreme Court', 'High Courts', 'Tribunals', 'Regulators'];
const JURISDICTIONS = ['India', 'International', 'Mixed', 'Unknown'];

export default function CustomisePage() {
  const [selectedAreas, setSelectedAreas] = useState([]);
  const [selectedAuth, setSelectedAuth] = useState([]);
  const [selectedJuris, setSelectedJuris] = useState([]);

  const toggle = (list, setList, val) => {
    setList(prev =>
      prev.includes(val) ? prev.filter(v => v !== val) : [...prev, val]
    );
  };

  const reset = () => {
    setSelectedAreas([]);
    setSelectedAuth([]);
    setSelectedJuris([]);
  };

  const FilterChip = ({ label, selected, onToggle }) => (
    <button
      className={`filter-chip ${selected ? 'filter-chip-active' : ''}`}
      onClick={onToggle}
    >
      {label}
    </button>
  );

  return (
    <div className="page-content">
      <div className="customise-header">
        <h1 className="inner-page-title">Customise</h1>
        <div className="customise-actions">
          <button className="customise-reset" onClick={reset}>Reset</button>
          <button className="customise-save">Save</button>
        </div>
      </div>

      <div className="customise-body">
        <section className="filter-section">
          <h3 className="filter-section-title">Area of Law</h3>
          <p className="filter-section-sub">Choose one or more areas of law.</p>
          <div className="filter-chips">
            {AREAS.map(a => (
              <FilterChip
                key={a}
                label={a}
                selected={selectedAreas.includes(a)}
                onToggle={() => toggle(selectedAreas, setSelectedAreas, a)}
              />
            ))}
          </div>
        </section>

        <section className="filter-section">
          <h3 className="filter-section-title">Authority</h3>
          <p className="filter-section-sub">Filter by court, tribunal, or regulator.</p>
          <div className="filter-chips">
            {AUTHORITIES.map(a => (
              <FilterChip
                key={a}
                label={a}
                selected={selectedAuth.includes(a)}
                onToggle={() => toggle(selectedAuth, setSelectedAuth, a)}
              />
            ))}
          </div>
        </section>

        <section className="filter-section">
          <h3 className="filter-section-title">Jurisdiction</h3>
          <p className="filter-section-sub">India and/or international.</p>
          <div className="filter-chips">
            {JURISDICTIONS.map(j => (
              <FilterChip
                key={j}
                label={j}
                selected={selectedJuris.includes(j)}
                onToggle={() => toggle(selectedJuris, setSelectedJuris, j)}
              />
            ))}
          </div>
        </section>

        <p className="customise-hint">Tap "Save" to apply your filters.</p>
      </div>

      <div className="customise-footer">
        <button className="login-cta">Please log in to continue</button>
      </div>
    </div>
  );
}
