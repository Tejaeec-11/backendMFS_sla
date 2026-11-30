import React, { useEffect, useRef, useState } from "react";

const StudentManagement = () => {
  const nameRef = useRef(null);
  const emailRef = useRef(null);
  const ageRef = useRef(null);
  const courseRef = useRef(null);

  const [students, setStudents] = useState(() => {
    const savedStudents = localStorage.getItem("students");
    return savedStudents ? JSON.parse(savedStudents) : [];
  });
  const [editId, setEditId] = useState(null);

  useEffect(() => {
    localStorage.setItem("students", JSON.stringify(students));
  }, [students]);

  const clearInputs = () => {
    nameRef.current.value = "";
    emailRef.current.value = "";
    ageRef.current.value = "";
    courseRef.current.value = "";
    nameRef.current.focus();
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const student = {
      id: editId || Date.now(),
      name: nameRef.current.value,
      email: emailRef.current.value,
      age: ageRef.current.value,
      course: courseRef.current.value,
    };

    if (editId) {
      setStudents(students.map((item) => item.id === editId ? student : item));
      setEditId(null);
    } else {
      setStudents([...students, student]);
    }

    clearInputs();
  };

  const handleEdit = (student) => {
    nameRef.current.value = student.name;
    emailRef.current.value = student.email;
    ageRef.current.value = student.age;
    courseRef.current.value = student.course;
    setEditId(student.id);
    nameRef.current.focus();
  };

  const handleDelete = (id) => {
    setStudents(students.filter((student) => student.id !== id));
    if (editId === id) {
      setEditId(null);
      clearInputs();
    }
  };

  return (
    <div className="max-w-4xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-4">Student Management System</h1>

      <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-6">
        <input ref={nameRef} placeholder="Name" required className="border p-2 rounded" />
        <input ref={emailRef} type="email" placeholder="Email" required className="border p-2 rounded" />
        <input ref={ageRef} type="number" placeholder="Age" required className="border p-2 rounded" />
        <input ref={courseRef} placeholder="Course" required className="border p-2 rounded" />
        <button className="bg-blue-600 text-white p-2 rounded md:col-span-2">
          {editId ? "Update Student" : "Add Student"}
        </button>
      </form>

      <p className="font-semibold mb-3">Total Students: {students.length}</p>

      <div className="space-y-3">
        {students.map((student) => (
          <div key={student.id} className="border rounded p-3 flex flex-col md:flex-row md:items-center md:justify-between gap-3">
            <div>
              <p className="font-semibold">{student.name}</p>
              <p>{student.email} | Age: {student.age} | {student.course}</p>
            </div>
            <div className="flex gap-2">
              <button type="button" onClick={() => handleEdit(student)} className="bg-yellow-500 text-white px-3 py-1 rounded">Edit</button>
              <button type="button" onClick={() => handleDelete(student.id)} className="bg-red-600 text-white px-3 py-1 rounded">Delete</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default StudentManagement;
