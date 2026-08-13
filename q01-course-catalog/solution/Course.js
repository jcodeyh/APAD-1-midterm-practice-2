import React from 'react';

// Child component: pure presentation, all data arrives through props.
function Course(props) {
  return (
    <div>
      <h3>
        {props.id} - {props.title}
      </h3>
      <p>Instructor: {props.instructor}</p>
      <p>{props.seats > 0 ? `Open (${props.seats} seats)` : 'Full'}</p>
    </div>
  );
}

export default Course;
