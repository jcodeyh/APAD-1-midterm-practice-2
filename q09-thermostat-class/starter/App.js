// App.js — PROVIDED DRIVER. Do not modify this file.
import React from 'react';
import Thermostat from './Thermostat';

function App() {
  return (
    <div className="App">
      <h1>Thermostat</h1>
      <Thermostat initialTemp={70} step={2} minTemp={60} maxTemp={80} />
    </div>
  );
}

export default App;
