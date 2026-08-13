// App.js — PROVIDED DRIVER. Do not modify this file.
import React from 'react';
import StudentTable from './StudentTable';

const students = [
  { name: 'John', major: 'ECE', gpa: 3.9 },
  { name: 'Jane', major: 'CS', gpa: 3.2 },
  { name: 'Bob', major: 'ECE', gpa: 3.5 },
  { name: 'Ada', major: 'MIS', gpa: 2.8 },
];

function App() {
  return (
    <div className="App">
      <h1>Student Records</h1>
      <StudentTable students={students} />
    </div>
  );
}

export default App;
