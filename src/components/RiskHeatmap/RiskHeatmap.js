import React from 'react';
import RiskTooltip from '../RiskTooltip/RiskTooltip';

const RiskHeatmap = ({ data }) => {
  const rows = [5, 4, 3, 2, 1];
  const cols = [1, 2, 3, 4, 5];

  const getCellData = (p, i) => data.filter(r => r.prob === p && r.impact === i);

  const getCellClass = (p, i) => {
    if ((p === 4 && i === 5) || (p === 5 && i === 5) || (p === 5 && i === 4)) {
      return 'cell-red';
    }
    
    if ((p === 1 && i === 1) || (p === 1 && i === 2) || (p === 1 && i === 3) ||
        (p === 2 && i === 1) || (p === 2 && i === 2) || (p === 3 && i === 1) ||
        (p === 4 && i === 1)) {
      return 'cell-green';
    }
    
    if ((p === 5 && i === 1) || (p === 5 && i === 2) || (p === 4 && i === 2) ||
        (p === 3 && i === 2) || (p === 3 && i === 3) || (p === 2 && i === 3) ||
        (p === 2 && i === 4) || (p === 1 && i === 4) || (p === 1 && i === 5)) {
      return 'cell-bright-yellow';
    }
    
    return 'cell-yellow';
  };

  return (
    <div className="card">
      <h3 className="card-title">Risk Heat Map (CSS Grid)</h3>
      <div className="heatmap-wrapper">
        <div className="y-axis-label">Impact</div>
        <div className="heatmap-grid">
          {rows.map(row => (
            <React.Fragment key={row}>
              <div className="axis-number">{row}</div>
              {cols.map(col => {
                const cellRisks = getCellData(col, row);
                const count = cellRisks.length;
                return (
                  <div key={`${col}-${row}`} className={`heatmap-cell ${getCellClass(col, row)} ${count > 0 ? 'has-data' : ''}`}>
                    {count > 0 && <span className="cell-count">{count}</span>}
                    <div className="tooltip-wrapper">
                      <RiskTooltip risks={cellRisks} title={`Prob: ${col} × Impact: ${row} (Score: ${col*row})`} />
                    </div>
                  </div>
                );
              })}
            </React.Fragment>
          ))}
          <div className="corner-placeholder"></div>
          {cols.map(c => <div key={c} className="axis-number">{c}</div>)}
        </div>
      </div>
      <div className="x-axis-label">Likelihood (Probability)</div>
    </div>
  );
};

export default RiskHeatmap;