import React, { useState } from 'react';
import OptimizerForm from './components/OptimizerForm';
import ResultDisplay from './components/ResultDisplay';
import './App.css';

function App() {
  const [result, setResult] = useState(null);

  return (
    <div className="App">
      <h1>🚀 LinkedIn Profile Optimizer</h1>
      <OptimizerForm setResult={setResult} />
      {result && <ResultDisplay result={result} />}
    </div>
  );
}

export default App;
