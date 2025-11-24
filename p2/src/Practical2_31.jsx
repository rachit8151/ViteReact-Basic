<title>Develop a Student Management Dashboard in React for the college portal. The
dashboard should enable student registration, maintain a dynamic list, and display
student details. Use JSX, props, state, and useEffect to implement the complete project.
• Requirements:
1. Display a heading: “Welcome to Student Management Dashboard”.
2. Create a StudentCard component that accepts props: name, age, and course.
3. Add a form to register a new student with fields: Name, Age, Course.
4. Use useState to manage form values and handle the Submit button to add new students.
5. Ensure the form works as a controlled component (all inputs stored in state).
6. If no students are registered, display: “No students registered yet”. Otherwise, display the student list.
7. Maintain the student list in state and render it dynamically using map().
8. Each student entry should be displayed using the StudentCard component.
9. Use useEffect to log “Student list updated” in the console whenever a new student is added.
10. Also, update the browser tab title with the current number of registered students (e.g., “3 Students Registered”).</title>

import React, { useState, useEffect } from 'react';

// 2. StudentCard component
const StudentCard = ({ name, age, course }) => {
  return (
    <div style={{
      border: '1px solid #ccc',
      padding: '10px',
      marginBottom: '10px',
      borderRadius: '5px'
    }}>
      <h3>{name}</h3>
      <p><strong>Age:</strong> {age}</p>
      <p><strong>Course:</strong> {course}</p>
    </div>
  );
};

const Practical2_31 = () => {
  // 4 & 5. State for form inputs (controlled components)
  const [form, setForm] = useState({
    name: '',
    age: '',
    course: ''
  });

  // 7. State for student list
  const [students, setStudents] = useState([]);

  // 9. Log on update
  useEffect(() => {
    if (students.length > 0) {
      console.log("Student list updated");
    }
  }, [students]);

  // 10. Update page title
  useEffect(() => {
    document.title = `${students.length} Student${students.length !== 1 ? 's' : ''} Registered`;
  }, [students]);

  // Handle input changes
  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  // Handle submit
  const handleSubmit = (e) => {
    e.preventDefault();

    if (form.name && form.age && form.course) {
      setStudents([...students, form]); // Add student to list
      setForm({ name: '', age: '', course: '' }); // Clear form
    } else {
      alert('Please fill all fields.');
    }
  };

  return (
    <div style={{ maxWidth: '600px', margin: '0 auto' }}>
      {/* 1. Heading */}
      <h1>Welcome to Student Management Dashboard</h1>

      {/* 3. Registration Form */}
      <form onSubmit={handleSubmit} style={{ marginBottom: '20px' }}>
        <input
          type="text"
          name="name"
          placeholder="Name"
          value={form.name}
          onChange={handleChange}
          style={{ marginRight: '10px' }}
        />
        <input
          type="number"
          name="age"
          placeholder="Age"
          value={form.age}
          onChange={handleChange}
          style={{ marginRight: '10px' }}
        />
        <input
          type="text"
          name="course"
          placeholder="Course"
          value={form.course}
          onChange={handleChange}
          style={{ marginRight: '10px' }}
        />
        <button type="submit">Register Student</button>
      </form>

      {/* 6. Conditional rendering of student list */}
      {students.length === 0 ? (
        <p>No students registered yet.</p>
      ) : (
        students.map((student, index) => (
          <StudentCard
            key={index}
            name={student.name}
            age={student.age}
            course={student.course}
          />
        ))
      )}
    </div>
  );
};

export default Practical2_31;
