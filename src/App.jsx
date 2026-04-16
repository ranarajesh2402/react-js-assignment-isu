import React from 'react';
import './index.css';
import Exercise1 from './components/Exercise1';
import Exercise2 from './components/Exercise2';
import Exercise3 from './components/Exercise3';
import Exercise4 from './components/Exercise4';

function App() {
  return (
    <div className="App">
      {/* Exercise 3 includes its own Header/Footer demo structure */}
      <h1 style={{ textAlign: 'center', marginTop: '30px' }}>Assignment Day 3</h1>

      <div style={{ paddingBottom: '50px' }}>
        <Exercise1 />
        <Exercise2 />
        <Exercise3 />
        <Exercise4 />
      </div>
    </div>
  );
}

export default App;
