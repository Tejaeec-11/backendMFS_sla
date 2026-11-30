import React, { useEffect, useRef, useState } from "react";

const EmployeeSalaryManagement = () => {
  const nameRef = useRef(null);
  const departmentRef = useRef(null);
  const salaryRef = useRef(null);

  const [employees, setEmployees] = useState(() => {
    const savedEmployees = localStorage.getItem("employees");
    return savedEmployees ? JSON.parse(savedEmployees) : [];
  });
  const [editId, setEditId] = useState(null);

  useEffect(() => {
    localStorage.setItem("employees", JSON.stringify(employees));
  }, [employees]);

  const clearInputs = () => {
    nameRef.current.value = "";
    departmentRef.current.value = "";
    salaryRef.current.value = "";
    nameRef.current.focus();
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const employee = {
      id: editId || Date.now(),
      name: nameRef.current.value,
      department: departmentRef.current.value,
      salary: Number(salaryRef.current.value),
    };

    if (editId) {
      setEmployees(employees.map((item) => item.id === editId ? employee : item));
      setEditId(null);
    } else {
      setEmployees([...employees, employee]);
    }

    clearInputs();
  };

  const handleEdit = (employee) => {
    nameRef.current.value = employee.name;
    departmentRef.current.value = employee.department;
    salaryRef.current.value = employee.salary;
    setEditId(employee.id);
    nameRef.current.focus();
  };

  const handleDelete = (id) => {
    setEmployees(employees.filter((employee) => employee.id !== id));
    if (editId === id) {
      setEditId(null);
      clearInputs();
    }
  };

  const highSalaryEmployees = employees.filter((employee) => employee.salary > 25000);
  const totalSalary = employees.reduce((total, employee) => total + employee.salary, 0);

  return (
    <div className="max-w-4xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-4">Employee Salary Management</h1>

      <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-6">
        <input ref={nameRef} placeholder="Name" required className="border p-2 rounded" />
        <input ref={departmentRef} placeholder="Department" required className="border p-2 rounded" />
        <input ref={salaryRef} type="number" min="0" placeholder="Salary" required className="border p-2 rounded" />
        <button className="bg-blue-600 text-white p-2 rounded md:col-span-3">
          {editId ? "Update Employee" : "Add Employee"}
        </button>
      </form>

      <p className="font-semibold mb-2">Total Salary: ₹{totalSalary.toLocaleString("en-IN")}</p>
      <h2 className="font-semibold mb-3">Employees with salary above ₹25,000</h2>

      <div className="space-y-3">
        {highSalaryEmployees.map((employee) => (
          <div key={employee.id} className="border rounded p-3 flex flex-col md:flex-row md:justify-between gap-3">
            <div>
              <p className="font-semibold">{employee.name}</p>
              <p>{employee.department} | ₹{employee.salary.toLocaleString("en-IN")}</p>
            </div>
            <div className="flex gap-2">
              <button type="button" onClick={() => handleEdit(employee)} className="bg-yellow-500 text-white px-3 py-1 rounded">Edit</button>
              <button type="button" onClick={() => handleDelete(employee.id)} className="bg-red-600 text-white px-3 py-1 rounded">Delete</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default EmployeeSalaryManagement;
