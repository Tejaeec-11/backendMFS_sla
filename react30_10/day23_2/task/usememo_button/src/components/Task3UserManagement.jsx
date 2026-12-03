
import { useEffect, useMemo, useState } from "react";

const Task3UserManagement  = () => {

  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");
  const [gender, setGender] = useState("All");
  const [sort, setSort] = useState("");
  const [dark, setDark] = useState(false);
  const [loading, setLoading] = useState(true);

  // Fetch API
  useEffect(() => {

    fetch("https://dummyjson.com/users?limit=0")
      .then((res) => res.json())
      .then((data) => {
        setUsers(data.users);
        setLoading(false);
      })
      .catch((error) => {
        console.log(error);
        setLoading(false);
      });

  }, []);

  // Search + Filter + Sort
  const filteredUsers = useMemo(() => {

    let result = [...users];

    // Search by first name
    result = result.filter((user) =>
      user.firstName.toLowerCase().includes(search.toLowerCase())
    );

    // Filter by gender
    if (gender !== "All") {
      result = result.filter(
        (user) => user.gender === gender
      );
    }

    // Sort by age
    if (sort === "low") {
      result.sort((a, b) => a.age - b.age);
    }

    if (sort === "high") {
      result.sort((a, b) => b.age - a.age);
    }

    return result;

  }, [users, search, gender, sort]);

  // Male count
  const maleCount = useMemo(() => {
    return users.filter((user) => user.gender === "male").length;
  }, [users]);

  // Female count
  const femaleCount = useMemo(() => {
    return users.filter((user) => user.gender === "female").length;
  }, [users]);

  const theme = {
    background: dark ? "#222" : "#fff",
    color: dark ? "#fff" : "#222",
    padding: "20px",
    borderRadius: "10px",
    marginBottom: "25px"
  };

  if (loading) {
    return <h2>Loading Users...</h2>;
  }

  return (
    <div style={theme}>

      <h2>Task 3 - User Management</h2>

      <button onClick={() => setDark(!dark)}>
        {dark ? "Light Mode" : "Dark Mode"}
      </button>

      <br /><br />

      <input
        type="text"
        placeholder="Search first name"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <select
        value={gender}
        onChange={(e) => setGender(e.target.value)}
      >
        <option value="All">All Genders</option>
        <option value="male">Male</option>
        <option value="female">Female</option>
      </select>

      <select
        value={sort}
        onChange={(e) => setSort(e.target.value)}
      >
        <option value="">Sort Age</option>
        <option value="low">Low to High</option>
        <option value="high">High to Low</option>
      </select>

      <h3>Total Users: {users.length}</h3>
      <h3>Male Count: {maleCount}</h3>
      <h3>Female Count: {femaleCount}</h3>
      <h3>Filtered Users: {filteredUsers.length}</h3>

      <table border="1" cellPadding="10">
        <thead>
          <tr>
            <th>ID</th>
            <th>First Name</th>
            <th>Last Name</th>
            <th>Gender</th>
            <th>Age</th>
          </tr>
        </thead>

        <tbody>
          {filteredUsers.map((user) => (
            <tr key={user.id}>
              <td>{user.id}</td>
              <td>{user.firstName}</td>
              <td>{user.lastName}</td>
              <td>{user.gender}</td>
              <td>{user.age}</td>
            </tr>
          ))}
        </tbody>
      </table>

    </div>
  );
};
export default Task3UserManagement
