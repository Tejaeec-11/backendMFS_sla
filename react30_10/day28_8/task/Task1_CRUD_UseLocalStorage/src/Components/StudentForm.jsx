
import { useEffect, useState } from "react";

const StudentForm = ({ handleAdd, handleUpdate, editData, nameRef }) => {
  const [inputData, setInputData] = useState({name: "", email: "",age: "",course: ""});

  useEffect(() => {
    if (editData) {
      setInputData({ name: editData.name,email: editData.email, age: editData.age,course: editData.course});
      nameRef.current?.focus();
    } else { setInputData({ name: "", email: "",age: "",course: "" });
    }
    }, [editData, nameRef]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setInputData((prev) => ({...prev, [name]: value}));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (inputData.name.trim() || !inputData.email.trim() ||!inputData.age.trim() ||!inputData.course.trim()) 
      {
      alert("Please fill all fields");
      return;
    }

    if (editData) {
      handleUpdate({ id: editData.id, ...inputData });
    } else {
      handleAdd(inputData);
    }
    setInputData({name: "", email: "",age: "",course: ""});
    nameRef.current?.focus();
  };

  return (
    <>
      <h2>{editData ? "Edit Student" : "Add Student"}</h2>
      <form onSubmit={handleSubmit}>
        <input ref={nameRef}  value={inputData.name}  onChange={handleChange} type="text" name="name" placeholder="Student Name"/>
        <input  value={inputData.email} onChange={handleChange} type="email" name="email" placeholder="Email"/>
        <input  value={inputData.age} onChange={handleChange} type="number" name="age" placeholder="Age"/>
        <input value={inputData.course} onChange={handleChange} type="text" name="course" placeholder="Course"/>
        <button type="submit">{editData ? "Update Student" : "Add Student"}</button>
      </form>
    </>
  );
};

export default StudentForm;
