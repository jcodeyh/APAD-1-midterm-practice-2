import React from 'react';
import Course from './Course';

function CourseList(props) {
  const courses = props.courses;
  const openCount = courses.filter((course) => course.seats > 0).length;

  return (
    <div>
      {courses.map((course) => (
        <Course
          key={course.id}
          id={course.id}
          title={course.title}
          instructor={course.instructor}
          seats={course.seats}
        />
      ))}
      <p>
        Open courses: {openCount} of {courses.length}
      </p>
    </div>
  );
}

export default CourseList;
