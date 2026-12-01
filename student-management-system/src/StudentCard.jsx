
import React from "react";

function StudentCard({ name, age, course }) {
  return (
    <article className="student-card">
      <div className="student-avatar" aria-hidden="true">{name.trim().charAt(0).toUpperCase()}</div>
      <div className="student-details">
        <h3>{name}</h3>
        <p><strong>Age:</strong> {age} <span className="separator">|</span> <strong>Course:</strong> {course}</p>
      </div>
      <span className="course-badge">{course}</span>
    </article>
  );
}


export default StudentCard;
