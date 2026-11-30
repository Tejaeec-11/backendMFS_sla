import React, { useEffect, useRef, useState } from "react";

const ProductSearchFilter = () => {
  const searchRef = useRef(null);
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [sort, setSort] = useState("");

  useEffect(() => {
    fetch("https://dummyjson.com/products")
      .then((res) => res.json())
      .then((data) => setProducts(data.products))
      .catch((error) => console.log(error));
  }, []);

  const categories = [...new Set(products.map((product) => product.category))];

  const filteredProducts = products
    .filter((product) => product.title.toLowerCase().includes(search.toLowerCase()))
    .filter((product) => category === "all" || product.category === category)
    .sort((a, b) => {
      if (sort === "low") return a.price - b.price;
      if (sort === "high") return b.price - a.price;
      return 0;
    });

  const handleReset = () => {
    setSearch("");
    setCategory("all");
    setSort("");
    searchRef.current.focus();
  };

  return (
    <div className="max-w-6xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-4">Product Search and Filter</h1>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-3 mb-6">
        <input
          ref={searchRef}
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search product"
          className="border p-2 rounded"
        />

        <select value={category} onChange={(e) => setCategory(e.target.value)} className="border p-2 rounded">
          <option value="all">All Categories</option>
          {categories.map((item) => <option key={item} value={item}>{item}</option>)}
        </select>

        <select value={sort} onChange={(e) => setSort(e.target.value)} className="border p-2 rounded">
          <option value="">Sort Price</option>
          <option value="low">Low to High</option>
          <option value="high">High to Low</option>
        </select>

        <button onClick={handleReset} className="bg-gray-700 text-white rounded p-2">Reset</button>
      </div>

      {products.length === 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {[1, 2, 3, 4, 5, 6].map((item) => (
            <div key={item} className="border rounded p-3 animate-pulse">
              <div className="h-40 bg-gray-200 rounded mb-3"></div>
              <div className="h-4 bg-gray-200 rounded mb-2"></div>
              <div className="h-4 w-1/2 bg-gray-200 rounded"></div>
            </div>
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredProducts.map((product) => (
            <div key={product.id} className="border rounded p-3">
              <img src={product.thumbnail} alt={product.title} className="w-full h-40 object-contain" />
              <h2 className="font-semibold mt-2">{product.title}</h2>
              <p className="text-gray-600">{product.category}</p>
              <p className="font-bold mt-1">₹{product.price}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ProductSearchFilter;
