import React from 'react';
import { getSeverity, getSeverityColor } from '../../utils/helpers';
import RiskTooltip from '../RiskTooltip/RiskTooltip';

const RiskBreakdown = ({ data }) => {
  const groupData = (keyExtractor) => {
    const groups = data.reduce((acc, curr) => {
      const key = keyExtractor(curr);
      acc[key] = (acc[key] || 0) + 1;
      return acc;
    }, {});
    return Object.entries(groups).sort((a, b) => b[1] - a[1]);
  };

  const byCategory = groupData(r => r.category);
  const byOwner = groupData(r => r.owner);
  const bySeverity = groupData(r => getSeverity(r.prob, r.impact));

  const severityOrder = { 'High': 1, 'Medium': 2, 'Low': 3 };
  bySeverity.sort((a, b) => severityOrder[a[0]] - severityOrder[b[0]]);

  const BarChart = ({ items, label, colorFn }) => {
    const max = Math.max(...items.map(i => i[1]));
    
    return (
      <div className="breakdown-section">
        <h4>{label}</h4>
        {items.map(([name, count]) => {
            const specificRisks = data.filter(r => {
                if(label === "By Risk Level") return getSeverity(r.prob, r.impact) === name;
                if(label === "By Category") return r.category === name;
                return r.owner === name;
            });

            const barColor = colorFn ? colorFn(name) : 'linear-gradient(90deg, #4facfe 0%, #00f2fe 100%)';

            return (
            <div key={name} className="bar-container">
                <div className="bar-labels">
                    <span>{name}</span>
                    <span>{count}</span>
                </div>
                <div className="progress-bg">
                    <div 
                        className="progress-fill" 
                        style={{ width: `${(count / max) * 100}%`, background: barColor }}
                    ></div>
                    <div className="tooltip-wrapper">
                        <RiskTooltip risks={specificRisks} title={`${name} (${count})`} />
                    </div>
                </div>
            </div>
            );
        })}
      </div>
    );
  };

  return (
    <div className="card">
      <h3 className="card-title">Risk Breakdown</h3>
      <div className="breakdown-grid">
        <BarChart items={bySeverity} label="By Risk Level" colorFn={getSeverityColor} />
        <div className="divider"></div>
        <BarChart items={byCategory} label="By Category" />
        <div className="divider"></div>
        <BarChart items={byOwner} label="By Owner" />
      </div>
    </div>
  );
};

export default RiskBreakdown;