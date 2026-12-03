
import { useMemo, useState } from "react";

const Task1EmployeeManagement = () => {

  const employees = [
    { id: 1, name: "Arun", department: "IT", salary: 45000 },
    { id: 2, name: "Priya", department: "HR", salary: 35000 },
    { id: 3, name: "Kumar", department: "IT", salary: 55000 },
    { id: 4, name: "Divya", department: "Finance", salary: 40000 },
    { id: 5, name: "Ravi", department: "HR", salary: 30000 },
    { id: 6, name: "Meena", department: "IT", salary: 60000 },
    { id: 7, name: "Vijay", department: "Finance", salary: 50000 },
    { id: 8, name: "Sneha", department: "HR", salary: 42000 },
    { id: 9, name: "Ajay", department: "IT", salary: 38000 },
    { id: 10, name: "Kavya", department: "Finance", salary: 48000 }
  ];

  const [search, setSearch] = useState("");
  const [department, setDepartment] = useState("All");
  const [sort, setSort] = useState("");
  const [dark, setDark] = useState(false);

  const filteredEmployees = useMemo(() => {

    let result = [...employees];

    // Search by name
    result = result.filter((emp) =>
      emp.name.toLowerCase().includes(search.toLowerCase())
    );

    // Filter by department
    if (department !== "All") {
      result = result.filter(
        (emp) => emp.department === department
      );
    }

    // Sort by salary
    if (sort === "low") {
      result.sort((a, b) => a.salary - b.salary);
    }

    if (sort === "high") {
      result.sort((a, b) => b.salary - a.salary);
    }

    return result;

  }, [search, department, sort]);

  const totalSalary = useMemo(() => {
    return filteredEmployees.reduce(
      (total, emp) => total + emp.salary, 0
    );
  }, [filteredEmployees]);

  const theme = {
    background: dark ? "#222" : "#fff",
    color: dark ? "#fff" : "#222",
    padding: "20px",
    borderRadius: "10px",
    marginBottom: "25px"
  };

  return (
    <div style={theme}>
    <h2>Task 1 - Employee Management</h2>
    <button onClick={() => setDark(!dark)}>{dark ? "Light Mode" : "Dark Mode"}
      </button>

      <br /><br />

      <input
        type="text"
        placeholder="Search employee name"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <select
        value={department}
        onChange={(e) => setDepartment(e.target.value)}
      >
        <option value="All">All Departments</option>
        <option value="IT">IT</option>
        <option value="HR">HR</option>
        <option value="Finance">Finance</option>
      </select>

      <select
        value={sort}
        onChange={(e) => setSort(e.target.value)}
      >
        <option value="">Sort Salary</option>
        <option value="low">Low to High</option>
        <option value="high">High to Low</option>
      </select>

      <h3>Total Employees: {filteredEmployees.length}</h3>
      <h3>Total Salary: ₹{totalSalary.toLocaleString("en-IN")}</h3>

      <table border="1" cellPadding="10">
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Department</th>
            <th>Salary</th>
          </tr>
        </thead>

        <tbody>
          {filteredEmployees.map((emp) => (
            <tr key={emp.id}>
              <td>{emp.id}</td>
              <td>{emp.name}</td>
              <td>{emp.department}</td>
              <td>₹{emp.salary.toLocaleString("en-IN")}</td>
            </tr>
          ))}
        </tbody>
      </table>

    </div>
  );
};
export default Task1EmployeeManagement