
import { useCallback, useMemo, useRef, useState, useEffect } from "react";
import StudentForm from "./components/StudentForm";
import StudentList from "./components/StudentList";

const App = () => {
  const [students, setStudents] = useState(() => {
    return JSON.parse(localStorage.getItem("students")) || [];
  });

  const [editData, setEditData] = useState(null);
  const [search, setSearch] = useState("");

  const nameRef = useRef(null);

  useEffect(() => {
    localStorage.setItem("students", JSON.stringify(students));
  }, [students]);

  const handleAdd = useCallback((data) => {
    const obj = { id: Date.now(), ...data };
    setStudents((prev) => [...prev, obj]);
  }, []);

  const handleDelete = useCallback((id) => {
    setStudents((prev) => prev.filter((e) => e.id !== id));
  }, []);

  const handleEdit = useCallback((data) => {
    setEditData(data);
  }, []);

  const handleUpdate = useCallback((data) => {
    setStudents((prev) =>
      prev.map((e) => e.id === data.id ? { ...e, ...data } : e)
    );
    setEditData(null);
  }, []);

  const filteredStudents = useMemo(() => {
    return students.filter((e) =>
      e.name.toLowerCase().includes(search.toLowerCase())
    );
  }, [students, search]);

  return (
    <>
      <h1>Student Management</h1>
      <StudentForm handleAdd={handleAdd} handleUpdate={handleUpdate} editData={editData}nameRef={nameRef}/><hr />
      <input value={search} onChange={(e) => setSearch(e.target.value)} type="text"  placeholder="Search Student"/>
      <h3>Total Students: {students.length}</h3>
      <StudentList students={filteredStudents}  handleEdit={handleEdit} handleDelete={handleDelete}/>
    </>
  );
};

export default App;
// Components
// - App.jsx – Parent component and state.
// - StudentForm.jsx – Add and edit student.
// - StudentList.jsx – Display student records.
// - StudentItem.jsx – Individual student row.
// Hooks and methods
// - useState – Form data and student array.
// - useEffect – Load and save LocalStorage.
// - useRef – Focus the Name input after submission.
// - useMemo – Search filtering.
// - useCallback – Add, edit and delete handlers.
// - React.memo – Optimize student rows.
// - Spread operator – Update student objects.
// - filter() – Delete records.
// - map() – Display records.
// - find() – Find the student being edited.


// useState, useEffect, useRef.
// Spread operator, map(), filter(), find().
// useMemo, useCallback, React.memo.
// Parent-to-child props.