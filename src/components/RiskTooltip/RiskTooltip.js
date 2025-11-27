import React from 'react';

const RiskTooltip = ({ risks, title }) => {
  if (!risks || risks.length === 0) return null;
  return (
    <div className="tooltip-card">
      <div className="tooltip-header">{title}</div>
      <div className="tooltip-body">
        {risks.map((r, idx) => (
          <div key={idx} className="tooltip-item">
            <div className="tooltip-row">
              <span className={`badge badge-${r.category.toLowerCase()}`}>{r.category}</span>
              <span className="risk-score">Score: {r.prob * r.impact}</span>
            </div>
            <strong>{r.title}</strong>
            <p>{r.details}</p>
            <small>Owner: {r.owner}</small>
          </div>
        ))}
      </div>
    </div>
  );
};

export default RiskTooltip;