// App.js — PROVIDED DRIVER. Do not modify this file.
import React from 'react';
import TeamRoster from './TeamRoster';

function App() {
  return (
    <div className="App">
      <h1>Team Roster</h1>
      <TeamRoster teamName="Team 5" initialMembers={['Robin', 'Dave']} />
    </div>
  );
}

export default App;
