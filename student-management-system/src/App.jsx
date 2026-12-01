import React, { useState } from 'react';
import StudentCard from './StudentCard.jsx';


function App() {
  const [students, setStudents] = useState([
    { id: 1, name: 'Shriya', age: 20, course: 'Java' },
    { id: 2, name: 'Himanshi', age: 21, course: 'React' },
    { id: 3, name: 'Aparna', age: 20, course: 'Node.js' },
    
  ]);
  const [name, setName] = useState('');
  const [age, setAge] = useState('');
  const [course, setCourse] = useState('Java');
  const [error, setError] = useState('');

  function handleSubmit(event) {
    event.preventDefault();
    const cleanName = name.trim();
    if (!cleanName || !age) {
      setError('Please enter the student name and age.');
      return;
    }
    const numericAge = Number(age);
    if (!Number.isInteger(numericAge) || numericAge < 1 || numericAge > 120) {
      setError('Please enter a valid age between 1 and 120.');
      return;
    }
    const newStudent = { id: Date.now(), name: cleanName, age: numericAge, course };
    setStudents((previousStudents) => [...previousStudents, newStudent]);
    setName('');
    setAge('');
    setCourse('Java');
    setError('');
  }

  return (
    <main className="page-shell">
      <header className="page-header">
        <div className="brand-mark" aria-hidden="true">SM</div>
        <div>
          <p className="eyebrow">STUDENT PORTAL</p>
          <h1>Student Management System</h1>
          <p className="intro">Add student details and keep your class list organized.</p>
        </div>
      </header>

      <section className="panel form-panel" aria-labelledby="form-title">
        <div className="section-heading">
          <div>
            <p className="eyebrow">STUDENT DETAILS</p>
            <h2 id="form-title">Add New Student</h2>
          </div>
          <span className="heading-icon" aria-hidden="true">＋</span>
        </div>
        <form onSubmit={handleSubmit} className="student-form">
          <label htmlFor="student-name">Student Name</label>
          <input
            id="student-name"
            type="text"
            placeholder="Enter student name"
            value={name}
            onChange={(event) => { setName(event.target.value); setError(''); }}
            maxLength={80}
          />
          <label htmlFor="student-age">Age</label>
          <input
            id="student-age"
            type="number"
            placeholder="Enter age"
            min="1"
            max="120"
            value={age}
            onChange={(event) => { setAge(event.target.value); setError(''); }}
          />
          <label htmlFor="student-course">Course</label>
          <select id="student-course" value={course} onChange={(event) => setCourse(event.target.value)}>
            <option value="Java">Java</option>
            <option value="React">React</option>
            <option value="Python">Python</option>
          </select>
          {error && <p className="error-message" role="alert">{error}</p>}
          <button type="submit" className="submit-button">Add Student <span aria-hidden="true">→</span></button>
        </form>
      </section>

      <section className="panel list-panel" aria-labelledby="list-title">
        <div className="section-heading list-heading">
          <div>
            <p className="eyebrow">CLASS DIRECTORY</p>
            <h2 id="list-title">Student List</h2>
          </div>
          <span className="count-badge">{students.length} students</span>
        </div>
        {students.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon" aria-hidden="true">♧</div>
            <p>No students added yet.</p>
            <span>Add a student using the form above.</span>
          </div>
        ) : (
          <div className="student-list">
            {students.map((student) => (
              <StudentCard key={student.id} name={student.name} age={student.age} course={student.course} />
            ))}
          </div>
        )}
        <p className="list-footnote">Student entries update instantly when you add a new record.</p>
      </section>
      <footer>Built with React <span aria-hidden="true">♥</span> · Student Management System</footer>
    </main>
  );
}


export default App;
