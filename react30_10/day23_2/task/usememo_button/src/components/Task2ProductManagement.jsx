
import { useEffect, useMemo, useState } from "react";

const Task2ProductManagement = () => {

  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [sort, setSort] = useState("");
  const [dark, setDark] = useState(false);
  const [loading, setLoading] = useState(true);

  // Fetch API
  useEffect(() => {

    fetch("https://dummyjson.com/products?limit=0")
      .then((res) => res.json())
      .then((data) => {
        setProducts(data.products);
        setLoading(false);
      })
      .catch((error) => {
        console.log(error);
        setLoading(false);
      });

  }, []);

  // Get unique categories
  const categories = useMemo(() => {
    return [...new Set(products.map((p) => p.category))];
  }, [products]);

  // Search + Filter + Sort
  const filteredProducts = useMemo(() => {

    let result = [...products];

    // Search by title
    result = result.filter((product) =>
      product.title.toLowerCase().includes(search.toLowerCase())
    );

    // Filter by category
    if (category !== "All") {
      result = result.filter(
        (product) => product.category === category
      );
    }

    // Sort by price
    if (sort === "low") {
      result.sort((a, b) => a.price - b.price);
    }

    if (sort === "high") {
      result.sort((a, b) => b.price - a.price);
    }

    return result;

  }, [products, search, category, sort]);

  const theme = {
    background: dark ? "#222" : "#fff",
    color: dark ? "#fff" : "#222",
    padding: "20px",
    borderRadius: "10px",
    marginBottom: "25px"
  };

  if (loading) {
    return <h2>Loading Products...</h2>;
  }

  return (
    <div style={theme}>

      <h2>Task 2 - Product Management</h2>

      <button onClick={() => setDark(!dark)}>
        {dark ? "Light Mode" : "Dark Mode"}
      </button>

      <br /><br />

      <input
        type="text"
        placeholder="Search product title"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <select
        value={category}
        onChange={(e) => setCategory(e.target.value)}
      >
        <option value="All">All Categories</option>

        {categories.map((cat) => (
          <option key={cat} value={cat}>
            {cat}
          </option>
        ))}
      </select>

      <select
        value={sort}
        onChange={(e) => setSort(e.target.value)}
      >
        <option value="">Sort Price</option>
        <option value="low">Low to High</option>
        <option value="high">High to Low</option>
      </select>

      <h3>Total Product Count: {products.length}</h3>
      <h3>Filtered Products: {filteredProducts.length}</h3>

      <table border="1" cellPadding="10">
        <thead>
          <tr>
            <th>ID</th>
            <th>Title</th>
            <th>Category</th>
            <th>Price</th>
          </tr>
        </thead>

        <tbody>
          {filteredProducts.map((product) => (
            <tr key={product.id}>
              <td>{product.id}</td>
              <td>{product.title}</td>
              <td>{product.category}</td>
              <td>${product.price}</td>
            </tr>
          ))}
        </tbody>
      </table>

    </div>
  );
};
export default Task2ProductManagement
