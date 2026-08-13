// App.js — PROVIDED DRIVER. Do not modify this file.
import React from 'react';
import SetList from './SetList';

function App() {
  return (
    <div className="App">
      <h1>Available Hardware</h1>
      <SetList url="/data.json" />
    </div>
  );
}

export default App;
