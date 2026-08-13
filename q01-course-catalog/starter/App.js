// App.js — PROVIDED DRIVER. Do not modify this file.
import React from 'react';
import CourseList from './CourseList';

const courses = [
  { id: 'EE460N', title: 'Computer Architecture', instructor: 'Dr. Rivera', seats: 0 },
  { id: 'EE461L', title: 'Software Engineering and Design Lab', instructor: 'Dr. Samant', seats: 14 },
  { id: 'EE422C', title: 'Software Design and Implementation II', instructor: 'Dr. Okafor', seats: 3 },
];

function App() {
  return (
    <div className="App">
      <h1>Course Catalog</h1>
      <CourseList courses={courses} />
    </div>
  );
}

export default App;
