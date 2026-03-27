import React, { useState } from "react";
import "./App.css";
function App() {
  const [students, setStudents] = useState([]);
  const [form, setForm] = useState({id: null,name: "",email: "",marks: ""});
  const [count, setCount] = useState(0);
  const [search, setSearch] = useState("");
  const [currentIndex, setCurrentIndex] = useState(0);
  const [Edit, setEdit] = useState(false);
  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.marks) {
      alert("Fill all fields");
      return;
    }
    if (isNaN(form.marks)) {
      alert("Marks must be a number");
      return;
    }
    if (Edit) {
      const updated = students.map((s) =>
        s.id === form.id
          ? { ...form, marks: Number(form.marks) }
          : s
      );
      setStudents(updated);
      setEdit(false);
    } else {
      const newStudent = {
        id: count + 1,
        name: form.name,
        email: form.email,
        marks: Number(form.marks),
      };
      setStudents([...students, newStudent]);
      setCount(count + 1);
      setCurrentIndex(students.length);
    }
    setForm({ id: null, name: "", email: "", marks: "" });
  };  
  const deleteStudent = (id) => {
    const updated = students
      .filter((s) => s.id !== id)
      .map((s, index) => ({
        ...s,
        id: index + 1
      }));
    setStudents(updated);
    setCount(updated.length);
    setCurrentIndex(0);
  };
  const editStudent = (student) => {
    setForm(student);
    setEdit(true);
  };
  const filteredStudents = students.filter((s) =>
    s.name.toLowerCase().includes(search.toLowerCase())
  );
  const prevStudent = () => {
    setCurrentIndex((prev) =>
      prev === 0 ? filteredStudents.length - 1 : prev - 1
    );
  };
  const nextStudent = () => {
    setCurrentIndex((prev) =>
      prev === filteredStudents.length - 1 ? 0 : prev + 1
    );
  };
  const currentStudent =filteredStudents.length > 0? filteredStudents[currentIndex]: null;
  return (
    <div className="app">
      <h1>Student Profile</h1>
      <form className="form" onSubmit={handleSubmit}>
        <input
          type="text"
          name="name"
          placeholder="Name"
          value={form.name}
          onChange={handleChange}
          required
        />
        <input
          type="email"   
          name="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
          required
        />
        <input
          type="number"
          name="marks"
          placeholder="Marks"
          value={form.marks}
          onChange={handleChange}
          required
        />
        <button type="submit">
          {Edit ? "Update" : "Add Student"}
        </button>
      </form>
      <div className="search">
        <input
          type="text"
          placeholder="Search by name"
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setCurrentIndex(0);
          }}
        />
      </div>
      <h2>Student List</h2>
      <div className="container">
        {currentStudent ? (
          <>
            <button className="arrow left" onClick={prevStudent}>
              &#8592;
            </button>
            <div className="student-card">
              <h3>{currentStudent.name}</h3>
              <p>Email: {currentStudent.email}</p>
              <p>Marks: {currentStudent.marks}</p>
              <p>ID: {currentStudent.id}</p>
              <div className="actions">
                <button onClick={() => editStudent(currentStudent)}> Edit </button>
                <button onClick={() => deleteStudent(currentStudent.id)}>Delete</button>
              </div>
            </div>
            <button className="arrow right" onClick={nextStudent}>  &#8594; </button>
          </>
        ) : (
          <p>No students to display</p>
        )}
      </div>
    </div>
  );
}
export default App;