// App.js — PROVIDED DRIVER. Do not modify this file.
import React from 'react';
import RatingPicker from './RatingPicker';

function App() {
  return (
    <div className="App">
      <h1>Course Feedback</h1>
      <RatingPicker
        question="How was the lab this week?"
        labels={['Poor', 'Okay', 'Great']}
      />
    </div>
  );
}

export default App;
