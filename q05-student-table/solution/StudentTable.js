import React, { useState } from 'react';
import StudentRow from './StudentRow';

function StudentTable(props) {
  const [selectedMajor, setSelectedMajor] = useState('All');

  const students = props.students;
  // Distinct majors, derived from the data rather than hard-coded.
  const majors = Array.from(new Set(students.map((student) => student.major)));

  const visible =
    selectedMajor === 'All'
      ? students
      : students.filter((student) => student.major === selectedMajor);

  const handleMajorChange = (event) => {
    setSelectedMajor(event.target.value);
  };

  return (
    <div>
      <label>
        Filter by major:
        <select value={selectedMajor} onChange={handleMajorChange}>
          <option value="All">All</option>
          {majors.map((major) => (
            <option key={major} value={major}>
              {major}
            </option>
          ))}
        </select>
      </label>

      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Major</th>
            <th>GPA</th>
            <th>Standing</th>
          </tr>
        </thead>
        <tbody>
          {visible.map((student) => (
            <StudentRow
              key={student.name}
              name={student.name}
              major={student.major}
              gpa={student.gpa}
            />
          ))}
        </tbody>
      </table>

      <p>
        Showing {visible.length} of {students.length} students
      </p>
    </div>
  );
}

export default StudentTable;
