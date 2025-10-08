import React from "react";
import Teacher from "./classes/Teacher";
import Student from "./classes/Student";
import Classroom from "./classes/Classroom";

function App() {
  // Create teacher
  const teacher = new Teacher("Ms. Johnson", 35, "English", 48000);

  // Create students
  const student1 = new Student("Alice", 16, "10th");
  student1.study("Literature");
  student1.study("Grammar");

  const student2 = new Student("Bob", 17, "11th");
  student2.study("Writing");

  // Create classroom and add members
  const classroom = new Classroom(teacher);
  classroom.addStudent(student1);
  classroom.addStudent(student2);

  const foundStudent = classroom.findStudent("Alice");
  const avgAge = classroom.averageAge();

  return (
    <div style={{ padding: "30px", fontFamily: "sans-serif" }}>
      <h1>📘 Classroom Management</h1>

      <h2>👩‍🏫 Teacher</h2>
      <p>{teacher.teach()}</p>
      <p>{teacher.getInfo()}</p>

      <h2>🎓 Students</h2>
      <ul>
        {classroom.students.map((student, i) => (
          <li key={i}>{student.getInfo()}</li>
        ))}
      </ul>

      {foundStudent && (
        <p>
          🔍 <strong>Found Student:</strong> {foundStudent.getInfo()}
        </p>
      )}

      <p>
        📊 <strong>Average Age:</strong> {avgAge}
      </p>
    </div>
  );
}

export default App;
