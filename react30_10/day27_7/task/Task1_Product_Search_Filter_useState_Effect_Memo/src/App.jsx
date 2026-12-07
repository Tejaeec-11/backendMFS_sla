import { useEffect, useMemo, useState } from "react";
import ProductList from "./components/ProductList";

const App = () => {

  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [loading, setLoading] = useState(true);

  // Fetch products when page opens
  useEffect(() => {
    const getDatas = async () => {
      try {
        const res = await fetch("https://dummyjson.com/products");
        const data = await res.json();
        setProducts(data.products);
      } catch (error) {
        console.log(error);
      } finally {
        setLoading(false);
      }
    };

    getDatas();
  }, []);

  // Get unique categories
  const uniqueCat = useMemo(() => {
    return [...new Set(products.map((e) => e.category))];
  }, [products]);

  // Search and category filter
  const computedData = useMemo(() => {
    return products.filter((e) => {
      const searchMatch = e.title
        .toLowerCase()
        .includes(search.toLowerCase());

      const categoryMatch =category === "" || e.category === category;

      return searchMatch && categoryMatch;
    });
  }, [products, search, category]);

  if (loading) {
    return <h2>Loading products...</h2>;
  }

  return (
    <>
      <h1>Product Search and Filter</h1>

      <input value={search}  onChange={(e) => setSearch(e.target.value)} type="text" placeholder="Search Products"/>

      <select value={category} onChange={(e) => setCategory(e.target.value)}>
      <option value="">All Categories</option>
      {uniqueCat.map((e) => (
          <option key={e} value={e}>{e}</option>
        ))}
      </select>

      {computedData.length > 0 ? (
        computedData.map((e) => (
          <ProductList key={e.id} datas={e} />
        ))
      ) : (
        <h2>No products found</h2>
      )}
    </>
  );
};

export default App;
