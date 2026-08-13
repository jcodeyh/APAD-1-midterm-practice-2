// App.js — PROVIDED DRIVER. Do not modify this file.
import React from 'react';
import SignupForm from './SignupForm';

function App() {
  return (
    <div className="App">
      <h1>Course Signup</h1>
      <SignupForm
        majors={['ECE', 'CS', 'MIS']}
        standings={['Freshman', 'Sophomore', 'Junior', 'Senior']}
      />
    </div>
  );
}

export default App;
