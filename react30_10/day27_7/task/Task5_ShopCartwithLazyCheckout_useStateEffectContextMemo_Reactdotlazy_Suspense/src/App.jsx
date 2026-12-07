
import {
  useEffect,
  useMemo,
  useState,
  lazy,
  Suspense
} from "react";

import CartProvider from "./provider/CartProvider";
import Navbar from "./components/Navbar";
import ProductList from "./components/ProductList";
import CartList from "./components/CartList";

// Lazy loading Checkout
const Checkout = lazy(() => import("./pages/Checkout"));

const ShoppingApp = () => {

  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState("home");
  const [loading, setLoading] = useState(true);

  // Fetch products when app opens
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

  // Search products using useMemo
  const filteredData = useMemo(() => {
    return products.filter((e) =>
      e.title.toLowerCase().includes(search.toLowerCase())
    );
  }, [products, search]);

  return (
    <>
      <Navbar setPage={setPage} />

      {page === "home" && (
        <>
          <h1>Products</h1>

          <input
            type="text"
            placeholder="Search Products"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          {loading ? (
            <h2>Loading products...</h2>
          ) : filteredData.length > 0 ? (
            filteredData.map((e) => (
              <ProductList key={e.id} datas={e} />
            ))
          ) : (
            <h2>No products found</h2>
          )}
        </>
      )}

      {page === "cart" && (
        <CartList setPage={setPage} />
      )}

      {page === "checkout" && (
        <Suspense fallback={<h2>Loading checkout...</h2>}>
          <Checkout setPage={setPage} />
        </Suspense>
      )}
    </>
  );
};

const App = () => {
  return (
    <>
      <CartProvider>
        <ShoppingApp />
      </CartProvider>
    </>
  );
};

export default App;
