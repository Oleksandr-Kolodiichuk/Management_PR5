import React from 'react';
import './App.css';
import riskData from './data/riskData.json';
import RiskHeatmap from './components/RiskHeatmap/RiskHeatmap';
import RiskBreakdown from './components/RiskBreakdown/RiskBreakdown';
import MuiRiskScatter from './components/MuiRiskScatter/MuiRiskScatter';

function App() {
  return (
    <div className="app-container">
      <header className="header">
        <h1>HRS Project Risk Dashboard. PR05</h1>
        <p>by Oleksandr Kolodiichuk, Roman Lashchuk, Maksym Skrypnyk</p>
      </header>
      
      <div className="dashboard-content">
        <RiskHeatmap data={riskData} />
        
        <RiskBreakdown data={riskData} />

        <div style={{ gridColumn: '1 / -1' }}>
            <MuiRiskScatter data={riskData} />
        </div>
      </div>
    </div>
  );
}

export default App;