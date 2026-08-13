import React from 'react';

// Destructuring props, the way Table.js does it in the class code.
function StudentRow(props) {
  const { name, major, gpa } = props;
  return (
    <tr>
      <td>{name}</td>
      <td>{major}</td>
      <td>{gpa}</td>
      <td>{gpa >= 3.5 ? 'Honors' : 'Good'}</td>
    </tr>
  );
}

export default StudentRow;
