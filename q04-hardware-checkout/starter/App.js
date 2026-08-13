// App.js — PROVIDED DRIVER. Do not modify this file.
import React from 'react';
import HardwareManager from './HardwareManager';

const initialSets = [
  { name: 'HWSet1', capacity: 100, available: 100 },
  { name: 'HWSet2', capacity: 50, available: 20 },
];

function App() {
  return (
    <div className="App">
      <h1>Hardware Checkout</h1>
      <HardwareManager projectName="Project Alpha" initialSets={initialSets} />
    </div>
  );
}

export default App;
