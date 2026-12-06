import { useEffect, useMemo, useState } from "react";
import ProductCard from "./ProductCard";
import { useShop } from "./ShopApp";

const ProductPage = () => {
  const { addToCart } = useShop();
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    const loadProducts = async () => {
      try {
        const response = await fetch("https://dummyjson.com/products?limit=30", {
          signal: controller.signal,
        });
        if (!response.ok) {
          throw new Error(`Product request failed (${response.status}).`);
        }
        const data = await response.json();
        setProducts(data.products);
      } catch (fetchError) {
        if (fetchError.name !== "AbortError") {
          setError(fetchError.message || "Could not load products. Please try again.");
        }
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    };

    loadProducts();
    return () => controller.abort();
  }, []);

  const filteredProducts = useMemo(
    () =>
      products.filter((product) =>
        product.title.toLowerCase().includes(search.trim().toLowerCase()),
      ),
    [products, search],
  );

  return (
    <section>
      <div className="hero">
        <p className="eyebrow">YOUR EVERYDAY MARKETPLACE</p>
        <h1>Find something you’ll love.</h1>
        <p>Explore useful picks from across the store, all in one place.</p>
        <label className="search-label">
          <span className="sr-only">Search products</span>
          <input
            type="search"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search products..."
          />
        </label>
      </div>

      <div className="section-heading">
        <div>
          <p className="eyebrow">THE COLLECTION</p>
          <h2>Popular products</h2>
        </div>
        {!loading && !error && <span>{filteredProducts.length} items</span>}
      </div>

      {loading && <p className="message-panel">Loading products...</p>}
      {error && (
        <div className="message-panel error-panel" role="alert">
          <h2>Products could not be loaded</h2>
          <p>{error}</p>
          <button className="secondary-button" onClick={() => window.location.reload()}>
            Try again
          </button>
        </div>
      )}
      {!loading && !error && filteredProducts.length === 0 && (
        <p className="message-panel">No products match “{search}”. Try another search.</p>
      )}
      {!loading && !error && filteredProducts.length > 0 && (
        <div className="product-grid">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} onAdd={addToCart} />
          ))}
        </div>
      )}
    </section>
  );
};

export default ProductPage;