import React, { useState } from 'react'

const Curd = () => {
    const [students, setStudents] = useState([]); // list of students
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [editId, setEditId] = useState(null); // track which student is being edited

  // Add or Update student
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name || !email) {
      alert("Please enter both name and email");
      return;
    }

    if (editId) {
      // Update existing student
      const updatedStudents = students.map((student) =>
        student.id === editId ? { id: editId, name, email } : student
      );
      setStudents(updatedStudents);
      setEditId(null);
    } else {
      // Add new student
      const newStudent = {
        id: Date.now(),
        name,
        email,
      };
      setStudents([...students, newStudent]);
    }

    setName("");
    setEmail("");
  };

  // Edit student
  const handleEdit = (student) => {
    setEditId(student.id);
    setName(student.name);
    setEmail(student.email);
  };

  // Delete student
  const handleDelete = (id) => {
    setStudents(students.filter((student) => student.id !== id));
  };

  return (
    <div style={styles.container}>
      <h1>🎓 Student CRUD App</h1>

      <form onSubmit={handleSubmit} style={styles.form}>
        <input
          type="text"
          placeholder="Enter name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          style={styles.input}
        />
        <input
          type="email"
          placeholder="Enter email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          style={styles.input}
        />
        <button type="submit" style={styles.button}>
          {editId ? "Update" : "Add"} Student
        </button>
      </form>

      <ul style={styles.list}>
        {students.length === 0 && <p>No students added yet.</p>}
        {students.map((student) => (
          <li key={student.id} style={styles.listItem}>
            <span>
              <strong>{student.name}</strong> — {student.email}
            </span>
            <div>
              <button onClick={() => handleEdit(student)} style={styles.editBtn}>
                Edit
              </button>
              <button
                onClick={() => handleDelete(student.id)}
                style={styles.deleteBtn}
              >
                Delete
              </button>
            </div>
          </li>
        ))}
      </ul>
      
    </div>
  )
}

export default Curd
