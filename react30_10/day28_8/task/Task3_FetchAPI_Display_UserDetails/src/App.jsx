
import { useState, useEffect, useMemo, useCallback, useRef } from "react";
import SearchBar from "./components/SearchBar";
import UserList from "./components/UserList";

const App = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("A-Z");
  const [page, setPage] = useState(1);

  const searchRef = useRef(null);

  const limit = 4;

  // Fetch API
  const getUsers = useCallback(async () => {
    try {
      setLoading(true);
      setError("");
      const res = await fetch("https://jsonplaceholder.typicode.com/users");
      if (!res.ok) {
        throw new Error("Failed to fetch users");
      }
      const data = await res.json();

      setUsers(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  // Initial API call
  useEffect(() => {
    getUsers();
  }, [getUsers]);

  // Search and sorting
  const filteredUsers = useMemo(() => {
    let result = users.filter((e) =>
      e.name.toLowerCase().includes(search.toLowerCase())
    );

    if (sort === "A-Z") {
      result = [...result].sort((a, b) =>
        a.name.localeCompare(b.name)
      );
    } else {
      result = [...result].sort((a, b) =>
        b.name.localeCompare(a.name)
      );
    }

    return result;
  }, [users, search, sort]);

  // Pagination
  const totalPages = Math.ceil(filteredUsers.length / limit);

  const paginatedUsers = useMemo(() => {
    const start = (page - 1) * limit;

    return filteredUsers.slice(start, start + limit);
  }, [filteredUsers, page]);

  // Search change
  const handleSearch = useCallback((value) => {
    setSearch(value);
    setPage(1);
  }, []);

  // Refresh
  const handleRefresh = useCallback(() => { getUsers(); setSearch(""); setSort("A-Z");setPage(1);
    searchRef.current?.focus();
  }, [getUsers]);

  return (
    <>
      <h1>USER DETAILS</h1>
      <SearchBar  handleRefresh={handleRefresh} handleSearch={handleSearch}  sort={sort} setSort={setSort} searchRef={searchRef}search={search} />
      {loading && <h2>Loading Users...</h2>}
      {error && <h2>{error}</h2>}
      {!loading && !error && (
        <>
          <UserList users={paginatedUsers} />
          <h3>Total Users: {filteredUsers.length}</h3>
          <button onClick={() => setPage((prev) => prev - 1)}disabled={page === 1}> Previous</button>
          <span> Page {page} of {totalPages} </span>
          <button onClick={() => setPage((prev) => prev + 1)} disabled={page >= totalPages}>Next</button>
        </>
      )}
    </>
  );
};

export default App;
