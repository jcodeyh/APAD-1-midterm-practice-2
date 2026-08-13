// App.js — PROVIDED DRIVER. Do not modify this file.
import React from 'react';
import VoteCounter from './VoteCounter';

function App() {
  return (
    <div className="App">
      <h1>Class Election</h1>
      <VoteCounter candidate="Alice" initialVotes={3} step={1} winningVotes={5} />
      <VoteCounter candidate="Bob" initialVotes={0} step={2} winningVotes={5} />
    </div>
  );
}

export default App;
