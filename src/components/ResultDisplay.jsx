import React from 'react';

const ResultDisplay = ({ result }) => (
  <div className="result-box">
    <h2>🎉 Optimized Profile</h2>
    <pre>{result}</pre>
  </div>
);

export default ResultDisplay;
