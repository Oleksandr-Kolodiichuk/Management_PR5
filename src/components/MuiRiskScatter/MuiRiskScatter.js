import React from 'react';
import { ScatterChart } from '@mui/x-charts/ScatterChart';

const MuiRiskScatter = ({ data }) => {
  const processData = () => {
    const groups = {};
    data.forEach(r => {
      const key = `${r.prob}-${r.impact}`;
      if (!groups[key]) {
        groups[key] = { 
          id: key, 
          x: r.prob, 
          y: r.impact, 
          score: r.prob * r.impact,
          count: 0,
          risks: [] 
        };
      }
      groups[key].risks.push(r);
      groups[key].count += 1;
    });
    
    return Object.values(groups).map(g => ({ ...g, z: g.count }));
  };

  const allGroups = processData();

  const lowRiskData = allGroups.filter(g => g.score < 9).map(g => ({...g, id: `L-${g.id}`}));
  const medRiskData = allGroups.filter(g => g.score >= 9 && g.score < 15).map(g => ({...g, id: `M-${g.id}`}));
  const highRiskData = allGroups.filter(g => g.score >= 15).map(g => ({...g, id: `H-${g.id}`}));

  return (
    <div className="card">
      <h3 className="card-title">Risk Heat Map (MUI X Scatter)</h3>
      <div style={{ width: '100%', height: 400, display: 'flex', justifyContent: 'center' }}>
        <ScatterChart
          width={500}
          height={400}
          margin={{ top: 40, right: 40, bottom: 40, left: 40 }}
          grid={{ vertical: true, horizontal: true }}
          series={[
            {
              label: 'Low (<9)',
              data: lowRiskData,
              color: '#4caf50',
              valueFormatter: (v) => `Count: ${v.z} (Score: ${v.score})`
            },
            {
              label: 'Medium (9-14)',
              data: medRiskData,
              color: '#ff9800',
              valueFormatter: (v) => `Count: ${v.z} (Score: ${v.score})`
            },
            {
              label: 'High (≥15)',
              data: highRiskData,
              color: '#f44336',
              valueFormatter: (v) => `Count: ${v.z} (Score: ${v.score})`
            }
          ]}
          xAxis={[
            { 
              label: 'Likelihood (Probability)', 
              min: 0.5, 
              max: 5.5, 
              tickInterval: [1, 2, 3, 4, 5] 
            }
          ]}
          yAxis={[
            { 
              label: 'Impact', 
              min: 0.5, 
              max: 5.5, 
              tickInterval: [1, 2, 3, 4, 5] 
            }
          ]}
          zAxis={[
            {
              min: 1,
              max: 10,
            }
          ]}
        />
      </div>
      <div style={{ textAlign: 'center', fontSize: '0.8rem', color: '#666', marginTop: '10px' }}>
        * Bubble size indicates <strong>quantity</strong> of risks. Color indicates <strong>severity</strong>.
      </div>
    </div>
  );
};

export default MuiRiskScatter;